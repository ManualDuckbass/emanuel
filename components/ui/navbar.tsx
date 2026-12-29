"use client";

import { Menu as MenuIcon } from "lucide-react";
import { FullScreenMenu } from "@/components/ui/menu";
import Link from "next/link";
import { useState } from "react";

export function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            <header
                className="fixed top-0 inset-x-0 h-16 md:h-24 z-40 flex items-center justify-between px-5 md:px-12 text-white bg-black md:bg-transparent"
            >
                {/* Logo */}
                <Link href="/" className="relative w-12 h-12 md:w-16 md:h-16 z-50 pointer-events-auto">
                    <img
                        src="/logo_md.png"
                        alt="Manual Duckbass, zur Startseite"
                        className="w-full h-full object-contain"
                    />
                </Link>
                {/* Hamburger Trigger */}
                <button
                    onClick={() => setMenuOpen(true)}
                    aria-label="Menü öffnen"
                    aria-haspopup="dialog"
                    aria-expanded={menuOpen}
                    className="pointer-events-auto flex items-center justify-end gap-2 min-w-11 min-h-11 group"
                >
                    <span className="hidden md:block uppercase text-xs tracking-[0.3em] font-heading font-black group-hover:text-neutral-300 transition-colors">Menü</span>
                    <MenuIcon aria-hidden="true" className="w-8 h-8 group-hover:text-neutral-300 transition-colors" />
                </button>
            </header>

            <FullScreenMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
        </>
    );
}
