/**
 * Contact messages from visitors, and what the TAS team may do with them.
 * No route uses this yet. Storage, sign-in and delivery are supplied by adapters.
 */
export type InboxPermission = "inbox:read" | "inbox:handle" | "inbox:erase";

/** Someone the caller has already signed in. The inbox checks permission, not identity. */
export type InboxMember = { id: string; permissions: readonly InboxPermission[] };

export type ContactMessage = {
    id: string;
    receivedAt: string;
    name: string;
    email: string;
    message: string;
    handledBy: string | null;
    /** "pending" also covers a notice whose outcome could not be recorded. */
    notification: "pending" | "sent" | "failed";
};

/** List view. Contact details and message text require opening a message. */
export type ContactMessageSummary = Pick<ContactMessage, "id" | "receivedAt" | "handledBy" | "notification">;

/**
 * What leaves the inbox when the team is notified. It must never carry the
 * visitor's name, email or message: notices reach channels with wider access.
 */
export type ContactNotice = { kind: "contact-received"; messageId: string; receivedAt: string };

export interface TeamNotifier {
    /** Rejects when delivery fails. Adapters must set their own time limit. */
    notify(notice: ContactNotice): Promise<void>;
}

export interface ContactMessageStore {
    add(message: ContactMessage): Promise<void>;
    /** Newest first. */
    list(): Promise<ContactMessageSummary[]>;
    get(id: string): Promise<ContactMessage | null>;
    recordNotification(id: string, outcome: "sent" | "failed"): Promise<void>;
    /** Must be atomic: only the first member to handle a message is recorded. */
    markHandled(id: string, memberId: string): Promise<"handled" | "already-handled" | "not-found">;
    erase(id: string): Promise<"erased" | "not-found">;
}

export const contactLimits = { name: 120, email: 254, message: 5000 };

export type ContactField = keyof typeof contactLimits;
export type SubmitResult = { outcome: "accepted" } | { outcome: "rejected"; fields: ContactField[] };

export class InboxAccessError extends Error {
    constructor(permission: InboxPermission) {
        super(`Missing permission: ${permission}`);
    }
}

// A line break in a name or address could forge headers in a later email adapter.
const singleLine = (value: string) => !/[\u0000-\u001f\u007f\u2028\u2029]/.test(value);
const rules: Record<ContactField, (value: string) => boolean> = {
    name: singleLine,
    email: value => singleLine(value) && /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(value),
    message: value => !value.includes("\0"),
};

function readField(input: Record<ContactField, unknown>, field: ContactField): string | null {
    const value = input[field];
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    return trimmed && trimmed.length <= contactLimits[field] && rules[field](trimmed) ? trimmed : null;
}

function requirePermission(member: InboxMember | null, permission: InboxPermission): InboxMember {
    if (!member?.permissions.includes(permission)) throw new InboxAccessError(permission);
    return member;
}

export function createContactInbox({ store, notifier, now, newId }: {
    store: ContactMessageStore;
    notifier: TeamNotifier;
    now: () => Date;
    newId: () => string;
}) {
    return {
        /** Open to anyone. The result tells the visitor nothing about storage or delivery. */
        async submit(input: Record<ContactField, unknown>): Promise<SubmitResult> {
            const name = readField(input, "name");
            const email = readField(input, "email");
            const message = readField(input, "message");
            if (name === null || email === null || message === null) {
                const fields: ContactField[] = [];
                if (name === null) fields.push("name");
                if (email === null) fields.push("email");
                if (message === null) fields.push("message");
                return { outcome: "rejected", fields };
            }

            const id = newId();
            const receivedAt = now().toISOString();
            await store.add({ id, receivedAt, name, email, message, handledBy: null, notification: "pending" });

            // The message is saved, so nothing below may ask the visitor to send it again.
            let notification: "sent" | "failed" = "sent";
            try {
                await notifier.notify({ kind: "contact-received", messageId: id, receivedAt });
            } catch {
                notification = "failed";
            }
            try {
                await store.recordNotification(id, notification);
            } catch {
                // The message stays "pending", which the team can see in the list.
            }
            return { outcome: "accepted" };
        },

        async list(member: InboxMember | null): Promise<ContactMessageSummary[]> {
            requirePermission(member, "inbox:read");
            // Copy the named fields so a store that returns whole rows cannot leak them.
            return (await store.list()).map(({ id, receivedAt, handledBy, notification }) => ({ id, receivedAt, handledBy, notification }));
        },

        async open(member: InboxMember | null, id: string): Promise<ContactMessage | null> {
            requirePermission(member, "inbox:read");
            return store.get(id);
        },

        async markHandled(member: InboxMember | null, id: string) {
            return store.markHandled(id, requirePermission(member, "inbox:handle").id);
        },

        /** Permanent removal, for privacy requests and a future retention rule. */
        async erase(member: InboxMember | null, id: string) {
            requirePermission(member, "inbox:erase");
            return store.erase(id);
        },
    };
}
