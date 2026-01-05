"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Users, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function BookingPage() {
    const [submitted, setSubmitted] = useState(false);

    return (
        <main className="min-h-screen bg-noir pt-32 pb-24 relative overflow-hidden">

            {/* Background Graphic */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
                <div
                    className="w-full h-full bg-cover bg-right"
                    style={{ backgroundImage: "url('/images/booking.png')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-noir" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <header className="mb-24">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-sans text-gold text-xs tracking-[0.5em] mb-6 block uppercase"
                    >
                        MASA REZERVASYONU
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-9xl font-display gold-shimmer mb-8"
                    >
                        YERİNİZİ <br /> AYIRTIN
                    </motion.h1>
                    <p className="font-sans text-white/40 italic text-xl max-w-lg">
                        &quot;En güzel sırlar, en doğru masalarda fısıldanır.&quot;
                    </p>
                </header>

                <div className="max-w-4xl">
                    {!submitted ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="glass-noir p-12 deco-border"
                        >
                            <form
                                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-12"
                            >
                                <div className="space-y-8">
                                    <div className="space-y-2">
                                        <label className="font-display text-[10px] tracking-[0.3em] text-gold/50 uppercase flex items-center gap-2">
                                            <Calendar size={12} /> TARİH
                                        </label>
                                        <input type="date" className="w-full bg-noir/50 border border-white/10 p-4 font-sans text-white focus:outline-none focus:border-gold transition-colors" required />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="font-display text-[10px] tracking-[0.3em] text-gold/50 uppercase flex items-center gap-2">
                                            <Clock size={12} /> SAAT
                                        </label>
                                        <select className="w-full bg-noir/50 border border-white/10 p-4 font-sans text-white focus:outline-none focus:border-gold transition-colors appearance-none">
                                            <option>19:00</option>
                                            <option>20:00</option>
                                            <option>21:00</option>
                                            <option>22:00</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="font-display text-[10px] tracking-[0.3em] text-gold/50 uppercase flex items-center gap-2">
                                            <Users size={12} /> KİŞİ SAYISI
                                        </label>
                                        <select className="w-full bg-noir/50 border border-white/10 p-4 font-sans text-white focus:outline-none focus:border-gold transition-colors appearance-none">
                                            <option>2 Kişi</option>
                                            <option>4 Kişi</option>
                                            <option>6 Kişi</option>
                                            <option>Özel Talep</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    <div className="space-y-2">
                                        <label className="font-display text-[10px] tracking-[0.3em] text-gold/50 uppercase">İSİM SOYİSİM</label>
                                        <input type="text" className="w-full bg-noir/50 border border-white/10 p-4 font-sans text-white focus:outline-none focus:border-gold transition-colors" placeholder="Rezervasyon ismi..." required />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="font-display text-[10px] tracking-[0.3em] text-gold/50 uppercase">İLETİŞİM NOTU</label>
                                        <textarea rows={5} className="w-full bg-noir/50 border border-white/10 p-4 font-sans text-white focus:outline-none focus:border-gold transition-colors" placeholder="Özel bir tercihiniz var mı?"></textarea>
                                    </div>
                                </div>

                                <div className="md:col-span-2 pt-8">
                                    <button type="submit" className="w-full py-6 bg-gold text-noir font-display text-xs tracking-[0.5em] font-bold hover:scale-[1.01] active:scale-[0.99] transition-all">
                                        REZERVASYONU TAMAMLA
                                    </button>
                                    <p className="mt-6 text-center text-white/20 font-sans text-[10px] tracking-widest leading-relaxed">
                                        * Rezervasyonunuz onaylandığında size bir e-posta gönderilecektir. <br />
                                        Gecikme durumunda masanız 15 dakika bekletilir.
                                    </p>
                                </div>
                            </form>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-noir p-24 deco-border text-center"
                        >
                            <CheckCircle2 size={64} className="text-gold mx-auto mb-10" />
                            <h2 className="text-4xl font-display mb-6 tracking-widest text-gold uppercase">TEŞEKKÜRLER</h2>
                            <p className="font-sans text-lg text-white/50 leading-relaxed mb-12">
                                Rezervasyon talebiniz alındı. Gizemli bir akşam için her şey hazırlanıyor. <br />
                                Onay bilgisi e-posta adresinize iletilecek.
                            </p>
                            <button
                                onClick={() => window.location.href = '/'}
                                className="px-12 py-4 border border-gold/20 text-gold font-display text-[10px] tracking-[0.4em] hover:bg-gold hover:text-noir transition-all"
                            >
                                ANASAYFAYA DÖN
                            </button>
                        </motion.div>
                    )}
                </div>
            </div>
        </main>
    );
}
