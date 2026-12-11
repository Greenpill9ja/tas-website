import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, House, Sun, Wifi } from "lucide-react";
import Footer from "@/components/sections/Footer";
import AboutHeroCarousel from "@/components/about/AboutHeroCarousel";
import SiteHeader from "@/components/SiteHeader";
import AudienceCard, { audienceCardExamples } from "@/components/ui/AudienceCard";
import { buttonStyles } from "@/components/ui/button-styles";

export const metadata: Metadata = {
    title: "About Tech & Sun (TAS)",
    description: "Tech & Sun builds dependable, solar-powered community infrastructure across Nigeria.",
    alternates: { canonical: "/about" },
    openGraph: {
        title: "About Tech & Sun",
        description: "Free, solar-backed hubs where Nigerian students, creatives and builders can learn, work and grow.",
        url: "/about",
    },
};

const services = [
    { icon: Sun, title: "Reliable electricity", body: "Solar generation and battery storage keep work moving." },
    { icon: Wifi, title: "Fast internet", body: "Starlink connectivity for learning, collaboration and shipping." },
    { icon: House, title: "A place to build", body: "Welcoming space for focused work, workshops and community." },
    { icon: ArrowUpRight, title: "Builder pathways", body: "Events, networks and tools that turn access into opportunity." },
];

const impactMetrics = [
    { value: "24/7", label: "solar-backed power", icon: "/icons/about-solar-backed-power-final.svg" },
    { value: "FREE", label: "access for community", icon: "/icons/about-community-access-final.svg" },
    { value: "2", label: "hub locations", icon: "/icons/hub-development.svg" },
    { value: "1", label: "shared builder network", icon: "/icons/partnerships.svg" },
];

const growthSteps = [
    { number: "01", title: "Learn", body: "Learn what students, creatives and builders need from a shared space. Work with trusted local stewards to shape the hub around those priorities." },
    { number: "02", title: "Build", body: "Build the essential infrastructure: solar power, battery storage, internet and a functional workspace. Local partners help turn the plan into a dependable place." },
    { number: "03", title: "Activate", body: "Activate the hub through open access, learning sessions and community programming. Support helps participants use the infrastructure with confidence." },
    { number: "04", title: "Grow", body: "Grow by learning from how the hub is used and strengthening local partnerships. Each lesson improves the model for future communities." },
];

const education = [
    { number: "01", title: "Digital skills & workshops", body: "Practical sessions help participants use digital tools, explore emerging technologies and build skills they can apply beyond the hub." },
    { number: "02", title: "Peer learning & mentorship", body: "Community-led learning creates room to ask questions, share experience and receive support from peers and experienced builders." },
    { number: "03", title: "Builder pathways", body: "Technical onboarding and project support connect learners to open-source communities, collaborators and opportunities to contribute." },
];

export default function AboutPage() {
    return (
        <>
            <a href="#about-content" className="fixed left-4 top-4 z-50 -translate-y-24 rounded-full bg-dark px-5 py-3 font-body text-sm font-bold text-white transition-transform focus:translate-y-0">Skip to content</a>

            <SiteHeader />

            <main id="about-content" tabIndex={-1} className="w-full overflow-x-hidden bg-white text-dark outline-none">
                <section className="bg-gradient-to-b from-tas-sky to-vibrant px-4 pb-20 pt-32 md:pb-24 md:pt-36">
                    <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
                        <div className="min-w-0">
                            <h1 className="max-w-2xl font-heading text-5xl font-black leading-tight sm:text-6xl">About Tech &amp; Sun</h1>
                            <p className="mt-7 max-w-2xl font-body text-lg leading-relaxed text-dark/75 md:text-xl">Tech &amp; Sun is a community infrastructure initiative building dependable, solar-powered hubs across Nigeria. Our hubs give students, creatives, builders and local communities free access to electricity, internet and shared space to learn, work and grow.</p>
                        </div>
                        <AboutHeroCarousel />
                    </div>
                </section>

                <section className="px-4 py-20 md:py-28" aria-labelledby="why-title"><div className="mx-auto w-full max-w-6xl"><div className="grid gap-8 lg:grid-cols-2 lg:items-end"><div><p className="font-body text-xs font-black uppercase tracking-widest text-primary">Why we exist</p><h2 id="why-title" className="mt-4 font-heading text-4xl font-bold md:text-6xl">Why TAS exists</h2></div><p className="max-w-xl font-body text-lg leading-relaxed text-dark/70">Across Nigeria, unreliable electricity and costly connectivity interrupt learning, limit creative work and make it harder to build. TAS closes that gap with locally rooted infrastructure people can count on.</p></div><dl className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{impactMetrics.map(({ value, label, icon }) => <div key={label} className="relative overflow-hidden rounded-3xl bg-vibrant p-7"><Image src={icon} alt="" width={64} height={64} aria-hidden="true" className="absolute right-6 top-4 object-contain" /><dd className="pr-16 font-heading text-4xl font-black text-primary">{value}</dd><dt className="mt-5 font-body text-base font-semibold text-dark/70">{label}</dt></div>)}</dl></div></section>

                <section className="bg-primary px-4 py-20 text-white md:py-28" aria-labelledby="services-title"><div className="mx-auto w-full max-w-6xl"><p className="font-body text-xs font-black uppercase tracking-widest text-secondary">What the hubs provide</p><h2 id="services-title" className="mt-4 max-w-4xl font-heading text-4xl font-bold leading-tight md:text-6xl">Free essentials for people ready to learn, build and grow.</h2><div className="mt-14 grid gap-5 md:grid-cols-2">{services.map(({ icon: Icon, title, body }) => <article key={title} className="rounded-3xl border border-white/15 bg-white/10 p-7 md:p-9"><div className="flex items-center gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-dark"><Icon className="h-6 w-6" aria-hidden="true" /></span><h3 className="font-heading text-2xl font-bold">{title}</h3></div><p className="mt-5 max-w-xl font-body leading-relaxed text-white/75">{body}</p></article>)}</div></div></section>

                <section className="px-4 py-20 md:py-28" aria-labelledby="audience-title"><div className="mx-auto w-full max-w-6xl"><p className="font-body text-xs font-black uppercase tracking-widest text-primary">Built with the community</p><h2 id="audience-title" className="mt-4 max-w-xl font-heading text-4xl font-bold leading-tight md:text-6xl">One hub. Many ways to begin.</h2><div className="mt-14 grid gap-5 md:grid-cols-3">{audienceCardExamples.map((item, index) => <AudienceCard key={item.title} {...item} position={index + 1} />)}</div></div></section>

                <section className="bg-vibrant px-4 py-20 md:py-28" aria-labelledby="story-title"><div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-2 lg:items-center"><div><p className="font-body text-xs font-black uppercase tracking-widest text-primary">Our story</p><h2 id="story-title" className="mt-4 font-heading text-4xl font-bold md:text-6xl">How Tech &amp; Sun began</h2><p className="mt-8 max-w-xl font-body text-lg leading-relaxed text-dark/70">Tech &amp; Sun began with a simple belief: access to reliable infrastructure should not decide who gets to participate in the future.</p><p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-dark/70">The first hub in Owerri brought solar energy, internet and community stewardship into one shared space. The team continues that vision today by developing locally operated hubs for learning, creative work and building.</p><div className="mt-10 flex items-center gap-5 rounded-3xl bg-primary p-6 text-white shadow-xl"><div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white/20"><Image src="/izzy.jpg" alt="Obi Izzy Onwuzurike" fill sizes="96px" className="object-cover" /></div><div><p className="font-body text-xs font-black uppercase tracking-widest text-secondary">Founder • In loving memory</p><h3 className="mt-3 font-heading text-2xl font-bold">Obi “Izzy” Onwuzurike</h3><p className="mt-1 font-body text-sm text-white/70">Founder, Tech &amp; Sun Initiative</p></div></div></div><div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-white shadow-xl"><Image src="/enuguhub.png" alt="A Tech and Sun community hub" fill sizes="(min-width: 1024px) 560px, 100%" className="object-cover" /></div></div></section>

                <section id="greenpill-nigeria" aria-labelledby="greenpill-nigeria-title" className="scroll-mt-24 px-4 pt-16 md:pt-20">
                    <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 rounded-3xl border border-dark/10 bg-white p-6 md:flex-row md:items-center md:gap-10 md:p-10">
                        <div className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-vibrant md:h-36 md:w-36">
                            <Image src="/greenpillnaija.png" alt="" width={88} height={102} sizes="88px" className="h-16 w-16 object-contain md:h-24 md:w-24" />
                        </div>
                        <div>
                            <p className="font-body text-sm font-bold uppercase tracking-widest text-primary">Community partner</p>
                            <h2 id="greenpill-nigeria-title" className="mt-2 font-heading text-3xl font-bold md:text-4xl">Greenpill Nigeria</h2>
                            <p className="mt-3 max-w-2xl font-body leading-relaxed text-dark/80">
                                Greenpill Nigeria, the local chapter of Greenpill Network, helped establish the solar-powered TAS hub at Nnamdi Azikiwe University in Awka. The hub gives students and local builders a place to learn and work with reliable power and internet.
                            </p>
                            <p className="mt-3 max-w-2xl font-body leading-relaxed text-dark/80">
                                As TAS grows, we’re exploring how the chapter’s community can help us meet local stewards for future hubs.
                            </p>
                            <a href="https://greenpill.network/stories/greenpill-nigeria-tech-and-sun-round/" className={buttonStyles({ variant: "text", className: "mt-2 underline underline-offset-4" })}>Read the Awka hub story</a>
                        </div>
                    </div>
                </section>

                <section className="px-4 py-20 md:py-28" aria-labelledby="growth-title"><div className="mx-auto w-full max-w-6xl"><p className="font-body text-xs font-black uppercase tracking-widest text-primary">How a hub grows</p><h2 id="growth-title" className="mt-4 max-w-4xl font-heading text-4xl font-bold leading-tight md:text-6xl">From a shared need to a community resource.</h2><ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{growthSteps.map((item) => <li key={item.title} className="rounded-3xl border border-dark/10 bg-vibrant p-7"><p className="font-heading text-sm font-black text-primary">{item.number}</p><h3 className="mt-7 font-heading text-2xl font-bold">{item.title}</h3><p className="mt-4 font-body leading-relaxed text-dark/70">{item.body}</p></li>)}</ol></div></section>

                <section className="px-4 py-20 md:py-28" aria-labelledby="education-title"><div className="mx-auto w-full max-w-6xl"><p className="font-body text-xs font-black uppercase tracking-widest text-primary">Learning at the center</p><h2 id="education-title" className="mt-4 max-w-5xl font-heading text-4xl font-bold leading-tight md:text-6xl">Infrastructure becomes opportunity through education.</h2><p className="mt-6 max-w-3xl font-body text-lg leading-relaxed text-dark/70">TAS pairs free access with practical learning so people can confidently use the tools, networks and opportunities available through each hub.</p><div className="mt-14 grid gap-5 md:grid-cols-3">{education.map((item) => <article key={item.title} className="rounded-3xl border border-dark/10 bg-vibrant p-7"><p className="font-heading text-sm font-black text-primary">{item.number}</p><h3 className="mt-8 font-heading text-2xl font-bold">{item.title}</h3><p className="mt-5 font-body leading-relaxed text-dark/70">{item.body}</p></article>)}</div></div></section>

                <section className="bg-vibrant px-4 py-20 md:py-28" aria-labelledby="current-title"><div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center"><div><p className="font-body text-xs font-black uppercase tracking-widest text-primary">Where we are now</p><h2 id="current-title" className="mt-4 max-w-xl font-heading text-4xl font-bold md:text-6xl">What we are doing now</h2><ul className="mt-8 grid gap-3 font-body text-lg leading-relaxed text-dark/70"><li>• Keep the active hub dependable for daily learning and work.</li><li>• Run practical workshops, onboarding and community learning sessions.</li><li>• Document participation, lessons and outcomes to improve future hubs.</li><li>• Prepare the next location with local partners and community stewards.</li></ul></div><div className="grid gap-5 sm:grid-cols-2"><article className="rounded-3xl bg-white p-8 shadow-sm"><p className="font-body text-xs font-black uppercase tracking-widest text-dark">Awka</p><h3 className="mt-5 font-heading text-3xl font-bold text-primary">Active hub</h3><p className="mt-8 font-body leading-relaxed">Power • Internet<br />Workspace • Programs</p></article><article className="rounded-3xl bg-white p-8 shadow-sm"><p className="font-body text-xs font-black uppercase tracking-widest text-dark">Enugu</p><h3 className="mt-5 font-heading text-3xl font-bold text-primary">Coming next</h3><p className="mt-8 font-body leading-relaxed">Site development<br />and partner readiness</p></article></div></div></section>

                <section id="brand-resources" aria-labelledby="brand-resources-title" className="scroll-mt-24 px-4 pt-16 md:pt-20">
                    <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-5 rounded-3xl border border-dark/10 bg-vibrant p-6 md:flex-row md:items-center md:justify-between md:p-10">
                        <div>
                            <p className="font-body text-sm font-bold uppercase tracking-widest text-primary">For partners and media</p>
                            <h2 id="brand-resources-title" className="mt-2 font-heading text-3xl font-bold md:text-4xl">Brand resources</h2>
                            <p className="mt-3 max-w-xl font-body leading-relaxed text-dark/80">Find official TAS logos, colours, illustrations and usage guidelines for events, announcements and joint materials.</p>
                        </div>
                        <Link href="/brand" className={buttonStyles({ variant: "secondary", className: "shrink-0" })}>View the brand kit</Link>
                    </div>
                </section>

                <section className="px-4 pb-20 pt-20 md:pb-28"><div className="mx-auto w-full max-w-6xl rounded-callout bg-gradient-to-r from-primary to-light-green p-8 text-white shadow-2xl md:p-12"><p className="font-body text-xs font-black uppercase tracking-widest text-secondary">Connect with Tech &amp; Sun</p><div className="mt-5 grid gap-8 lg:grid-cols-2 lg:items-end"><h2 className="max-w-3xl font-heading text-4xl font-bold leading-tight md:text-6xl">Partner, support or learn more about TAS.</h2><div><p className="font-body text-lg leading-relaxed text-white/75">Bring funding, expertise, equipment or local knowledge—and tell us how you would like to contribute using the contact form below.</p><div className="mt-7 flex flex-col gap-3 sm:flex-row"><a className={buttonStyles()} href="#contact">Contact the team</a><Link className={buttonStyles({ variant: "secondary" })} href="/#activities">See hub activities</Link></div></div></div></div></section>
            </main>

            <Footer showMemorial={false} />
        </>
    );
}
