'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

const highlights = [
  { icon: Award, title: 'Eksklyuziv Dizayn', text: 'Har bir loyiha uchun individual va takrorlanmas yechimlar.' },
  { icon: ShieldCheck, title: 'Sifat Kafolati', text: 'Yevropa standartlari asosida yaratilgan chidamli mebellar.' },
];

export function AboutSection() {
  return (
    <section id="biz-haqimizda" className="bg-white py-24 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">

          {/* Image Column */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:rounded-[4rem]">
              <Image
                src="/images/real/about.jpg"
                alt="Sof Mebel Craftsmanship"
                fill
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-10 -right-6 hidden w-64 rounded-3xl bg-greenDeep p-8 text-white shadow-2xl lg:block">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-goldAccent text-greenDeep">
                <Sparkles size={24} />
              </div>
              <p className="text-3xl font-black text-goldAccent">12 yillik</p>
              <p className="text-xs font-bold uppercase tracking-widest text-white/60">Sifatli tajriba</p>
            </div>
          </div>

          {/* Content Column */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="mb-8 font-display text-5xl font-black leading-[1.1] tracking-tighter text-greenDeep sm:text-6xl">
                Har bir chiziqda <br />
                <span className="text-goldAccent italic">ideal uyg&apos;unlik</span>
              </h2>

              <p className="mb-10 text-lg leading-relaxed text-greenDeep/60">
                Sof Mebel — bu shunchaki mebel do&apos;koni emas. Biz uyingizda qulaylik va
                estetikani yaratishda sizga ko&apos;maklashadigan professional jamoamiz.
                O&apos;n yillik tajribamiz va sifatga bo&apos;lgan sadoqatimiz bilan biz siz kutgan natijani ta&apos;minlaymiz.
              </p>

              <div className="grid gap-8 sm:grid-cols-2">
                {highlights.map((item, idx) => (
                  <div key={idx} className="flex flex-col gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-greenDeep/5 text-goldAccent">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="mb-2 text-base font-black text-greenDeep">{item.title}</h4>
                      <p className="text-sm leading-relaxed text-greenDeep/50">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <button className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-greenDeep transition-all hover:text-goldAccent">
                  Biz haqimizda ko&apos;proq
                  <ArrowRight size={20} className="text-goldAccent" />
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}


