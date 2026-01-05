"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="py-24 border-t border-gold/10 bg-noir text-center relative overflow-hidden">
            <div className="absolute inset-0 puzzle-bg opacity-5" />
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    <p className="font-display text-[10px] tracking-[0.6em] text-gold/60 uppercase mb-8">
                        BULMACA KAFE & BİSTRO
                    </p>
                    <div className="flex justify-center gap-12 mb-12">
                        <a href="#" className="font-display text-[9px] tracking-[0.3em] text-white/30 hover:text-gold transition-colors">INSTAGRAM</a>
                        <a href="#" className="font-display text-[9px] tracking-[0.3em] text-white/30 hover:text-gold transition-colors">BEHANCE</a>
                        <a href="#" className="font-display text-[9px] tracking-[0.3em] text-white/30 hover:text-gold transition-colors">TWITTER</a>
                    </div>
                    <p className="font-display text-[8px] tracking-[0.4em] text-white/10 uppercase">
                        © 2026 BULMACA — LEZZETİN VE GİZEMİN GEOMETRİSİ.
                    </p>
                </motion.div>
            </div>
            {/* Decoration */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        </footer>
    );
}
