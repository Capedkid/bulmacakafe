"use client";

import { motion } from "framer-motion";

const galleryImages = [
    { size: "large", title: "GİRİŞ PORTALİ" },
    { size: "small", title: "ALTIN DETAYLAR" },
    { size: "medium", title: "NOIR ATMOSFER" },
    { size: "small", title: "GEOMETRİK IŞIKLAR" },
    { size: "medium", title: "BAR SANATI" },
    { size: "large", title: "GİZLİ KÖŞE" },
];

export default function GalleryPage() {
    return (
        <main className="min-h-screen bg-noir pt-32 pb-24">

            <div className="container mx-auto px-6">
                <header className="text-center mb-32">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-sans text-gold text-xs tracking-[0.5em] mb-6 block"
                    >
                        VİZÜEL ARŞİV
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-6xl md:text-9xl font-display gold-shimmer mb-12"
                    >
                        GALERİ
                    </motion.h1>
                    <p className="font-sans text-white/40 italic text-xl max-w-xl mx-auto">
                        Bulmaca&apos;nın her karesinde saklı olan zarafeti ve gizemi keşfedin. Işık ve gölgenin sanatsal uyumu.
                    </p>
                </header>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {galleryImages.map((img, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="relative group deco-border overflow-hidden cursor-none"
                        >
                            <div className={cn(
                                "w-full bg-charcoal h-full min-h-[300px] relative",
                                img.size === "large" ? "aspect-[3/4]" : "aspect-square"
                            )}>
                                <div
                                    className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700 mix-blend-luminosity"
                                    style={{ backgroundImage: "url('/images/gallery.png')" }}
                                />
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.1),transparent)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                            </div>

                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 bg-black/40 backdrop-blur-sm">
                                <span className="font-display text-lg tracking-[0.3em] text-gold">{img.title}</span>
                            </div>

                            <div className="absolute top-4 right-4 text-gold/20 text-[10px] font-display">
                                INV-2026-{idx + 100}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}

// Inline helper because layout differs from utils.ts for this specific page
function cn(...classes: string[]) {
    return classes.filter(Boolean).join(" ");
}
