import { describe, expect, test } from "bun:test";
import { aboutLimits, aboutPage, parseAboutPage } from "../src/lib/content/about.ts";
import { aboutDocumentSchema, readAboutDocument, syntheticAboutDocument } from "./support/synthetic-about-editor.ts";

const edited = change => { const document = structuredClone(syntheticAboutDocument(aboutPage)); change(document); return document; };

describe("About page content boundary", () => {
    test("published copy is valid and survives a round trip without editor bookkeeping", () => {
        expect(parseAboutPage(aboutPage)).toEqual(aboutPage);
        const document = syntheticAboutDocument(aboutPage);
        expect(document.why.metrics[0]._key).toBe("item-0");
        expect(readAboutDocument(document)).toEqual(aboutPage);
    });

    test("an edit and a reorder reach the content in the editor's order", () => {
        const content = readAboutDocument(edited(document => {
            document.intro.title = "  Synthetic headline  ";
            document.growth.steps.reverse();
        }));
        expect(content.intro.title).toBe("Synthetic headline");
        expect(content.growth.steps.map(step => step.title)).toEqual(["Grow", "Activate", "Build", "Learn"]);
    });

    test("drafts, release versions and other documents are not published content", () => {
        for (const _id of ["drafts.aboutPage", "versions.spring.aboutPage", "aboutPage-copy"]) {
            expect(() => readAboutDocument(edited(document => { document._id = _id; }))).toThrow("Not the published About page");
        }
        expect(() => readAboutDocument(edited(document => { document._type = "contactMessage"; }))).toThrow();
    });

    test("incomplete or unusable copy is rejected instead of rendering a partial page", () => {
        const problems = {
            "missing section": document => { delete document.education; },
            "blank heading": document => { document.why.title = "   "; },
            "rich text where plain copy is expected": document => { document.intro.body = [{ _type: "block" }]; },
            "overlong body": document => { document.intro.body = "a".repeat(aboutLimits.body + 1); },
            "empty list": document => { document.services.items = []; },
            "too many items": document => { document.growth.steps = Array.from({ length: aboutLimits.items + 1 }, (_, i) => ({ title: `Step ${i}`, body: "Synthetic" })); },
            "repeated heading": document => { document.growth.steps[1].title = document.growth.steps[0].title; },
            "icon path": document => { document.why.metrics[0].icon = "https://example.org/icon.svg"; },
        };
        for (const [problem, change] of Object.entries(problems)) {
            expect(() => readAboutDocument(edited(change)), problem).toThrow();
        }
    });

    test("the synthetic schema offers exactly the fields the page needs", () => {
        const schemaPaths = (fields, prefix = "") => fields.flatMap(field => field.fields ? schemaPaths(field.fields, `${prefix}${field.name}.`) : [`${prefix}${field.name}`]);
        const contentPaths = (value, prefix = "") => Object.entries(value).flatMap(([name, child]) => {
            const sample = Array.isArray(child) ? child[0] : child;
            return typeof sample === "object" ? contentPaths(sample, `${prefix}${name}.`) : [`${prefix}${name}`];
        });
        expect(schemaPaths(aboutDocumentSchema.fields).sort()).toEqual(contentPaths(aboutPage).sort());
    });
});
