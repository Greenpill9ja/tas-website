type AudienceCardProps = {
    position: number;
    title: string;
    body: string;
    heading?: "h3" | "h4";
};

export const audienceCardExamples = [
    { title: "Students", body: "Students get dependable power, internet and a focused place to study or research. Learning sessions and peer support help them turn access into practical progress." },
    { title: "Creatives", body: "Creatives can develop and share their work using dependable tools and connectivity. The hub also gives them a community for feedback, collaboration and visibility." },
    { title: "Builders", body: "Builders can code, prototype and participate in open-source ecosystems. Workshops, mentorship and community connections help ideas become useful projects." },
] satisfies Pick<AudienceCardProps, "title" | "body">[];

export default function AudienceCard({ position, title, body, heading: Heading = "h3" }: AudienceCardProps) {
    return (
        <article className="h-full rounded-3xl border border-dark/10 bg-vibrant p-7">
            <p className="font-heading text-sm font-black text-primary" aria-hidden="true">{String(position).padStart(2, "0")}</p>
            <Heading className="mt-8 font-heading text-3xl font-bold">{title}</Heading>
            <p className="mt-5 font-body leading-relaxed text-dark/70">{body}</p>
        </article>
    );
}
