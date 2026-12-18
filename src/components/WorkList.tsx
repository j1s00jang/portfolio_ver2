import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { projects } from "@/lib/projects";
import { CursorSpeechBubble } from "./CursorSpeechBubble";

function canShowWorkTip() {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function WorkList() {
    const [tip, setTip] = useState<{
        x: number;
        y: number;
        text: string;
    } | null>(null);

    return (
        <section
            id="work"
            className="px-6 md:px-10 py-24 md:py-40 scroll-mt-20"
        >
            <div className="mx-auto max-w-[1440px]">
                <div className="mb-14 flex items-baseline justify-between">
                    <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Work
                    </h2>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums uppercase tracking-[0.15em]">
                        {String(projects.length).padStart(2, "0")} Projects
                    </span>
                </div>

                <ul
                    className="border-t border-border/70"
                    onMouseLeave={() => setTip(null)}
                >
                    {projects.map((p, i) => (
                        <motion.li
                            key={p.slug}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{
                                duration: 0.6,
                                delay: i * 0.05,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="border-b border-border/70"
                            onMouseEnter={(e) => {
                                if (!canShowWorkTip()) return;
                                setTip({
                                    x: e.clientX,
                                    y: e.clientY,
                                    text: p.hoverBlurb ?? p.summary,
                                });
                            }}
                            onMouseMove={(e) => {
                                if (!canShowWorkTip()) return;
                                setTip({
                                    x: e.clientX,
                                    y: e.clientY,
                                    text: p.hoverBlurb ?? p.summary,
                                });
                            }}
                        >
                            <Link
                                to="/work/$slug"
                                params={{ slug: p.slug }}
                                className="group block py-7 md:py-9"
                                onClick={() => {
                                    window.history.replaceState(
                                        null,
                                        "",
                                        `${window.location.pathname}#work`,
                                    );
                                }}
                            >
                                <div className="flex items-center gap-4 md:gap-6 lg:gap-8">
                                    <div className="flex min-w-0 flex-1 items-baseline gap-5 md:gap-8">
                                        <span className="w-8 shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                                            0{i + 1}
                                        </span>
                                        <h3 className="min-w-0 font-display text-3xl font-medium tracking-tight transition-transform duration-500 ease-out group-hover:translate-x-2 group-hover:text-accent md:text-4xl lg:text-5xl xl:text-6xl">
                                            {p.title}
                                        </h3>
                                    </div>

                                    {/* Desktop / tablet meta — fixed columns so roles share one right edge */}
                                    <div className="hidden shrink-0 items-center gap-5 md:flex lg:gap-8 xl:gap-10">
                                        <span className="w-[11.5rem] text-right text-sm leading-snug text-muted-foreground lg:w-[14rem] xl:w-[16.5rem]">
                                            {p.role}
                                        </span>
                                        <span className="w-36 text-right text-sm tabular-nums text-muted-foreground lg:w-44">
                                            {p.year}
                                        </span>
                                        <ArrowUpRight
                                            className="h-5 w-5 shrink-0 transition-all duration-500 ease-out group-hover:rotate-45 group-hover:text-accent"
                                            strokeWidth={1.5}
                                        />
                                    </div>
                                </div>
                                <p className="mt-3 ml-14 text-sm text-muted-foreground md:hidden">
                                    {p.year} · {p.role}
                                </p>
                            </Link>
                        </motion.li>
                    ))}
                </ul>
            </div>

            {tip ? (
                <CursorSpeechBubble
                    x={tip.x}
                    y={tip.y}
                    variant="solid"
                >
                    {tip.text}
                </CursorSpeechBubble>
            ) : null}
        </section>
    );
}
