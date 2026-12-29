import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { buttonStyles } from "@/components/ui/button-styles";
import styles from "./SupportTAS.module.css";

export default function SupportTAS() {
    return (
        <section id="support" aria-labelledby="support-title" className="px-4 py-16 md:py-20">
            <div
                data-testid="giveth-glass-frame"
                className={`mx-auto max-w-6xl ${styles.glassFrame}`}
            >
                <span
                    aria-hidden="true"
                    data-testid="giveth-watermark"
                    className={styles.watermark}
                >
                    <Image
                        src="/giveth-mark.svg"
                        alt=""
                        width={352}
                        height={352}
                        className="size-full"
                    />
                </span>
                <div className="relative z-10 min-w-0">
                    <h2 id="support-title" className="font-heading text-3xl font-bold leading-tight md:text-4xl">
                        Help keep TAS hubs free
                    </h2>
                    <p className="mt-3 max-w-xl font-body text-base leading-relaxed text-dark/75 md:text-lg">
                        Support free access to solar power, internet, and space to learn and build.
                    </p>
                </div>
                <a
                    href="https://www.giveth.io/project/tech-and-sun"
                    className={buttonStyles({ className: `relative z-10 max-w-full shrink-0 ${styles.donate}` })}
                >
                    Donate on Giveth <ArrowUpRight size={20} className="shrink-0" aria-hidden="true" />
                </a>
            </div>
        </section>
    );
}
