"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PuzzleDivider from "@/components/PuzzleDivider";
import { Coffee, Moon, Sun, Zap } from "lucide-react";

const menuCategories = [
    {
        title: "SABAHLARIN GİZEMİ",
        icon: <Sun className="w-6 h-6" />,
        items: [
            { name: "NOIR CROISSANT", desc: "Aktif karbonlu çıtır hamur, vanilya çekirdekli krema.", price: "210₺" },
            { name: "PUZZLE BOWL", desc: "Egzotik meyveler, granola ve altın bal dokunuşu.", price: "285₺" },
            { name: "ART DECO TABAĞI", desc: "Seçkin peynirler, trüflü yumurta ve füme etler.", price: "450₺" },
        ]
    },
    {
        title: "KAFEİN RİTÜELİ",
        icon: <Coffee className="w-6 h-6" />,
        items: [
            { name: "ALTIN ESPRESSO", desc: "24 ayar yenilebilir altın parçacıklı yoğun shot.", price: "195₺" },
            { name: "MİSTİK LATTE", desc: "Lavanta ve kakule aromalı ipeksi süt köpüğü.", price: "225₺" },
            { name: "NOIR COLD BREW", desc: "18 saat damıtılmış, dumanlı viski notalı kahve.", price: "240₺" },
        ]
    },
    {
        title: "GECE YARISI SIRLARI",
        icon: <Moon className="w-6 h-6" />,
        items: [
            { name: "GEOMETRİK KOKTEYL", desc: "Cin, taze kekik ve kristal buz küpüyle sunum.", price: "480₺" },
            { name: "NOIR MARTINI", desc: "Siyah votka, espresso ve altın tozu uyumu.", price: "520₺" },
            { name: "MAZERET", desc: "Burbon viski, bitter çikolata ve meşe dumanı.", price: "550₺" },
        ]
    }
];

export default function MenuPage() {
    return (
        <main className="min-h-screen bg-noir pt-32 pb-24">

            <div className="container mx-auto px-6">
                <header className="text-center mb-32 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 flex items-center justify-center -z-10 opacity-5"
                    >
                        <span className="text-[20vw] font-display select-none opacity-20">MENU</span>
                        <div
                            className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay scale-110"
                            style={{ backgroundImage: "url('/images/coffee.png')" }}
                        />
                    </motion.div>

                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-sans text-gold text-xs tracking-[0.5em] mb-6 block"
                    >
                        GURME REÇETELER
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-5xl md:text-8xl font-display gold-shimmer mb-12"
                    >
                        KEŞFET
                    </motion.h1>
                    <div className="w-24 h-[1px] bg-gold/30 mx-auto" />
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {menuCategories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: idx * 0.2 }}
                            viewport={{ once: true }}
                            className="flex flex-col"
                        >
                            <div className="flex items-center gap-4 mb-12 border-b border-gold/20 pb-6">
                                <div className="text-gold">{cat.icon}</div>
                                <h2 className="text-2xl font-display tracking-widest">{cat.title}</h2>
                            </div>

                            <div className="space-y-12">
                                {cat.items.map((item, i) => (
                                    <div key={i} className="group cursor-default">
                                        <div className="flex justify-between items-end mb-2">
                                            <h3 className="text-lg font-display tracking-wider text-white group-hover:text-gold transition-colors">
                                                {item.name}
                                            </h3>
                                            <div className="flex-grow border-b border-dotted border-gold/20 mx-4 mb-1" />
                                            <span className="font-display text-gold">{item.price}</span>
                                        </div>
                                        <p className="font-sans text-sm text-white/40 leading-relaxed italic">
                                            {item.desc}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <PuzzleDivider />

            <section className="container mx-auto px-6 py-24 text-center">
                <div className="max-w-2xl mx-auto glass-noir p-12 deco-border">
                    <Zap size={32} className="text-gold mx-auto mb-8 animate-pulse" />
                    <h3 className="text-2xl font-display mb-6 tracking-widest">ÖZEL TALEPLER</h3>
                    <p className="font-sans text-white/50 italic mb-8">
                        Alerjileriniz veya özel diyet tercihleriniz için lütfen gizemli garsonlarımıza danışın. Sizin için kişiselleştirilmiş bir deneyim tasarlayabiliriz.
                    </p>
                    <Link href="/contact" className="px-10 py-4 bg-gold text-noir font-display text-[10px] tracking-[0.3em] font-bold hover:scale-105 transition-transform duration-500 inline-block">
                        İLETİŞİME GEÇ
                    </Link>
                </div>
            </section>

            {/* Footer is now global */}
        </main>
    );
}
