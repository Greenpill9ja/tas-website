import Link from "next/link";
import BrandCardRail from "@/components/brand/BrandCardRail";
import AudienceCard, { audienceCardExamples } from "@/components/ui/AudienceCard";
import { buttonStyles } from "@/components/ui/button-styles";

const exampleActions = [
    { variant: "primary", use: "Primary · the main next step", label: "Contact the team", href: "/about#contact" },
    { variant: "secondary", use: "Secondary · a useful alternative", label: "See hub activities", href: "/#activities" },
    { variant: "text", use: "Text · a lower-priority link", label: "Explore the TAS icons", href: "#illustrations" },
] as const;

const editingGuide = [
    { name: "Action link", editable: "Label and destination. Use the variant the page calls for.", fixed: "Colour, spacing, focus styles and link behaviour." },
    { name: "Audience card", editable: "Title and a short description.", fixed: "Typography, panel styling and the display number, which follows the card’s position." },
    { name: "Card carousel", editable: "Section title, which cards appear, and their order.", fixed: "Swipe and navigation controls on phones; grid on larger screens." },
];

export default function ComponentReference() {
    return (
        <section id="components" aria-labelledby="components-title" className="mx-auto max-w-6xl scroll-mt-28 border-t border-dark/15 px-5 py-16 md:px-8 md:py-24">
            <p className="font-body text-sm font-bold uppercase tracking-widest text-primary">Website components</p>
            <h2 id="components-title" className="mt-3 font-heading text-4xl font-bold md:text-5xl">How we build TAS pages.</h2>
            <p className="mt-4 max-w-2xl font-body text-lg leading-relaxed text-dark/80">
                Try the same action styles and cards used across the site. Use these patterns when building or editing a TAS page.
            </p>

            <div className="mt-8 rounded-3xl border border-dark/10 bg-vibrant p-6 md:p-8">
                <h3 className="font-heading text-2xl font-bold">Buttons and links</h3>
                <p className="mt-2 font-body text-dark/80">Use one primary action per section. Use a real link to take people somewhere and a button for actions on the current page.</p>
                <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
                    {exampleActions.map(({ variant, use, label, href }) => (
                        <li key={variant} className="rounded-2xl bg-white p-4">
                            <p className="mb-3 font-body text-sm font-semibold text-dark/80">{use}</p>
                            <Link href={href} className={buttonStyles({ variant, className: "max-w-full text-center" })}>{label}</Link>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-10">
                <h3 className="font-heading text-2xl font-bold">Cards and mobile carousel</h3>
                <p className="mb-5 mt-2 max-w-2xl font-body text-dark/80">
                    These are the audience cards from the About page. On a phone, swipe, use the navigation buttons, or choose View all. On a wider screen the same cards appear in a grid.
                </p>
                <BrandCardRail id="component-example-cards" label="Component example cards" total={audienceCardExamples.length} expandable gridClass="gap-4 md:grid-cols-3">
                    {audienceCardExamples.map((item, index) => (
                        <li key={item.title}><AudienceCard {...item} position={index + 1} heading="h4" /></li>
                    ))}
                </BrandCardRail>
            </div>

            <div aria-labelledby="component-content-fields" className="mt-10 rounded-3xl border border-dark/10 bg-white p-6 md:p-8">
                <h3 id="component-content-fields" className="font-heading text-2xl font-bold">Content editing guide</h3>
                <p className="mt-2 font-body text-dark/80">These are recommended CMS fields. Component styling and behaviour stay in code.</p>
                <dl className="mt-5 divide-y divide-dark/10">
                    {editingGuide.map(({ name, editable, fixed }) => (
                        <div key={name} className="grid gap-2 py-4 sm:grid-cols-3 sm:gap-4">
                            <dt className="font-heading text-lg font-bold text-primary">{name}</dt>
                            <dd className="font-body text-dark/80"><strong className="text-dark">Editable:</strong> {editable}</dd>
                            <dd className="font-body text-dark/80"><strong className="text-dark">Built in:</strong> {fixed}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
