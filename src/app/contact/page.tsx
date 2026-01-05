"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Instagram, Send } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-noir pt-32 pb-24">

            <div className="container mx-auto px-6">
                <header className="mb-32 text-center md:text-left">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-sans text-gold text-xs tracking-[0.5em] mb-6 block uppercase"
                    >
                        İRTİBAT
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-9xl font-display gold-shimmer mb-12"
                    >
                        İLETİŞİM
                    </motion.h1>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="space-y-16"
                    >
                        <div className="space-y-12">
                            <div className="flex gap-8 group">
                                <div className="w-16 h-16 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-noir transition-all duration-500">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <span className="font-display text-[10px] tracking-[0.4em] text-white/30 block mb-2">KONUM</span>
                                    <p className="font-sans text-lg text-white/70">—</p>
                                </div>
                            </div>

                            <div className="flex gap-8 group">
                                <div className="w-16 h-16 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-noir transition-all duration-500">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <span className="font-display text-[10px] tracking-[0.4em] text-white/30 block mb-2">TELEFON</span>
                                    <p className="font-sans text-lg text-white/70">—</p>
                                </div>
                            </div>

                        </div>

                        <div className="pt-12 border-t border-gold/10">
                            <span className="font-display text-[10px] tracking-[0.4em] text-white/30 block mb-8">TAKİP EDİN</span>
                            <div className="flex gap-6">
                                <a href="#" className="w-12 h-12 border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold transition-all duration-500">
                                    <Instagram size={20} />
                                </a>
                                <a href="#" className="w-12 h-12 border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold transition-all duration-500 text-xs font-display">
                                    BE
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="glass-noir p-12 deco-border relative"
                    >
                        <h2 className="text-3xl font-display mb-12 tracking-widest uppercase">MESAJ BIRAKIN</h2>
                        <form className="space-y-8">
                            <div className="space-y-2">
                                <label className="font-display text-[9px] tracking-[0.3em] text-gold/50 uppercase ml-1">AD SOYAD</label>
                                <input type="text" className="w-full bg-noir/50 border border-white/10 p-4 font-sans text-white focus:outline-none focus:border-gold transition-colors" placeholder="Adınızı giriniz..." />
                            </div>
                            <div className="space-y-2">
                                <label className="font-display text-[9px] tracking-[0.3em] text-gold/50 uppercase ml-1">E-POSTA</label>
                                <input type="email" className="w-full bg-noir/50 border border-white/10 p-4 font-sans text-white focus:outline-none focus:border-gold transition-colors" placeholder="E-posta adresiniz..." />
                            </div>
                            <div className="space-y-2">
                                <label className="font-display text-[9px] tracking-[0.3em] text-gold/50 uppercase ml-1">MESAJINIZ</label>
                                <textarea rows={4} className="w-full bg-noir/50 border border-white/10 p-4 font-sans text-white focus:outline-none focus:border-gold transition-colors" placeholder="Gizemli bir mesaj bırakın..."></textarea>
                            </div>
                            <button className="w-full group mt-4 px-10 py-5 bg-gold text-noir font-display text-[10px] tracking-[0.4em] font-bold flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
                                GÖNDER <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>

            <div className="mt-32 w-full h-[400px] bg-charcoal deco-border relative overflow-hidden grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-2xl tracking-[0.5em] text-gold/20 uppercase italic">INTERAKTİF HARİTA</span>
                </div>
            </div>
        </main>
    );
}
