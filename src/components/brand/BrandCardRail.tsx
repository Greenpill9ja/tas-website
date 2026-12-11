"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./BrandCardRail.module.css";

const railButton = "inline-flex min-h-11 items-center justify-center rounded-full border border-dark/15 px-3 font-body text-sm font-semibold text-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-disabled:opacity-40";

export default function BrandCardRail({ id, label, total, gridClass, expandable = false, children }: {
    id: string;
    label: string;
    total: number;
    gridClass: string;
    expandable?: boolean;
    children: ReactNode;
}) {
    const track = useRef<HTMLUListElement>(null);
    const [expanded, setExpanded] = useState(false);
    const [ready, setReady] = useState(false);
    const [edges, setEdges] = useState({ start: true, end: false });

    useEffect(() => {
        const list = track.current;
        if (!list) return;
        const sync = () => {
            const start = list.scrollLeft <= 1;
            const end = list.scrollWidth - list.clientWidth - list.scrollLeft <= 1;
            setEdges(current => current.start === start && current.end === end ? current : { start, end });
            setReady(true);
        };

        const observer = new ResizeObserver(sync);
        observer.observe(list);
        list.addEventListener("scroll", sync, { passive: true });
        sync();
        return () => {
            observer.disconnect();
            list.removeEventListener("scroll", sync);
        };
    }, [expanded]);

    function move(direction: -1 | 1) {
        if (direction === -1 ? edges.start : edges.end) return;
        const list = track.current;
        const first = list?.children[0];
        const second = list?.children[1];
        if (!list || !first || !second) return;
        const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
        list.scrollBy({ left: direction * step });
    }

    return (
        <div className="min-w-0">
            <div role="group" aria-label={`${label} controls`} className={`${styles.controls} mb-2 flex-wrap items-center gap-x-3 gap-y-2`}>
                <p className="mr-auto font-body text-sm text-dark/75">
                    {total} cards{expanded ? "" : " · Swipe to browse"}
                </p>
                {ready && !expanded && <>
                    <button type="button" className={railButton} aria-controls={id} aria-disabled={edges.start} aria-label={`Previous card in ${label}`} onClick={() => move(-1)}>Prev</button>
                    <button type="button" className={railButton} aria-controls={id} aria-disabled={edges.end} aria-label={`Next card in ${label}`} onClick={() => move(1)}>Next</button>
                </>}
                {ready && expandable && <button type="button" className={railButton} aria-controls={id} aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>
                    {expanded ? "Back to swipe view" : "View all"}
                </button>}
            </div>
            <ul ref={track} id={id} role="list" aria-label={label} className={`${styles.track} ${expanded ? styles.expanded : ""} ${gridClass}`}>
                {children}
            </ul>
        </div>
    );
}
