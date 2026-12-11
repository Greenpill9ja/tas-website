import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import BrandCardRail from "@/components/brand/BrandCardRail";
import ComponentReference from "@/components/brand/ComponentReference";
import Footer from "@/components/sections/Footer";
import { buttonStyles } from "@/components/ui/button-styles";

export const metadata: Metadata = {
    title: "Brand Identity & Kit | Tech & Sun",
    description: "Explore the ideas behind the Tech & Sun logo, colours, type and illustrations, and download the brand kit.",
    alternates: { canonical: "/brand" },
    openGraph: {
        title: "Brand Identity & Kit | Tech & Sun",
        description: "The story behind the Tech & Sun identity, with logos, illustrations and guidance for partners.",
        url: "/brand",
    },
};

const kitUrl = "/brand-assets/tas-brand-kit-v3.zip";

const markParts = [
    { name: "The sun", src: "/brand-assets/story-sun.svg", background: "bg-dark", description: "A small yellow sun makes the source of power visible. It’s the ‘Sun’ in Tech & Sun, and a nod to the solar power that keeps the hubs running." },
    { name: "The linework", src: "/brand-assets/story-solar-linework.svg", background: "bg-accent", description: "Repeating angled strokes and horizontal lines recall the orderly rows of a solar array. They give the ‘Tech’ in Tech & Sun a simple, recognisable shape." },
    { name: "The open ring", src: "/brand-assets/story-open-ring.svg", background: "bg-primary", description: "The circle holds the elements together without closing around them. Its openings give the mark breathing room—a fitting detail for a community hub." },
];

const logoAssets = [
    { title: "Green logo", use: "Default choice for light backgrounds, presentations and partner directories.", src: "/Tas%20Logo-green.png", format: "PNG", background: "bg-vibrant", filename: "tas-logo-green.png" },
    { title: "Light logo", use: "Choose for dark, uncluttered backgrounds. SVG scales without losing detail.", src: "/tas-logo.svg", format: "SVG", background: "bg-dark", filename: "tas-logo-light.svg" },
    { title: "TAS logo with name", use: "Use the original TAS lockup when you want the initials visible inside the mark.", src: "/brand-assets/tas-logo-with-name.svg", format: "SVG", background: "bg-primary", filename: "tas-logo-with-name.svg" },
];

const monochromeLogos = [
    { title: "Black TAS logo with name", src: "/brand-assets/tas-logo-with-name-black.svg", background: "bg-white" },
    { title: "White TAS logo with name", src: "/brand-assets/tas-logo-with-name-white.svg", background: "bg-dark" },
    { title: "Black TAS symbol", src: "/brand-assets/tas-symbol-black.svg", background: "bg-white" },
    { title: "White TAS symbol", src: "/brand-assets/tas-symbol-white.svg", background: "bg-dark" },
];

const impactIllustrations = [
    ["Solar-backed power", "about-solar-backed-power-final", "Dependable electricity for people using the hub."],
    ["Community access", "about-community-access-final", "An open invitation to use shared spaces and resources."],
    ["Builder network", "about-builder-network-final", "The people who meet, share skills, and build together."],
    ["Approved work", "approved-work", "Work that has been reviewed and given the go-ahead."],
    ["Hub development", "hub-development", "A solar-roofed hub for stories about setting up or improving a site."],
    ["Learning and community", "learning-community", "Workshops, peer learning, and the experience of learning together."],
    ["Partnerships", "partnerships", "Shared work between TAS and the organisations it partners with."],
].map(([name, slug, description]) => ({ name, description, src: `/icons/${slug}.svg`, filename: `${slug}.svg`, format: "SVG" }));

const originalIllustrations = [
    { name: "Wi-Fi", src: "/Internet%20(Starlink).png", filename: "wifi.png", description: "Internet access: getting online to learn, work, or collaborate." },
    { name: "Battery", src: "/Battery.png", filename: "battery.png", description: "Stored energy: keeping power available when generation or grid supply drops." },
    { name: "Solar panel", src: "/Solar%20Panel.png", filename: "solar-panel.png", description: "Solar generation: turning sunlight into usable electricity." },
    { name: "Staking node", src: "/Node.png", filename: "staking-node.png", description: "A node in a digital network; use it for technical infrastructure." },
    { name: "Point of sale", src: "/Payment%20(POS).png", filename: "point-of-sale.png", description: "A payment terminal; use it for in-person payments and transactions." },
    { name: "Hub infrastructure", src: "/Hub-icon.png", filename: "hub-infrastructure.png", description: "The physical hub where equipment, services, and people come together." },
].map(asset => ({ ...asset, format: "PNG" }));

const colours = [
    { name: "Growth", colour: "TAS green", role: "Primary", hex: "2F7326", classes: "bg-primary text-white", description: "The colour of things taking root: skills, relationships, and community-led hubs. Use it to anchor the identity." },
    { name: "Energy", colour: "Solar yellow", role: "Secondary", hex: "FFD700", classes: "bg-secondary text-dark", description: "Drawn from sunlight, the power behind the hubs. Use it for emphasis and highlights, not small text on white." },
    { name: "Technology", colour: "Deep blue", role: "Accent", hex: "2446A8", classes: "bg-accent text-white", description: "The digital side of TAS: connectivity, tools, and the work people build with them. Use it to mark out technical ideas." },
    { name: "Vibrant", colour: "Pale blue", role: "Accent", hex: "E5F1FF", classes: "bg-vibrant text-dark", description: "A lighter counterpoint to the stronger colours. Use it for open, bright backgrounds that give content room to breathe." },
];

const textLink = "inline-flex min-h-11 items-center rounded-sm font-bold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
const lightLink = "inline-flex min-h-11 items-center rounded-sm font-bold text-white underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary";
const eyebrow = "font-body text-sm font-bold uppercase tracking-widest";
const section = "mx-auto max-w-6xl scroll-mt-28 px-5 py-16 md:px-8 md:py-24";

type Illustration = { name: string; src: string; filename: string; format: string; description: string };

function IllustrationGrid({ assets, id, label }: { assets: Illustration[]; id: string; label: string }) {
    return <div className="mt-4">
        <BrandCardRail id={id} label={label} total={assets.length} expandable gridClass="gap-x-4 md:gap-x-8 md:grid-cols-2 lg:grid-cols-3">
        {assets.map(({ name, src, filename, format, description }) => <li key={src} className="flex gap-4 border-t border-dark/15 py-5">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-vibrant">
                <Image src={src} alt="" width={48} height={48} unoptimized className="h-12 w-12 object-contain" />
            </div>
            <div className="min-w-0">
                <h4 className="font-heading text-xl font-bold">{name}</h4>
                <p className="mt-1 font-body leading-relaxed text-dark/80">{description}</p>
                <a className={`${textLink} text-sm`} href={src} download={filename} aria-label={`Download ${name} illustration (${format})`}>Download {format}</a>
            </div>
        </li>)}
        </BrandCardRail>
    </div>;
}

export default function BrandPage() {
    return <>
        <a href="#brand-content" className="fixed left-4 top-4 z-50 -translate-y-24 rounded-full bg-dark px-5 py-3 text-sm font-bold text-white focus:translate-y-0">Skip to content</a>
        <SiteHeader contactHref="/about#contact" />
        <main id="brand-content" tabIndex={-1} className="bg-white text-dark outline-none">
            <section aria-labelledby="brand-title" className="bg-primary text-white">
                <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-12 pt-32 md:px-8 lg:grid-cols-2 lg:gap-16 lg:pb-16 lg:pt-40">
                    <div>
                        <p className={`${eyebrow} text-secondary`}>Tech &amp; Sun · Brand identity</p>
                        <h1 id="brand-title" className="mt-4 font-heading text-5xl leading-none font-bold sm:text-6xl lg:text-7xl">Powering Nigeria’s next generation.</h1>
                        <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-white/90">Tech &amp; Sun builds solar-powered community hubs where people can get online, learn, and build. Our visual identity starts with the things that make that possible: sunlight, technology, and a place to come together.</p>
                        <a className={`mt-5 ${lightLink}`} href="#brand-kit">Go to the brand kit</a>
                    </div>
                    <figure className="border-y border-white/30 py-5">
                        <Image src="/brand-assets/tas-logo-with-name.svg" alt="TAS logo: a yellow sun and pale blue solar linework inside an open circle, with TAS below." width={278} height={278} unoptimized className="mx-auto h-auto w-full max-w-xs" />
                        <figcaption className={`mt-3 text-center ${eyebrow} text-white/90`}>The Tech &amp; Sun mark</figcaption>
                    </figure>
                </div>
            </section>
            <div className="bg-vibrant">
                <div aria-hidden="true" className="grid h-2 grid-cols-4"><span className="bg-primary" /><span className="bg-secondary" /><span className="bg-accent" /><span className="bg-vibrant" /></div>
                <nav aria-label="On this page" className="mx-auto flex max-w-6xl flex-wrap gap-x-6 px-5 py-2 md:px-8">
                    <a className={textLink} href="#logo-story">The logo</a>
                    <a className={textLink} href="#palette">Colours</a>
                    <a className={textLink} href="#typography">Typography</a>
                    <a className={textLink} href="#illustrations">Icons</a>
                    <a className={textLink} href="#components">Components</a>
                    <a className={textLink} href="#brand-kit">Brand kit</a>
                </nav>
            </div>

            <section id="logo-story" aria-labelledby="logo-story-title" className={section}>
                <div className="grid gap-5 md:grid-cols-2 md:items-end">
                    <div>
                        <p className={`${eyebrow} text-primary`}>Logo construction</p>
                        <h2 id="logo-story-title" className="mt-3 font-heading text-4xl font-bold md:text-5xl">Sunlight, drawn into the mark.</h2>
                    </div>
                    <p className="font-body text-lg leading-relaxed text-dark/80">The symbol puts a sun and solar linework inside an open ring. The named version sets the initials inside that same shape, so the badge can introduce TAS on its own.</p>
                </div>
                <div className="mt-8"><BrandCardRail id="logo-parts-cards" label="Logo construction" total={markParts.length} gridClass="gap-6 md:grid-cols-3">
                    {markParts.map(({ name, src, background, description }) => <li key={src}>
                        <div className={`grid h-36 place-items-center rounded-2xl ${background}`}>
                            <Image src={src} alt="" width={100} height={100} unoptimized className="h-24 w-24 object-contain" />
                        </div>
                        <h3 className="mt-4 font-heading text-2xl font-bold">{name}</h3>
                        <p className="mt-2 font-body leading-relaxed text-dark/80">{description}</p>
                    </li>)}
                </BrandCardRail></div>
            </section>

            <div className="bg-vibrant">
                <section id="palette" aria-labelledby="palette-title" className={section}>
                    <p className={`${eyebrow} text-primary`}>Colour palette</p>
                    <h2 id="palette-title" className="mt-3 font-heading text-4xl font-bold md:text-5xl">Four colours, four jobs.</h2>
                    <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-dark/80">Green connects the identity to growth. Yellow comes from the sun. Two blues carry the technology story and give the warmer colours space.</p>
                    <div className="mt-8"><BrandCardRail id="palette-cards" label="Colour palette" total={colours.length} gridClass="gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {colours.map(({ name, colour, role, hex, classes, description }) => <li key={name} className="overflow-hidden rounded-2xl border border-dark/15 bg-white">
                            <div className={`flex min-h-36 flex-col justify-between border-b border-dark/10 p-5 ${classes}`}>
                                <p className={eyebrow}>{role}</p>
                                <div><h3 className="font-heading text-2xl font-bold">{name}</h3><p className="mt-1 font-mono text-sm">{"#"}{hex}</p></div>
                            </div>
                            <div className="p-5">
                                <p className="font-body font-bold">{colour}</p>
                                <p className="mt-2 font-body leading-relaxed text-dark/80">{description}</p>
                            </div>
                        </li>)}
                    </BrandCardRail></div>
                </section>
            </div>

            <section id="typography" aria-labelledby="typography-title" className={section}>
                <p className={`${eyebrow} text-primary`}>Typography</p>
                <h2 id="typography-title" className="mt-3 font-heading text-4xl font-bold md:text-5xl">Headlines with character. Copy that reads easily.</h2>
                <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <figure className="flex flex-col justify-between rounded-2xl bg-accent p-6 text-white md:p-8">
                        <figcaption><p className={`${eyebrow} text-white/90`}>Headings</p><p className="mt-2 font-heading text-2xl font-bold">Space Grotesk</p></figcaption>
                        <p className="mt-7 font-heading text-4xl leading-none font-bold md:text-5xl">Powering what comes next.</p>
                    </figure>
                    <figure className="rounded-2xl border border-dark/15 bg-vibrant p-6 md:p-8">
                        <figcaption><p className={`${eyebrow} text-primary`}>Body copy</p><p className="mt-2 font-body text-2xl font-bold">Inter</p></figcaption>
                        <p className="mt-7 font-body text-lg leading-relaxed text-dark/80">Come to the hub to get online, learn with other people, or make progress on an idea. The power, internet, and space are here to help you do the work.</p>
                    </figure>
                </div>
            </section>

            <section id="illustrations" aria-labelledby="illustration-title" className={`${section} border-t border-dark/15`}>
                <p className={`${eyebrow} text-primary`}>Iconography</p>
                <h2 id="illustration-title" className="mt-3 font-heading text-4xl font-bold md:text-5xl">From what’s in a hub to what happens there.</h2>
                <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-dark/80">The original icons illustrate the equipment and services people encounter. The Impact set extends that language to the people, activities, and partnerships the hubs support.</p>
                <h3 className="mt-9 font-heading text-2xl font-bold">Original hub icons</h3>
                <IllustrationGrid assets={originalIllustrations} id="hub-icon-cards" label="Original hub icons" />
                <h3 className="mt-8 font-heading text-2xl font-bold">Impact illustrations</h3>
                <IllustrationGrid assets={impactIllustrations} id="impact-icon-cards" label="Impact illustrations" />
            </section>

            <ComponentReference />

            <section id="brand-kit" aria-labelledby="kit-title" className="scroll-mt-28 bg-dark text-white">
                <div className="mx-auto grid max-w-6xl items-end gap-6 px-5 py-12 md:grid-cols-2 md:px-8 md:py-16">
                    <div>
                        <p className={`${eyebrow} text-secondary`}>For partners &amp; media</p>
                        <h2 id="kit-title" className="mt-3 font-heading text-4xl font-bold md:text-5xl">Take the TAS brand kit.</h2>
                        <p className="mt-4 max-w-xl font-body text-lg leading-relaxed text-white/90">One download with the colour and monochrome logos, both icon sets, and a plain-text guide to using the identity.</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:justify-end">
                        <a className={buttonStyles({ variant: "primary", className: "min-h-12" })} href={kitUrl} download>Download full kit (ZIP)</a>
                        <a className={lightLink} href="/brand-assets/usage.txt" download="tas-brand-usage.txt">Download guide (TXT)</a>
                    </div>
                </div>
            </section>

            <section id="logos" aria-labelledby="logos-title" className={section}>
                <h2 id="logos-title" className="font-heading text-4xl font-bold">Individual logo files</h2>
                <div className="mt-6"><BrandCardRail id="colour-logo-cards" label="Colour logo files" total={logoAssets.length} expandable gridClass="gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {logoAssets.map(logo => <li key={logo.src} className="overflow-hidden rounded-3xl border border-dark/10">
                        <div className={`grid h-32 place-items-center md:h-48 ${logo.background}`}>
                            <Image src={logo.src} alt="" width={96} height={96} unoptimized className="h-24 w-24 object-contain" />
                        </div>
                        <div className="p-6">
                            <h3 className="font-heading text-2xl font-bold">{logo.title}</h3>
                            <p className="mt-2 font-body text-dark/80">{logo.use}</p>
                            <a className={textLink} href={logo.src} download={logo.filename}>Download {logo.title.toLowerCase()} ({logo.format})</a>
                        </div>
                    </li>)}
                </BrandCardRail></div>
                <h3 className="mt-10 font-heading text-2xl font-bold">Monochrome logos</h3>
                <p className="mt-2 font-body text-dark/80">Use black on light backgrounds or white on dark backgrounds. All four downloads have transparent backgrounds.</p>
                <div className="mt-4"><BrandCardRail id="monochrome-logo-cards" label="Monochrome logo files" total={monochromeLogos.length} expandable gridClass="gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {monochromeLogos.map(logo => <li key={logo.src} className="overflow-hidden rounded-2xl border border-dark/10">
                        <div className={`grid h-32 place-items-center ${logo.background}`}>
                            <Image src={logo.src} alt="" width={80} height={80} unoptimized className="h-20 w-20 object-contain" />
                        </div>
                        <div className="border-t border-dark/10 px-4 py-2">
                            <a className={textLink} href={logo.src} download aria-label={`Download ${logo.title} (SVG)`}>{logo.title} (SVG)</a>
                        </div>
                    </li>)}
                </BrandCardRail></div>
            </section>

            <section aria-labelledby="use-title" className="bg-primary/5 px-4 py-14 md:py-20">
                <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
                    <div>
                        <h2 id="use-title" className="font-heading text-4xl font-bold">Using the brand</h2>
                        <ul className="mt-5 list-disc space-y-3 pl-5 font-body leading-relaxed text-dark/80">
                            <li>Use Tech &amp; Sun on first mention; use TAS after that.</li>
                            <li>Keep the logo upright, proportional and unaltered. Leave space around it and choose a background with clear contrast.</li>
                            <li>For joint materials, keep the organisations’ marks distinct and share the draft with your TAS contact before release.</li>
                            <li>Don’t use the logo to imply sponsorship, partnership or endorsement that TAS has not confirmed.</li>
                        </ul>
                        <div className="mt-4 flex flex-wrap gap-x-6">
                            <Link className={textLink} href="/about#contact">Contact TAS about brand use</Link>
                        </div>
                    </div>
                    <div className="rounded-3xl border border-dark/10 bg-white p-6 md:p-8">
                        <h3 className="font-heading text-2xl font-bold">About Tech &amp; Sun</h3>
                        <p className="mt-4 font-body leading-relaxed text-dark/80">Tech &amp; Sun (TAS) builds solar-powered community hubs in Nigeria. The hubs give students, creatives and builders access to electricity, internet and shared spaces to learn, work and build.</p>
                        <Link className={`mt-4 ${textLink}`} href="/about">More about TAS</Link>
                    </div>
                </div>
            </section>

        </main>
        <Footer showMemorial={false} showTeam={false} showContact={false} />
    </>;
}
