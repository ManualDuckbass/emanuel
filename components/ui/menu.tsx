"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useModal } from "@/lib/use-modal";
import { MENU_ITEMS, SOCIAL_LINKS } from "@/lib/config";

interface MenuProps {
    isOpen: boolean;
    onClose: () => void;
}


export function FullScreenMenu({ isOpen, onClose }: MenuProps) {
    const dialogRef = useRef<HTMLDivElement>(null);
    const targetRef = useRef<string | null>(null);

    const openerRef = useRef<Element | null>(null);

    // Has to run before useModal moves the focus
    useEffect(() => {
        if (isOpen) openerRef.current = document.activeElement;
    }, [isOpen]);

    useModal(dialogRef, isOpen, onClose);

    // After closing, focus goes to the chosen section or back to the menu button.
    // Has to clean up after useModal, which makes the page focusable again.
    useEffect(() => {
        if (!isOpen) return;
        targetRef.current = null;
        return () => {
            const href = targetRef.current;
            const target = href?.startsWith("#") ? document.querySelector(href) : openerRef.current;
            if (target instanceof HTMLElement) target.focus({ preventScroll: true });
        };
    }, [isOpen]);

    // Prevent scrolling when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    ref={dialogRef}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Menü"
                    tabIndex={-1}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-50 focus:outline-none bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center"
                >
                    <button
                        onClick={onClose}
                        aria-label="Menü schließen"
                        className="absolute top-2 right-3 p-1 md:top-8 md:right-8 md:p-0 text-white/70 hover:text-white transition-colors"
                    >
                        <X aria-hidden="true" size={40} />
                    </button>

                    <nav className="flex flex-col items-center space-y-6 md:space-y-8 [@media(max-height:500px)]:!space-y-2" aria-label="Hauptnavigation">
                        {MENU_ITEMS.map((item, index) => (
                            <motion.div
                                key={item.href}
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                            >
                                <Link
                                    lang="en"
                                    href={item.href}
                                    onClick={() => {
                                        targetRef.current = item.href;
                                        onClose();
                                    }}
                                    className="text-5xl md:text-7xl [@media(max-height:500px)]:!text-4xl font-heading font-black text-white hover:text-neutral-500 transition-colors uppercase tracking-tighter"
                                >
                                    {item.label}
                                </Link>
                            </motion.div>
                        ))}
                    </nav>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="absolute bottom-8 md:bottom-12 [@media(max-height:500px)]:!bottom-3 flex space-x-6 text-neutral-400 uppercase tracking-widest text-sm"
                    >
                        <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="py-3 hover:text-white transition-colors">Instagram<span className="sr-only"> (öffnet in neuem Tab)</span></a>
                        <a href={SOCIAL_LINKS.soundcloud} target="_blank" rel="noopener noreferrer" className="py-3 hover:text-white transition-colors">SoundCloud<span className="sr-only"> (öffnet in neuem Tab)</span></a>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
