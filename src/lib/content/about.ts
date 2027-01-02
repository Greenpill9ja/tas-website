import { list, object, text } from "../impact/validation";

/**
 * Editable copy for the About page, in the site's own terms. Editor-specific
 * fields (document ids, revisions, array keys) stay in the source adapter.
 * Calls to action, partner details, the memorial and the contact form stay in code.
 */
export const metricIcons = ["solar-power", "community-access", "hub", "network"] as const;
export const serviceIcons = ["electricity", "internet", "place", "pathways"] as const;

/** Provisional limits that keep edited copy inside the current layout. */
export const aboutLimits = { label: 120, body: 600, items: 8 };

type Entry = { title: string; body: string };

export type AboutPageContent = {
    intro: Entry;
    why: Entry & { eyebrow: string; metrics: { value: string; label: string; icon: (typeof metricIcons)[number] }[] };
    services: { eyebrow: string; title: string; items: (Entry & { icon: (typeof serviceIcons)[number] })[] };
    growth: { eyebrow: string; title: string; steps: Entry[] };
    education: Entry & { eyebrow: string; lessons: Entry[] };
};

function copy(value: unknown, limit: number): string {
    const result = text(value).trim();
    if (!result) throw new Error("Expected copy, found an empty field");
    if (result.length > limit) throw new Error(`Copy is longer than ${limit} characters`);
    return result;
}

const label = (value: unknown) => copy(value, aboutLimits.label);
const body = (value: unknown) => copy(value, aboutLimits.body);

function icon<Name extends string>(value: unknown, known: readonly Name[]): Name {
    const match = known.find(name => name === value);
    if (!match) throw new Error("Unknown icon");
    return match;
}

/** Labels identify items when the page renders a list, so they must be unique. */
function items<Item>(value: unknown, parse: (item: Record<string, unknown>) => Item, identify: (item: Item) => string): Item[] {
    const parsed = list(value).map(item => parse(object(item)));
    if (parsed.length === 0 || parsed.length > aboutLimits.items) throw new Error(`Expected 1 to ${aboutLimits.items} items`);
    if (new Set(parsed.map(identify)).size !== parsed.length) throw new Error("Items must have different labels");
    return parsed;
}

const entry = (value: Record<string, unknown>): Entry => ({ title: label(value.title), body: body(value.body) });
const entries = (value: unknown) => items(value, entry, item => item.title);

/** Accepts untrusted editor output. Throws rather than returning a partial page. */
export function parseAboutPage(value: unknown): AboutPageContent {
    const page = object(value);
    const why = object(page.why);
    const services = object(page.services);
    const growth = object(page.growth);
    const education = object(page.education);
    return {
        intro: entry(object(page.intro)),
        why: {
            eyebrow: label(why.eyebrow),
            ...entry(why),
            metrics: items(why.metrics, metric => ({ value: label(metric.value), label: label(metric.label), icon: icon(metric.icon, metricIcons) }), metric => metric.label),
        },
        services: {
            eyebrow: label(services.eyebrow),
            title: label(services.title),
            items: items(services.items, item => ({ ...entry(item), icon: icon(item.icon, serviceIcons) }), item => item.title),
        },
        growth: { eyebrow: label(growth.eyebrow), title: label(growth.title), steps: entries(growth.steps) },
        education: { eyebrow: label(education.eyebrow), ...entry(education), lessons: entries(education.lessons) },
    };
}

/** The published copy. It stays authoritative until an approved editor replaces it. */
export const aboutPage: AboutPageContent = {
    intro: {
        title: "About Tech & Sun",
        body: "Tech & Sun is a community infrastructure initiative building dependable, solar-powered hubs across Nigeria. Our hubs give students, creatives, builders and local communities free access to electricity, internet and shared space to learn, work and grow.",
    },
    why: {
        eyebrow: "Why we exist",
        title: "Why TAS exists",
        body: "Across Nigeria, unreliable electricity and costly connectivity interrupt learning, limit creative work and make it harder to build. TAS closes that gap with locally rooted infrastructure people can count on.",
        metrics: [
            { value: "24/7", label: "solar-backed power", icon: "solar-power" },
            { value: "FREE", label: "access for community", icon: "community-access" },
            { value: "2", label: "hub locations", icon: "hub" },
            { value: "1", label: "shared builder network", icon: "network" },
        ],
    },
    services: {
        eyebrow: "What the hubs provide",
        title: "Free essentials for people ready to learn, build and grow.",
        items: [
            { icon: "electricity", title: "Reliable electricity", body: "Solar generation and battery storage keep work moving." },
            { icon: "internet", title: "Fast internet", body: "Starlink connectivity for learning, collaboration and shipping." },
            { icon: "place", title: "A place to build", body: "Welcoming space for focused work, workshops and community." },
            { icon: "pathways", title: "Builder pathways", body: "Events, networks and tools that turn access into opportunity." },
        ],
    },
    growth: {
        eyebrow: "How a hub grows",
        title: "From a shared need to a community resource.",
        steps: [
            { title: "Learn", body: "Learn what students, creatives and builders need from a shared space. Work with trusted local stewards to shape the hub around those priorities." },
            { title: "Build", body: "Build the essential infrastructure: solar power, battery storage, internet and a functional workspace. Local partners help turn the plan into a dependable place." },
            { title: "Activate", body: "Activate the hub through open access, learning sessions and community programming. Support helps participants use the infrastructure with confidence." },
            { title: "Grow", body: "Grow by learning from how the hub is used and strengthening local partnerships. Each lesson improves the model for future communities." },
        ],
    },
    education: {
        eyebrow: "Learning at the center",
        title: "Infrastructure becomes opportunity through education.",
        body: "TAS pairs free access with practical learning so people can confidently use the tools, networks and opportunities available through each hub.",
        lessons: [
            { title: "Digital skills & workshops", body: "Practical sessions help participants use digital tools, explore emerging technologies and build skills they can apply beyond the hub." },
            { title: "Peer learning & mentorship", body: "Community-led learning creates room to ask questions, share experience and receive support from peers and experienced builders." },
            { title: "Builder pathways", body: "Technical onboarding and project support connect learners to open-source communities, collaborators and opportunities to contribute." },
        ],
    },
};
