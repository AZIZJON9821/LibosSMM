'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const perks = [
  'Yuqori sifatli tabiiy matolar',
  'Professional bichim va dizayn',
  'Individual yondashuv',
  'Eksklyuziv kolleksiyalar'
];

export function AboutSection() {
  return (
    <section id="about" className="bg-pearl py-24 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square overflow-hidden rounded-[3rem] shadow-2xl">
              <Image
                src="/assets/images/women.jpg"
                alt="Brand Story"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -right-6 -bottom-6 h-48 w-48 rounded-full border-[12px] border-white bg-gold flex items-center justify-center text-center p-6 text-sapphire shadow-xl">
               <p className="font-serif text-sm font-black uppercase tracking-widest">Sifat Kafolati</p>
            </div>
          </motion.div>

          <div className="max-w-2xl">
            <h2 className="mb-8 font-serif text-5xl font-black text-sapphire lg:text-7xl">
              Bizning Falsafamiz — <br />
              <span className="text-gold italic">Mukammallik</span>
            </h2>

            <p className="mb-8 text-lg leading-relaxed text-text-muted">
              LIBOS SSM brendi ostida biz nafaqat kiyim, balki o&apos;ziga xos tuyg&apos;ularni taqdim etamiz. 10 yildan ortiq tajribamiz va sifatga bo&apos;lgan sadoqatimiz bilan biz O&apos;zbekiston bozorida munosib o&apos;rin egallab kelmoqdamiz.
            </p>

            <div className="grid gap-4 sm:grid-cols-2 mb-12">
              {perks.map((perk, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-gold" />
                  <span className="text-sm font-bold text-sapphire">{perk}</span>
                </div>
              ))}
            </div>

            <button className="btn-primary w-full sm:w-auto">
              Batafsil ma&apos;lumot
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
