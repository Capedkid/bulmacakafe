"use client";

import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import PuzzleDivider from "@/components/PuzzleDivider";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen bg-noir">

      <Hero />

      <section className="relative py-32 bg-noir z-10 overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto flex flex-col items-center"
          >
            <span className="font-sans text-gold text-xs tracking-[0.5em] mb-10 opacity-70">KEŞİF MERKEZİ</span>
            <h2 className="text-4xl md:text-6xl text-center leading-tight mb-12 font-display">
              &quot;HER <span className="italic font-light gold-shimmer">GİZEM</span> <br />
              BİR KEŞİFLE BAŞLAR&quot;
            </h2>
            <div className="w-20 h-[1px] bg-gold/30 mb-12" />
            <p className="text-center text-white/50 font-sans text-lg md:text-2xl leading-relaxed italic max-w-3xl">
              Bulmaca Kafe, sadece bir bistro değil; zarafetin, gizemin ve damak tadının geometrik bir birleşimidir. İstanbul&apos;un ortasında zamansız bir Art Deco mabedi. Her köşesinde ayrı bir hikaye, her yudumda ayrı bir sır saklı.
            </p>
            <div className="mt-16 flex gap-12 text-gold/40">
              <div className="flex flex-col items-center gap-2">
                <span className="font-display text-2xl">1924</span>
                <span className="text-[9px] tracking-[0.3em] uppercase">İLHAM YILI</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <span className="font-display text-2xl">42</span>
                <span className="text-[9px] tracking-[0.3em] uppercase">ÖZEL REÇETE</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <span className="font-display text-2xl">∞</span>
                <span className="text-[9px] tracking-[0.3em] uppercase">GİZEMLİ AN</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <PuzzleDivider />
      <Menu />

    </main>
  );
}
