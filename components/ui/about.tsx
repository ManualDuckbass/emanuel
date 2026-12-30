"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { MotionToggle } from "@/components/ui/motion-toggle";
import { useMotionPaused } from "@/context/motion-context";

const DJ_IMAGES = [
    { src: "/dj_1.png", alt: "DJ-Pult mit Pioneer-Plattenspieler und Mixer in Nahaufnahme" },
    { src: "/dj_2.jpg", alt: "Manual Duckbass mit Kopfhörern am DJ-Pult neben einer Bowlingbahn" },
    { src: "/dj_3.jpg", alt: "Manual Duckbass von hinten im Hoodie mit eigenem Namen und Logo auf dem Rücken" },
    { src: "/dj_4.jpg", alt: "Manual Duckbass am DJ-Pult in pinkem Licht vor einer Wand mit Luftballons" },
];

export function About() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const { paused } = useMotionPaused();

    useEffect(() => {
        if (paused) return;
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % DJ_IMAGES.length);
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval);
    }, [paused]);

    return (
        <section id="about" tabIndex={-1} className="focus:outline-none relative md:min-h-screen py-20 md:py-24 bg-black text-white overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-10 md:gap-12">

                {/* Image Side */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="w-full md:w-1/2 relative aspect-[4/5] md:aspect-square"
                >
                    <div className="absolute inset-0 border border-white/10 translate-x-3 translate-y-3 md:translate-x-4 md:translate-y-4 z-0" />
                    <div className="absolute inset-0 bg-neutral-800 z-10 overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                        {DJ_IMAGES.map(({ src, alt }, index) => (
                            <motion.div
                                key={src}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
                                transition={{ duration: 1 }}
                                className="absolute inset-0"
                                aria-hidden={index !== currentImageIndex}
                            >
                                <Image
                                    src={src}
                                    alt={alt}
                                    fill
                                    sizes="(min-width: 768px) 50vw, 100vw"
                                    className="object-cover"
                                    priority={index === 0}
                                />
                            </motion.div>
                        ))}
                    </div>
                    <MotionToggle className="absolute bottom-4 right-4 z-20" />
                </motion.div>

                {/* Text Side */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full md:w-1/2 space-y-5 md:space-y-8"
                >
                    <h2 className="text-4xl md:text-6xl font-heading font-bold uppercase tracking-tighter" lang="en">
                        Beyond <span className="text-neutral-500">The Mix</span>
                    </h2>

                    <p className="text-lg md:text-xl text-neutral-400 leading-relaxed">
                        Ich bin Manual Duckbass, DJ aus Detmold. Seit 4 Jahren bringe ich mit Tech House, Techno und Dubstep energiegeladene Vibes an die Decks, gespickt mit kreativen Mashups und immer abgestimmt auf die Energie der Tanzfläche. Buchbar für Events, Clubs und Veranstaltungen in Detmold und Umgebung.
                    </p>
                </motion.div>

            </div>
        </section>
    );
}
