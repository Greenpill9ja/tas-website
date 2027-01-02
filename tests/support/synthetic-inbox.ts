import type { ContactMessage, ContactMessageStore, ContactNotice, TeamNotifier } from "../../src/lib/inbox/contact-inbox";

/** Test-only. Keeps messages in memory and refuses any address that could belong to a person. */
export function createSyntheticStore(): ContactMessageStore {
    const messages = new Map<string, ContactMessage>();
    return {
        async add(message) {
            if (!/@example\.(com|net|org)$/.test(message.email)) throw new Error("The synthetic inbox accepts reserved example addresses only");
            if (messages.has(message.id)) throw new Error("Duplicate message id");
            messages.set(message.id, { ...message });
        },
        async list() {
            return [...messages.values()].sort((a, b) => b.receivedAt.localeCompare(a.receivedAt)).map(message => ({ ...message }));
        },
        async get(id) {
            const message = messages.get(id);
            return message ? { ...message } : null;
        },
        async recordNotification(id, outcome) {
            const message = messages.get(id);
            if (message) message.notification = outcome;
        },
        async markHandled(id, memberId) {
            const message = messages.get(id);
            if (!message) return "not-found";
            if (message.handledBy !== null) return "already-handled";
            message.handledBy = memberId;
            return "handled";
        },
        async erase(id) {
            return messages.delete(id) ? "erased" : "not-found";
        },
    };
}

/** Test-only. Records notices and sends nothing. */
export function createRecordingNotifier() {
    const notices: ContactNotice[] = [];
    const notifier: TeamNotifier = { async notify(notice) { notices.push(notice); } };
    return { notifier, notices };
}
