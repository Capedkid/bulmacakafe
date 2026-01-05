"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

const recipes = [
    {
        title: "NOIR COLD BREW",
        difficulty: "USTA",
        time: "18 SAAT",
        story: "Karanlığın içinde yavaşça damıtılan, her damlası sabırla işlenen bir sanat eseri.",
        tags: ["DUMANLI", "DRY", "ALTIN"]
    },
    {
        title: "GİZEMLİ KOKTEYL",
        difficulty: "SİHİRBAZ",
        time: "10 DAKİKA",
        story: "Art Deco döneminin gizli toplantılarından ilham alan, meyve ve baharatın dansı.",
        tags: ["SİTRUS", "BOTANİK", "BUZ"]
    }
];

export default function RecipesPage() {
    return (
        <main className="min-h-screen bg-noir pt-32 pb-24">

            <div className="container mx-auto px-6">
                <header className="mb-32">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
                        <div className="max-w-2xl">
                            <motion.span
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="font-sans text-gold text-xs tracking-[0.5em] mb-6 block"
                            >
                                MUTFAK SANATI
                            </motion.span>
                            <motion.h1
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-5xl md:text-7xl lg:text-8xl font-display gold-shimmer mb-8 leading-none"
                            >
                                REÇETELER
                            </motion.h1>
                        </div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="font-sans text-white/40 italic text-xl max-w-sm border-l border-gold/20 pl-8"
                        >
                            &quot;Gerçek lezzet, gizli oranların mükemmel uyumunda saklıdır.&quot;
                        </motion.p>
                    </div>
                </header>

                <div className="space-y-32">
                    {recipes.map((recipe, idx) => (
                        <motion.section
                            key={idx}
                            initial={{ opacity: 0, y: 60 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            viewport={{ once: true }}
                            className="flex flex-col lg:flex-row gap-20 items-center overflow-hidden"
                        >
                            <div className="w-full lg:w-1/2 aspect-[4/5] bg-charcoal relative deco-border group overflow-hidden">
                                <div
                                    className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-1000 mix-blend-luminosity"
                                    style={{ backgroundImage: `url('/images/gallery.png')` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-gold/10 to-transparent" />
                                <div className="absolute inset-x-0 bottom-0 p-12 bg-gradient-to-t from-noir to-transparent">
                                    <div className="flex gap-4">
                                        {recipe.tags.map(tag => (
                                            <span key={tag} className="text-[10px] tracking-[0.2em] border border-white/20 px-3 py-1 text-white/60">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="w-full lg:w-1/2">
                                <div className="flex items-center gap-4 mb-8">
                                    <Sparkles size={16} className="text-gold" />
                                    <span className="font-display text-sm tracking-[0.3em] text-gold">{recipe.difficulty} SEVİYE</span>
                                </div>
                                <h2 className="text-4xl md:text-6xl font-display mb-8 tracking-tighter">{recipe.title}</h2>
                                <p className="font-sans text-xl text-white/60 leading-relaxed italic mb-12">
                                    {recipe.story}
                                </p>

                                <div className="grid grid-cols-2 gap-12 mb-12 py-12 border-y border-gold/10">
                                    <div className="flex flex-col gap-2">
                                        <span className="text-[10px] tracking-[0.3em] text-gold/50"> HAZIRLANIŞ</span>
                                        <span className="font-display text-2xl">{recipe.time}</span>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <span className="text-[10px] tracking-[0.3em] text-gold/50">KOMPLEKSİTE</span>
                                        <div className="flex gap-2">
                                            <div className="w-3 h-3 bg-gold rotate-45" />
                                            <div className="w-3 h-3 bg-gold rotate-45" />
                                            <div className="w-3 h-3 bg-gold/20 rotate-45" />
                                        </div>
                                    </div>
                                </div>

                                <button className="flex items-center gap-6 group">
                                    <span className="font-display text-xs tracking-[0.4em] group-hover:text-gold transition-colors">YAPILIŞI İNCELE</span>
                                    <div className="w-12 h-[1px] bg-white/20 group-hover:w-20 group-hover:bg-gold transition-all duration-500" />
                                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                                </button>
                            </div>
                        </motion.section>
                    ))}
                </div>
            </div>
        </main>
    );
}
