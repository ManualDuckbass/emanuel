"use client";

import { Pause, Play } from "lucide-react";
import { useMotionPaused } from "@/context/motion-context";
import { cn } from "@/lib/utils";

/** Pauses and resumes all continuous motion on the page */
export function MotionToggle({ className }: { className?: string }) {
    const { paused, toggle } = useMotionPaused();
    const label = paused ? "Animationen abspielen" : "Animationen anhalten";
    const Icon = paused ? Play : Pause;

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={label}
            title={label}
            className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/70 text-white transition-colors hover:bg-white hover:text-black",
                className
            )}
        >
            <Icon className="h-4 w-4 fill-current" aria-hidden="true" />
        </button>
    );
}
