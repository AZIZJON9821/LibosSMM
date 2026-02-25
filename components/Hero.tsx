'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Box, CheckCircle2 } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="bosh-sahifa"
      className="relative min-h-[90vh] w-full overflow-hidden bg-white pt-32 lg:pt-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          {/* Content */}
          <div className="relative z-10 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6 flex items-center gap-3 text-goldAccent">
                <Box size={20} />
                <span className="text-xs font-black uppercase tracking-[0.3em]">Premium Kolleksiya 2024</span>
              </div>

              <h1 className="mb-8 font-display text-6xl font-black leading-[1.1] tracking-tighter text-greenDeep sm:text-7xl lg:text-8xl">
                Sifatli mebel <br />
                <span className="text-goldAccent">shinam</span> uylar uchun
              </h1>

              <p className="mb-10 text-lg leading-relaxed text-greenDeep/60">
                Biz nafaqat mebel sotamiz, balki uyingizda qulaylik va estetika uyg&apos;unligini yaratamiz.
                Har bir detalda hashamat va san&apos;at mujassam.
              </p>

              <div className="mb-10 flex flex-wrap gap-6">
                {['Bepul o\'lchash', '10 kun yetkazish', '2 yillik kafolat'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-bold text-greenDeep/80">
                    <CheckCircle2 size={16} className="text-goldAccent" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <button className="flex h-16 items-center justify-center gap-3 rounded-xl bg-greenDeep px-10 text-sm font-bold uppercase tracking-widest text-white transition-all hover:bg-goldAccent">
                  Katalogni ko&apos;rish
                  <ArrowRight size={18} />
                </button>
                <button className="flex h-16 items-center justify-center rounded-xl border border-greenDeep/10 bg-white px-10 text-sm font-bold uppercase tracking-widest text-greenDeep transition-all hover:bg-greenDeep/5">
                  Biz bilan bog&apos;lanish
                </button>
              </div>
            </motion.div>
          </div>

          {/* Image Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative aspect-square w-full lg:aspect-auto lg:h-[600px]"
          >
            <div className="absolute inset-0 rounded-[3rem] bg-greenDeep/5 overflow-hidden shadow-2xl">
              <Image
                src="/images/real/hero.jpg"
                alt="Premium Furniture"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-greenDeep/20 to-transparent" />
            </div>

            {/* Decorative Element */}
            <div className="absolute -bottom-10 -left-10 hidden h-40 w-40 rounded-3xl bg-goldAccent p-6 lg:block">
              <p className="text-4xl font-black text-white">12+</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/80">Yillik Tajriba</p>
            </div>
            <div className="absolute -top-10 -right-10 hidden h-32 w-32 rounded-full border-[20px] border-greenDeep/5 lg:block" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}

