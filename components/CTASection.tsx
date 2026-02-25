'use client';

import { motion } from 'framer-motion';
import { Calendar, ArrowRight, Phone } from 'lucide-react';

export function CTASection() {
  return (
    <section className="bg-white py-24 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[3rem] bg-greenDeep px-8 py-20 lg:p-24">

          <div className="relative z-10 max-w-3xl">
            <h2 className="mb-8 font-display text-5xl font-black leading-[1.1] tracking-tighter text-white sm:text-7xl">
              Orzuyingizdagi interyerni <br />
              <span className="text-goldAccent">birga yaratamiz</span>
            </h2>
            <p className="mb-12 text-lg leading-relaxed text-white/60">
              Professional dizaynerlarimiz sizning xohishingizni aks ettiradigan individual loyiha ustida ishlashga tayyor.
              Hoziroq bepul konsultatsiya uchun murojaat qiling.
            </p>

            <div className="flex flex-wrap gap-8">
              <button className="flex h-16 items-center justify-center gap-3 rounded-xl bg-goldAccent px-10 text-sm font-black uppercase tracking-widest text-greenDeep transition-all hover:scale-105">
                <Calendar size={20} />
                Uchrashuv belgilash
              </button>
              <button className="flex h-16 items-center justify-center gap-3 rounded-xl border border-white/20 px-10 text-sm font-black uppercase tracking-widest text-white transition-all hover:bg-white/10">
                Bog'lanish
                <Phone size={20} />
              </button>
            </div>
          </div>

          {/* Subtle decoration */}
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-goldAccent/10 blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-white/5 blur-[100px]" />
        </div>
      </div>
    </section>
  );
}


