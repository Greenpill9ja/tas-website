import { ArrowUpRight } from "lucide-react";
import { buttonStyles } from "@/components/ui/button-styles";

export default function SupportTAS() {
    return (
        <section id="support" aria-labelledby="support-title" className="border-t border-primary/10 bg-primary/5 px-4 py-16 md:py-20">
            <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 id="support-title" className="font-heading text-3xl font-bold leading-tight md:text-4xl">
                        Help keep TAS hubs free
                    </h2>
                    <p className="mt-3 max-w-xl font-body text-base leading-relaxed text-dark/75 md:text-lg">
                        Support free access to solar power, internet, and space to learn and build.
                    </p>
                </div>
                <a href="https://www.giveth.io/project/tech-and-sun" className={buttonStyles({ className: "w-full shrink-0 sm:w-auto" })}>
                    Donate on Giveth <ArrowUpRight size={20} aria-hidden="true" />
                </a>
            </div>
        </section>
    );
}
