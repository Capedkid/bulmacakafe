"use client";

import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-noir">
            {/* Background Image & Patterns */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity"
                    style={{ backgroundImage: "url('/images/hero.png')" }}
                />
                <div className="absolute inset-0 puzzle-bg opacity-20" />
                <div className="absolute inset-0 bg-gradient-to-b from-noir via-transparent to-noir" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,160,89,0.1)_0%,transparent_70%)]" />
            </div>

            {/* Decorative Art Deco Lines */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-gold to-transparent" />
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="inline-flex items-center gap-2 mb-8"
                >
                    <div className="w-8 h-[1px] bg-gold/50" />
                    <span className="font-sans text-[10px] md:text-sm tracking-[0.6em] text-gold uppercase flex items-center gap-4">
                        <Sparkles size={12} className="text-gold animate-pulse" />
                        ZAMANSIZ BİR DENEYİM
                        <Sparkles size={12} className="text-gold animate-pulse" />
                    </span>
                    <div className="w-8 h-[1px] bg-gold/50" />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                    className="text-6xl md:text-9xl font-display mb-10 leading-[0.9] tracking-tighter"
                >
                    BULMACA <br />
                    <span className="gold-shimmer italic inline-block mt-4 tracking-normal">KAFE</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1, ease: "easeOut" }}
                    className="font-sans text-lg md:text-2xl text-white/50 max-w-3xl mx-auto italic leading-relaxed mb-16"
                >
                    &quot;Her yudumda bir gizem, her köşede bir hikaye. <br className="hidden md:block" />
                    Modern Art Deco&apos;nun büyüleyici atmosferinde kendinizi kaybedin.&quot;
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-8"
                >
                    <Link
                        href="/menu"
                        className="group relative px-12 py-5 bg-gold text-noir font-display text-xs tracking-[0.3em] font-bold overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(197,160,89,0.3)]"
                    >
                        <span className="relative z-10">BÜYÜYÜ KEŞFET</span>
                        <div className="absolute inset-0 bg-white translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 opacity-20" />
                    </Link>

                    <Link
                        href="/booking"
                        className="deco-border px-12 py-5 font-display text-xs tracking-[0.3em] text-white hover:text-gold transition-all duration-500"
                    >
                        MASA AYIRT
                    </Link>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 2.5 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
            >
                <span className="font-display text-[9px] tracking-[0.4em] text-white/30 uppercase">Aşağı Kaydır</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ChevronDown size={20} className="text-gold/50" />
                </motion.div>
            </motion.div>
        </section>
    );
}
