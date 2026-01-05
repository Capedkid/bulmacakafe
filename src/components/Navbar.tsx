"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Hexagon } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "KEŞFET", href: "/menu" },
    { name: "REÇETELER", href: "/recipes" },
    { name: "GALERİ", href: "/gallery" },
    { name: "GİZEM", href: "/mystery" },
    { name: "İLETİŞİM", href: "/contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-in-out px-6 py-4 md:px-12",
                isScrolled ? "bg-noir/90 backdrop-blur-md py-4 border-b border-gold/20" : "bg-transparent py-8"
            )}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative w-10 h-10 flex items-center justify-center">
                        <Hexagon className="absolute inset-0 text-gold/30 group-hover:rotate-180 transition-transform duration-1000 ease-in-out fill-gold/5" size={40} strokeWidth={1} />
                        <span className="font-display text-xl text-gold font-bold">B</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-display text-lg tracking-[0.3em] gold-shimmer leading-none">BULMACA</span>
                        <span className="font-sans text-[10px] tracking-[0.5em] text-white/40 uppercase leading-none mt-1 ml-0.5">KAFE & BISTRO</span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="relative font-display text-xs tracking-[0.2em] text-white/70 hover:text-gold transition-colors duration-300 group overflow-hidden py-1"
                        >
                            <span className="relative z-10">{link.name}</span>
                            <motion.span
                                className="absolute bottom-0 left-0 w-full h-[1px] bg-gold origin-left"
                                initial={{ scaleX: 0 }}
                                whileHover={{ scaleX: 1 }}
                                transition={{ duration: 0.4, ease: "circOut" }}
                            />
                        </Link>
                    ))}

                    <Link href="/booking" className="deco-border px-6 py-2 font-display text-[10px] tracking-[0.2em] text-gold hover:bg-gold hover:text-noir transition-all duration-500 uppercase">
                        REZERVASYON
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-gold p-2"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="absolute top-full left-0 w-full glass-noir border-b border-gold/20 flex flex-col items-center py-12 md:hidden"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="font-display text-lg tracking-[0.2em] text-white/80 hover:text-gold py-4 transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link href="/booking" className="mt-8 deco-border px-10 py-4 font-display text-xs tracking-[0.2em] text-gold text-center">
                            REZERVASYON
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
