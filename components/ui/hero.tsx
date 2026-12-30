import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Beams from "@/components/Beams";
import { useRef } from "react";
import { MotionToggle } from "@/components/ui/motion-toggle";
import { useMotionPaused } from "@/context/motion-context";
import { usePlayer } from "@/context/player-context";
import { RELEASES } from "@/lib/config";
import type { Variants } from "framer-motion";

// Magnetic Button Component for internal use
function MagneticButton({ children, className, ...props }: { children: React.ReactNode; className?: string;[key: string]: any }) {
    const ref = useRef<HTMLButtonElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * 0.15);
        y.set((e.clientY - centerY) * 0.15);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.button
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={className}
            style={{ x, y }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
            {...props}
        >
            {children}
        </motion.button>
    );
}

const titleVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.3
        }
    }
};

const charVariants: Variants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: { type: "spring", damping: 12, stiffness: 200 }
    }
};

export function Hero() {
    const { play } = usePlayer();
    const { paused } = useMotionPaused();

    return (
        <section className="relative min-h-[100svh] py-20 md:py-0 [@media(max-height:500px)]:!py-20 w-full flex items-center justify-center overflow-hidden bg-black">
            {/* Wave Background */}
            <div className="absolute inset-0 z-0" aria-hidden="true">
                <Beams paused={paused} />
            </div>

            {/* Darkens the beams so the text stays readable */}
            <div className="absolute inset-0 z-10 bg-black/45" aria-hidden="true" />

            {/* Content */}
            <div className="relative z-20 flex w-full flex-col items-center text-center px-4 max-w-6xl mx-auto space-y-8 md:space-y-12 [@media(max-height:500px)]:!space-y-5">
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="space-y-2"
                >
                    <span className="text-xs md:text-sm uppercase tracking-[0.3em] md:tracking-[0.5em] text-neutral-300 font-heading font-black">
                        Offizielle Website
                    </span>
                </motion.div>

                <motion.h1
                    initial="hidden"
                    animate="visible"
                    variants={titleVariants}
                    className="text-[clamp(3rem,16.5vw,6rem)] md:text-9xl [@media(max-height:500px)]:!text-7xl font-black font-heading text-white uppercase tracking-tighter leading-[0.85] perspective-1000"
                >
                    {/* Screen readers get the name as words instead of single letters */}
                    <span className="sr-only">Manual Duckbass</span>
                    <span className="flex flex-wrap justify-center overflow-hidden" aria-hidden="true">
                        {"MANUAL".split("").map((char, i) => (
                            <motion.span key={i} variants={charVariants} className="inline-block origin-bottom">
                                {char}
                            </motion.span>
                        ))}
                    </span>
                    <span className="flex flex-wrap justify-center overflow-hidden" aria-hidden="true">
                        {"DUCKBASS".split("").map((char, i) => (
                            <motion.span key={i} variants={charVariants} className="text-neutral-400 inline-block origin-bottom">
                                {char}
                            </motion.span>
                        ))}
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1.5, delay: 1.5 }}
                    className="text-lg md:text-2xl text-neutral-300 max-w-2xl mx-auto leading-relaxed font-light tracking-wide"
                >
                    Tech House · Techno · Dubstep
                    <span className="block text-balance text-white/80">Ein Sound, der sich nicht auf ein Genre festlegt.</span>
                    <span className="block text-white/80">Hör selbst.</span>
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 2, type: "spring" }}
                    className="flex flex-col md:flex-row gap-6 pt-2 md:pt-8 items-center"
                >
                    <MagneticButton onClick={() => play(RELEASES.latest)} className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-base md:text-lg font-black font-heading uppercase tracking-widest bg-white text-black hover:bg-neutral-200 px-8 h-14 md:px-10 md:h-16 hover:scale-110 transition-transform">
                        Neuer Release
                    </MagneticButton>
                </motion.div>
            </div>

            <MotionToggle className="absolute bottom-6 right-4 z-30 md:bottom-10 md:right-12" />

            {/* Footer ticker or scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3, duration: 1 }}
                className="absolute bottom-6 md:bottom-12 left-0 w-full flex [@media(max-height:600px)]:hidden justify-center z-20 bg-transparent pointer-events-none"
            >
                <motion.div
                    animate={paused ? { y: 0 } : { y: [0, 10, 0] }}
                    transition={paused ? { duration: 0 } : { duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="flex flex-col items-center gap-2 opacity-80 bg-transparent"
                >
                    <span className="text-xs uppercase tracking-[0.12em] md:tracking-[0.3em] text-white">Scrollen zum Entdecken</span>
                    <ChevronDown aria-hidden="true" className="w-4 h-4 text-white" />
                </motion.div>
            </motion.div>
        </section>
    );
}
