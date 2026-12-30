"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Play, X } from "lucide-react";
import { SPOTIFY_PLAYLIST } from "@/lib/config";
import { useMotionPaused } from "@/context/motion-context";
import { usePlayer } from "@/context/player-context";

// The open ring from the logo, repeated like the grooves of a record
const GROOVES = [
    { r: 118, width: 20, turn: 0, opacity: 1 },
    { r: 158, width: 3, turn: 40, opacity: 0.55 },
    { r: 182, width: 12, turn: 95, opacity: 0.3 },
    { r: 214, width: 3, turn: 150, opacity: 0.5 },
    { r: 242, width: 22, turn: 215, opacity: 0.16 },
    { r: 278, width: 3, turn: 270, opacity: 0.4 },
    { r: 312, width: 26, turn: 330, opacity: 0.1 },
    { r: 350, width: 3, turn: 60, opacity: 0.28 },
    { r: 386, width: 14, turn: 120, opacity: 0.08 },
];

function Record({ spinning }: { spinning: boolean }) {
    return (
        <svg
            viewBox="0 0 800 800"
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 lg:h-[860px] lg:w-[860px]"
        >
            <g
                className="origin-center animate-[spin_24s_linear_infinite] motion-reduce:animate-none"
                style={{ animationPlayState: spinning ? "running" : "paused" }}
            >
                {GROOVES.map(({ r, width, turn, opacity }) => (
                    <circle
                        key={r}
                        cx="400"
                        cy="400"
                        r={r}
                        fill="none"
                        stroke="white"
                        strokeWidth={width}
                        strokeOpacity={opacity}
                        pathLength={100}
                        strokeDasharray="87 13"
                        transform={`rotate(${turn} 400 400)`}
                    />
                ))}
            </g>
        </svg>
    );
}

export function Playlist() {
    const [open, setOpen] = useState(false);
    const { isOpen: setIsPlaying, close: closeSet } = usePlayer();

    // Never let a SoundCloud set and the playlist play over each other
    if (setIsPlaying && open) setOpen(false);

    const { paused } = useMotionPaused();
    const fromCover = useRef(false);
    const playerRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const player = playerRef.current;
        if (!open || !player) return;
        // On phones the player opens below the button, so bring it into view
        player.scrollIntoView({ behavior: paused ? "auto" : "smooth", block: "nearest" });
        // The round play button is replaced by the player, so keep the keyboard position here
        if (fromCover.current) player.focus({ preventScroll: true });
        fromCover.current = false;
        // Only when the player opens, not when the motion setting changes
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open]);

    const listen = () => {
        closeSet();
        setOpen(true);
    };

    const { id } = SPOTIFY_PLAYLIST;

    return (
        <section id="playlist" tabIndex={-1} className="focus:outline-none relative z-10 bg-black px-4 py-20 text-white md:py-24">
            <div className="mx-auto max-w-7xl space-y-8 md:space-y-16">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col items-start justify-between gap-2 border-b border-neutral-800 pb-6 md:flex-row md:items-end md:pb-8"
                >
                    <h2 className="font-heading text-5xl font-black uppercase tracking-tighter md:text-8xl">Playlist</h2>
                    <span className="mb-2 font-mono text-sm uppercase tracking-widest text-neutral-400">Auf Spotify</span>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="grid overflow-hidden rounded-3xl bg-neutral-900 lg:min-h-[560px] lg:grid-cols-2"
                >
                    <div className="relative z-10 flex flex-col justify-center gap-6 p-6 pt-10 sm:p-10 lg:p-14">
                        <h3 className="font-heading text-4xl font-black uppercase leading-none tracking-tighter md:text-6xl">
                            Der Sound hinter den Sets
                        </h3>
                        <p className="max-w-md text-lg leading-relaxed text-neutral-300 md:text-xl">
                            Tech House, Techno und Dubstep: Diese Songs prägen meinen Stil. Hör rein und erlebe, was dich auf der Tanzfläche erwartet.
                        </p>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                            <button
                                type="button"
                                onClick={open ? () => setOpen(false) : listen}
                                className="inline-flex h-14 items-center gap-3 rounded-full bg-white px-8 text-lg font-bold text-black transition-colors hover:bg-neutral-200"
                            >
                                {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Play aria-hidden="true" className="h-5 w-5 fill-current" />}
                                {open ? "Player schließen" : "Playlist anhören"}
                            </button>
                            <a
                                href={`https://open.spotify.com/playlist/${id}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-12 items-center gap-2 font-bold underline decoration-1 underline-offset-8"
                            >
                                In Spotify öffnen
                                <span className="sr-only"> (öffnet in neuem Tab)</span>
                                <ExternalLink aria-hidden="true" className="h-4 w-4" />
                            </a>
                        </div>
                        <p className="max-w-md text-sm text-neutral-400">
                            Erst wenn du auf „Playlist anhören“ klickst, wird der Player von Spotify geladen. Mehr dazu unter{" "}
                            <a href="/impressum#datenschutz" className="underline hover:text-white">Datenschutz</a>.
                        </p>
                    </div>

                    <div className="relative flex min-h-[340px] sm:min-h-[420px] items-center justify-center overflow-hidden p-4 sm:p-10">
                        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_35%)] lg:[mask-image:linear-gradient(to_right,transparent,black_45%)]">
                            <Record spinning={open && !paused} />
                        </div>
                        {open ? (
                            <motion.div
                                ref={playerRef}
                                tabIndex={-1}
                                initial={{ opacity: 0, scale: 0.92 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className="relative w-full max-w-md scroll-my-6 rounded-xl shadow-2xl"
                            >
                                <iframe
                                    title="Spotify-Playlist von Manual Duckbass"
                                    src={`https://open.spotify.com/embed/playlist/${id}?theme=0`}
                                    width="100%"
                                    height="352"
                                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                                    className="block rounded-xl"
                                />
                            </motion.div>
                        ) : (
                            <button
                                type="button"
                                onClick={() => {
                                    fromCover.current = true;
                                    listen();
                                }}
                                aria-label="Playlist anhören"
                                className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 hover:scale-110"
                            >
                                <Play aria-hidden="true" className="ml-1 h-10 w-10 fill-current" />
                            </button>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
