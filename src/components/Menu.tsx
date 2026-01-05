"use client";

import { motion } from "framer-motion";
import { Coffee, Wine, Croissant, Utensils } from "lucide-react";

const menuItems = [
    {
        category: "ÖNE ÇIKAN REÇETELER",
        items: [
            { name: "NOIR ESPRESSO", desc: "Gizli baharatlar ve altın tozu dokunuşuyla hazırlanmış özel harman.", price: "185₺", icon: <Coffee /> },
            { name: "GİZEMLİ KOKTEYL", desc: "Mevsim meyveleri ve dumanlı is aromasıyla sunulan Art Deco klasiği.", price: "420₺", icon: <Wine /> },
            { name: "ALTIN CROISSANT", desc: "El yapımı çıtır hamur, Antep fıstığı kreması ve yenilebilir altın.", price: "245₺", icon: <Croissant /> },
            { name: "PUZZLE TABAĞI", desc: "Gurme şarküteri ve yerel peynirlerin geometrik uyumu.", price: "680₺", icon: <Utensils /> },
        ]
    }
];

export default function Menu() {
    return (
        <section className="py-32 relative bg-noir/50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, letterSpacing: "0.1em" }}
                        whileInView={{ opacity: 1, letterSpacing: "0.4em" }}
                        transition={{ duration: 1.2 }}
                        className="text-4xl md:text-6xl gold-shimmer mb-6"
                    >
                        USTALIK ESERLERİ
                    </motion.h2>
                    <p className="font-sans text-white/40 text-sm tracking-[0.2em] uppercase">Şefin Gizli Repertuvarı</p>
                </div>

                {menuItems.map((cat, idx) => (
                    <div key={idx} className="max-w-5xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
                            {cat.items.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.8, delay: i * 0.1 }}
                                    viewport={{ once: true }}
                                    className="group relative p-8 deco-border hover:bg-gold/5 transition-colors"
                                >
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="text-gold opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                                            {item.icon}
                                        </div>
                                        <span className="font-display text-xl text-gold">{item.price}</span>
                                    </div>

                                    <h3 className="text-2xl font-display mb-3 tracking-widest group-hover:translate-x-2 transition-transform duration-500">
                                        {item.name}
                                    </h3>
                                    <p className="font-sans text-white/60 leading-relaxed text-sm">
                                        Istanbul&apos;un ortasında zamansız bir Art Deco mabedi.
                                    </p>

                                    {/* Aesthetic Corner Accents */}
                                    <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-gold/30 group-hover:w-8 group-hover:h-8 transition-all" />
                                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-gold/30 group-hover:w-8 group-hover:h-8 transition-all" />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}

                <div className="mt-24 text-center">
                    <button className="px-12 py-4 border border-white/10 font-display text-[10px] tracking-[0.4em] text-white/60 hover:text-white hover:border-gold/50 transition-all duration-700">
                        TÜM MENÜYÜ GÖRÜNTÜLE
                    </button>
                </div>
            </div>
        </section>
    );
}
