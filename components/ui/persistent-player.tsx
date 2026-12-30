"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Minimize2, Maximize2 } from "lucide-react";
import { usePlayer } from "@/context/player-context";
import { useEffect, useRef } from "react";
import { useMotionPaused } from "@/context/motion-context";
import { useModal } from "@/lib/use-modal";

export function PersistentPlayer() {
    const { activeRelease, isMinimized, isOpen, close, minimize, maximize } = usePlayer();

    const { paused } = useMotionPaused();
    const playerRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);

    const openerRef = useRef<Element | null>(null);

    // Has to run before useModal moves the focus
    useEffect(() => {
        if (isOpen) openerRef.current = document.activeElement;
    }, [isOpen]);

    useModal(playerRef, isOpen && !isMinimized, () => {
        minimize();
        toggleRef.current?.focus();
    });

    // Give focus back once the player closes.
    // Has to clean up after useModal, which makes the page focusable again.
    useEffect(() => {
        if (!isOpen) return;
        return () => {
            if (document.activeElement === document.body && openerRef.current instanceof HTMLElement) {
                openerRef.current.focus({ preventScroll: true });
            }
        };
    }, [isOpen]);

    // Lock scroll when modal is open and maximized
    useEffect(() => {
        if (isOpen && !isMinimized) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen, isMinimized]);

    // Leave room below the page so the small player never covers the footer links
    useEffect(() => {
        if (!isOpen || !isMinimized) return;
        document.body.style.paddingBottom = "6rem";
        return () => {
            document.body.style.paddingBottom = "";
        };
    }, [isOpen, isMinimized]);

    if (!activeRelease || !isOpen) return null;

    return (
        // No mode="wait" here: it would remount the player when minimizing and restart the music
        <AnimatePresence>
            {/* Backdrop - Only visible when maximized */}
            {!isMinimized && (
                <motion.div
                    key="backdrop"
                    data-modal-backdrop
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={minimize} // Clicking backdrop minimizes instead of closing to keep music playing
                    className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] cursor-pointer"
                />
            )}

            {/* Player Container */}
            <motion.div
                key="player"
                ref={playerRef}
                role={isMinimized ? "region" : "dialog"}
                aria-modal={isMinimized ? undefined : true}
                aria-label={`Player: ${activeRelease.title}`}
                tabIndex={-1}
                initial={{ opacity: 0, scale: 0.95, x: "-50%", y: "-50%" }}
                animate={{ opacity: 1, scale: 1, x: "-50%", y: isMinimized ? "0%" : "-50%" }}
                transition={{ type: "spring", duration: 0.6, bounce: 0.2, y: { duration: 0 } }}
                className={`fixed left-1/2 z-[101] border border-white/10 shadow-2xl overflow-hidden focus:outline-none ${isMinimized
                    ? "bottom-[calc(1rem+env(safe-area-inset-bottom))] w-[min(320px,calc(100vw-2rem))] rounded-2xl bg-neutral-900/60 backdrop-blur-md"
                    : "top-1/2 w-full max-w-[min(48rem,calc(100vw-2rem))] rounded-3xl bg-neutral-900"}`}
            >
                {/* Noise Texture */}
                <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`
                    }}
                />

                {/* Content Wrapper */}
                <div className="relative flex flex-col h-full">

                    {/* Header */}
                    <div className={`flex items-center justify-between border-b border-white/5 bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 ${isMinimized ? 'p-1.5 px-3' : 'p-4 pl-5 md:p-8 [@media(max-height:500px)]:p-3 [@media(max-height:500px)]:pl-5'}`}>
                        <div className="flex items-center gap-3 overflow-hidden">
                            {/* Tiny Cover for Minimized */}
                            {isMinimized && (
                                <img src={activeRelease.image} alt="" className="w-8 h-8 rounded-md object-cover flex-shrink-0" />
                            )}

                            <div className="min-w-0">
                                <span className={`text-xs font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-2 ${isMinimized ? 'mb-0' : 'mb-2'}`}>
                                    {!isMinimized && <span className={`w-2 h-2 rounded-full bg-green-500 ${paused ? "" : "animate-pulse"}`} />}
                                    {isMinimized ? '' : <span lang="en">Now Playing</span>}
                                </span>
                                <h3 className={`font-black font-heading uppercase tracking-tight text-white truncate ${isMinimized ? 'text-sm' : 'text-xl md:text-2xl'}`}>
                                    {activeRelease.title}
                                </h3>
                            </div>
                        </div>

                        <div className="flex items-center gap-1">
                            {/* Minimize/Maximize Button */}
                            <button
                                ref={toggleRef}
                                onClick={isMinimized ? maximize : minimize}
                                className="p-3 md:p-2 rounded-full hover:bg-white/10 transition-colors group"
                                aria-label={isMinimized ? "Player vergrößern" : "Player verkleinern"}
                                title={isMinimized ? "Player vergrößern" : "Player verkleinern"}
                            >
                                {isMinimized ? (
                                    <Maximize2 className="w-4 h-4 text-neutral-400 group-hover:text-white" />
                                ) : (
                                    <Minimize2 className="w-5 h-5 text-neutral-400 group-hover:text-white" />
                                )}
                            </button>

                            {/* Close Button */}
                            <button
                                onClick={close}
                                className="p-3 md:p-2 rounded-full hover:bg-white/10 transition-colors group"
                                aria-label="Player schließen"
                                title="Player schließen"
                            >
                                <X className={`text-neutral-400 group-hover:text-white ${isMinimized ? 'w-4 h-4' : 'w-6 h-6'}`} />
                            </button>
                        </div>
                    </div>

                    {/* Iframe Container - Hidden or styled differently based on state if needed, but we keep it mounted to persist audio */}
                    <div inert={isMinimized} className={`relative bg-black/50 transition-all duration-300 ${isMinimized ? 'h-0 opacity-0 overflow-hidden' : 'p-4 md:p-8 [@media(max-height:500px)]:p-3'}`}>
                        <div className="rounded-xl overflow-hidden shadow-lg border border-white/5 bg-black">
                            <iframe
                                title={`SoundCloud-Player: ${activeRelease.title}`}
                                width="100%"
                                height="300"
                                className="h-[min(300px,50svh)]"
                                scrolling="no"
                                frameBorder="no"
                                allow="autoplay"
                                src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(activeRelease.soundcloudUrl)}&color=%2300d9ff&auto_play=true&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true`}
                            ></iframe>
                        </div>
                    </div>

                    {/* Simple Audio Controls placeholder for minimized view could go here if we were using a custom player, 
                 but for SoundCloud iframe we effectively just hide the visual part and let it play. 
                 Since user cant control Play/Pause in minimized mode with just a hidden iframe, 
                 we might want to keep a tiny slice of the iframe or just accept it's "background audio".
                 
                 Better UX: When minimized, we don't show custom controls since we can't control the iframe easily without API. 
                 We just let it play. User maximizes to Pause.
             */}

                    {/* Footer - Maximized Only */}
                    {!isMinimized && (
                        <div className="relative p-4 md:p-6 [@media(max-height:500px)]:p-3 bg-neutral-900 border-t border-white/5 flex justify-center">
                            <a
                                href={activeRelease.soundcloudUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors uppercase tracking-widest font-bold group"
                            >
                                Auf SoundCloud anhören
                                <span className="sr-only"> (öffnet in neuem Tab)</span>
                                <ExternalLink aria-hidden="true" className="w-4 h-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                            </a>
                        </div>
                    )}

                    {/* Progress Bar (Visual Flair for Minimized) */}
                    {isMinimized && (
                        <div className="h-1 w-full bg-neutral-800">
                            <div className="h-full bg-green-500 animate-[progress_120s_linear_infinite]" style={{ width: '100%' }} />
                        </div>
                    )}
                </div>

            </motion.div>
        </AnimatePresence>
    );
}
