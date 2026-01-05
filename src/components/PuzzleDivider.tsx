"use client";

import { motion } from "framer-motion";

export default function PuzzleDivider() {
    return (
        <div className="py-24 relative overflow-hidden flex justify-center items-center">
            <div className="flex items-center gap-8 md:gap-16">
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    className="w-24 md:w-64 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent"
                />

                <div className="relative w-12 h-12 flex items-center justify-center rotate-45 border border-gold/40">
                    <div className="w-8 h-8 border border-gold/60" />
                    <div className="absolute w-2 h-2 bg-gold rotate-45" />
                </div>

                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    className="w-24 md:w-64 h-[1px] bg-gradient-to-l from-transparent via-gold to-transparent"
                />
            </div>
        </div>
    );
}
