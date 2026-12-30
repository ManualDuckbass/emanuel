"use client";

import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
    const media = window.matchMedia(QUERY);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
}

interface MotionContextType {
    /** Continuous motion (light beams, slideshow, spinner) stands still */
    paused: boolean;
    toggle: () => void;
}

const MotionContext = createContext<MotionContextType | undefined>(undefined);

/**
 * Motion follows the visitor's device setting until they use the pause button.
 * MotionConfig covers the one-off entrance animations.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
    const prefersReduced = useSyncExternalStore(
        subscribe,
        () => window.matchMedia(QUERY).matches,
        () => false
    );
    const [choice, setChoice] = useState<boolean | null>(null);
    const paused = choice ?? prefersReduced;

    return (
        <MotionContext.Provider value={{ paused, toggle: () => setChoice(!paused) }}>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </MotionContext.Provider>
    );
}

export function useMotionPaused() {
    const context = useContext(MotionContext);
    if (context === undefined) {
        throw new Error("useMotionPaused must be used within a MotionProvider");
    }
    return context;
}
