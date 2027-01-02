import { aboutLimits, metricIcons, parseAboutPage, serviceIcons, type AboutPageContent } from "../../src/lib/content/about";

/**
 * Test-only stand-in for a headless editor. The field list is plain data in the
 * shape Sanity documents for `defineType`; no Sanity package has checked it.
 */
export type SchemaField = { name: string; type: "string" | "text" | "object" | "array"; maxLength?: number; options?: readonly string[]; fields?: SchemaField[] };

const label = (name: string): SchemaField => ({ name, type: "string", maxLength: aboutLimits.label });
const body: SchemaField = { name: "body", type: "text", maxLength: aboutLimits.body };
const icon = (options: readonly string[]): SchemaField => ({ name: "icon", type: "string", options });
const group = (name: string, ...fields: SchemaField[]): SchemaField => ({ name, type: "object", fields });
const items = (name: string, ...fields: SchemaField[]): SchemaField => ({ name, type: "array", fields });

export const aboutDocumentSchema = {
    name: "aboutPage",
    type: "document",
    fields: [
        group("intro", label("title"), body),
        group("why", label("eyebrow"), label("title"), body, items("metrics", label("value"), label("label"), icon(metricIcons))),
        group("services", label("eyebrow"), label("title"), items("items", label("title"), body, icon(serviceIcons))),
        group("growth", label("eyebrow"), label("title"), items("steps", label("title"), body)),
        group("education", label("eyebrow"), label("title"), body, items("lessons", label("title"), body)),
    ],
};

/** Adds the bookkeeping an editor stores beside the copy. */
export function syntheticAboutDocument(content: AboutPageContent): Record<string, unknown> {
    const withKeys = (value: unknown): unknown => {
        if (Array.isArray(value)) return value.map((item, index) => ({ _key: `item-${index}`, ...withKeys(item) as object }));
        if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([name, child]) => [name, withKeys(child)]));
        return value;
    };
    return { _id: "aboutPage", _type: "aboutPage", _rev: "synthetic-1", ...withKeys(content) as object };
}

/** Only the single published document counts. Drafts and release versions have dotted ids. */
export function readAboutDocument(document: Record<string, unknown>): AboutPageContent {
    if (document._type !== "aboutPage" || document._id !== "aboutPage") throw new Error("Not the published About page");
    return parseAboutPage(document);
}
