import { describe, expect, test } from "bun:test";
import { contactLimits, createContactInbox, InboxAccessError } from "../src/lib/inbox/contact-inbox.ts";
import { createRecordingNotifier, createSyntheticStore } from "./support/synthetic-inbox.ts";

const visitor = { name: "Synthetic Visitor", email: "visitor@example.org", message: "A synthetic question\nabout visiting." };
const reader = { id: "synthetic-reader", permissions: ["inbox:read"] };
const handler = { id: "synthetic-handler", permissions: ["inbox:read", "inbox:handle"] };
const privacyLead = { id: "synthetic-privacy-lead", permissions: ["inbox:erase"] };

function setup({ notifier, adaptStore = store => store } = {}) {
    const recording = createRecordingNotifier();
    const store = adaptStore(createSyntheticStore());
    let sequence = 0;
    const inbox = createContactInbox({
        store,
        notifier: notifier ?? recording.notifier,
        now: () => new Date(Date.UTC(2027, 0, 1, 0, sequence)),
        newId: () => `message-${++sequence}`,
    });
    return { inbox, store, notices: recording.notices };
}

describe("contact inbox boundary", () => {
    test("a visitor message is saved, and the notice carries no personal details", async () => {
        const { inbox, notices } = setup();
        expect(await inbox.submit(visitor)).toEqual({ outcome: "accepted" });
        expect(notices).toEqual([{ kind: "contact-received", messageId: "message-1", receivedAt: "2027-01-01T00:01:00.000Z" }]);
        expect(await inbox.open(reader, "message-1")).toEqual({ id: "message-1", receivedAt: "2027-01-01T00:01:00.000Z", ...visitor, handledBy: null, notification: "sent" });
    });

    test("the list is newest first and leaves contact details out, even if the store returns them", async () => {
        const { inbox } = setup();
        await inbox.submit(visitor);
        await inbox.submit(visitor);
        const messages = await inbox.list(reader);
        expect(messages.map(message => message.id)).toEqual(["message-2", "message-1"]);
        for (const message of messages) expect(Object.keys(message).sort()).toEqual(["handledBy", "id", "notification", "receivedAt"]);
    });

    test("signed-out visitors and members without the permission are refused before the store is read", async () => {
        const refused = [];
        const { inbox } = setup({ adaptStore: store => new Proxy(store, { get: (target, name) => (...args) => { refused.push(name); return target[name](...args); } }) });
        await inbox.submit(visitor);
        refused.length = 0;
        const attempts = [
            () => inbox.list(null), () => inbox.open(null, "message-1"), () => inbox.markHandled(null, "message-1"), () => inbox.erase(null, "message-1"),
            () => inbox.list(privacyLead), () => inbox.open(privacyLead, "message-1"),
            () => inbox.markHandled(reader, "message-1"), () => inbox.erase(handler, "message-1"),
            // Same refusal for a message that does not exist, so ids cannot be probed.
            () => inbox.open(null, "unknown"),
        ];
        for (const attempt of attempts) expect(await attempt().catch(error => error)).toBeInstanceOf(InboxAccessError);
        expect(refused).toEqual([]);
    });

    test("failed or unrecorded notices keep the message and do not ask the visitor to retry", async () => {
        const failing = [
            { notify: async () => { throw new Error("offline"); } },
            { notify: () => { throw new Error("misconfigured"); } },
        ];
        for (const notifier of failing) {
            const { inbox } = setup({ notifier });
            expect(await inbox.submit(visitor)).toEqual({ outcome: "accepted" });
            expect((await inbox.list(reader))[0].notification).toBe("failed");
        }
        const { inbox } = setup({ adaptStore: store => ({ ...store, recordNotification: async () => { throw new Error("offline"); } }) });
        expect(await inbox.submit(visitor)).toEqual({ outcome: "accepted" });
        expect((await inbox.list(reader))[0].notification).toBe("pending");
    });

    test("a message that could not be saved is never announced or reported as accepted", async () => {
        const { inbox, notices } = setup({ adaptStore: store => ({ ...store, add: async () => { throw new Error("offline"); } }) });
        expect(await inbox.submit(visitor).catch(error => error.message)).toBe("offline");
        expect(notices).toEqual([]);
    });

    test("invalid fields are named, and nothing is saved or sent", async () => {
        const { inbox, notices } = setup();
        const cases = [
            [{ name: " ", email: "", message: null }, ["name", "email", "message"]],
            [{ ...visitor, email: "not-an-address" }, ["email"]],
            [{ ...visitor, name: "Visitor\r\nBcc: someone@example.org" }, ["name"]],
            [{ ...visitor, message: "a".repeat(contactLimits.message + 1) }, ["message"]],
            [{ ...visitor, message: new File(["synthetic"], "note.txt") }, ["message"]],
        ];
        for (const [input, fields] of cases) expect(await inbox.submit(input)).toEqual({ outcome: "rejected", fields });
        expect(await inbox.list(reader)).toEqual([]);
        expect(notices).toEqual([]);
    });

    test("only the first member to handle a message is recorded", async () => {
        const { inbox } = setup();
        await inbox.submit(visitor);
        const other = { ...handler, id: "synthetic-handler-2" };
        expect(await Promise.all([inbox.markHandled(handler, "message-1"), inbox.markHandled(other, "message-1")])).toEqual(["handled", "already-handled"]);
        expect((await inbox.open(reader, "message-1")).handledBy).toBe("synthetic-handler");
        expect(await inbox.markHandled(handler, "unknown")).toBe("not-found");
    });

    test("erasing a message removes it for every reader", async () => {
        const { inbox } = setup();
        await inbox.submit(visitor);
        expect(await inbox.erase(privacyLead, "message-1")).toBe("erased");
        expect(await inbox.open(reader, "message-1")).toBeNull();
        expect(await inbox.list(reader)).toEqual([]);
        expect(await inbox.erase(privacyLead, "message-1")).toBe("not-found");
    });

    test("the synthetic store refuses an address that could be real", async () => {
        const { inbox, notices } = setup();
        expect(await inbox.submit({ ...visitor, email: "visitor@not-reserved.test" }).catch(error => error.message)).toContain("reserved example addresses only");
        expect(notices).toEqual([]);
    });
});
