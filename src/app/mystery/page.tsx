"use client";

import { motion } from "framer-motion";
import PuzzleDivider from "@/components/PuzzleDivider";

export default function MysteryPage() {
    return (
        <main className="min-h-screen bg-noir pt-32 pb-24 overflow-hidden">

            <div className="container mx-auto px-6 relative">
                <header className="mb-40 max-w-4xl">
                    <motion.span
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="font-sans text-gold text-xs tracking-[0.5em] mb-8 block"
                    >
                        HİKAYEMİZ
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-8xl font-display gold-shimmer mb-16 leading-[1.1]"
                    >
                        GİZEMİN <br /> MATEMATİĞİ
                    </motion.h1>
                    <p className="font-sans text-2xl md:text-3xl text-white/60 italic leading-relaxed">
                        Bulmaca Kafe, 1920&apos;lerin sofistike Art Deco ruhunu, modern gastronomik keşiflerle harmanlayarak doğdu.
                    </p>
                </header>

                <section className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center mb-40">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="space-y-12"
                    >
                        <h2 className="text-3xl md:text-5xl font-display tracking-widest leading-tight">ZAMANSIZ BİR <br /> <span className="text-gold italic">YOLCULUK</span></h2>
                        <div className="w-16 h-[1px] bg-gold" />
                        <p className="font-sans text-lg text-white/50 leading-relaxed">
                            Her bir mobilya, her bir aydınlatma ve kullanılan her bir malzeme; geçmişin ihtişamıyla bugünün minimalizmini birleştiren bir yapbozun parçasıdır. Bizim için her ayrıntı, çözülmeyi bekleyen bir ipucudur.
                        </p>
                        <div className="grid grid-cols-2 gap-12 font-display">
                            <div>
                                <span className="text-4xl text-gold block mb-2">10+</span>
                                <span className="text-[10px] tracking-[0.3em] text-white/40">YILLIK GİZEM</span>
                            </div>
                            <div>
                                <span className="text-4xl text-gold block mb-2">192</span>
                                <span className="text-[10px] tracking-[0.3em] text-white/40">ÖZEL DETAY</span>
                            </div>
                        </div>
                    </motion.div>

                    <div className="relative aspect-square deco-border flex items-center justify-center group overflow-hidden">
                        <div className="absolute inset-0 bg-charcoal group-hover:scale-105 transition-transform duration-2000" />
                        <div className="relative z-10 w-48 h-48 border border-gold/20 rotate-45 flex items-center justify-center">
                            <div className="w-32 h-32 border border-gold/40 flex items-center justify-center">
                                <span className="text-gold font-display text-4xl -rotate-45">B</span>
                            </div>
                        </div>
                        <div className="absolute bottom-8 left-8 p-8 border-l border-b border-gold/30">
                            <span className="font-sans text-[10px] tracking-[0.4em] text-white/30 uppercase block mb-2">KONSEPT</span>
                            <span className="font-display text-sm tracking-[0.2em] text-gold">ART DECO NOIR</span>
                        </div>
                    </div>
                </section>

                <PuzzleDivider />

                <section className="text-center py-40">
                    <motion.h3
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-4xl md:text-7xl font-display mb-12 opacity-10"
                    >
                        GİZEM SİZİ ÇAĞIRIYOR
                    </motion.h3>
                    <p className="font-sans text-xl text-white/50 italic max-w-2xl mx-auto mb-16">
                        &quot;Bazen en büyük keşifler, en sessiz köşelerde yapılır.&quot;
                    </p>
                    <button className="px-12 py-5 border border-gold/20 font-display text-xs tracking-[0.4em] text-gold hover:bg-gold hover:text-noir transition-all duration-700">
                        KEŞFE BAŞLA
                    </button>
                </section>
            </div>

            {/* Background large deco element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none -z-10" />
        </main>
    );
}
