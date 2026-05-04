'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Globe, Zap } from 'lucide-react';

const features = [
  {
    title: 'Fransuz Dizayni',
    desc: 'Yuqori moda standartlari asosida yaratilgan eksklyuziv modellar.',
    icon: Sparkles
  },
  {
    title: 'Premium Sifat',
    desc: 'Sifatga ishonchimiz komil, shuning uchun har bir mahsulotga javob beramiz.',
    icon: ShieldCheck
  },
  {
    title: 'Tezkor Yetkazish',
    desc: '24 soat ichida butun respublika bo&apos;ylab yetkazib berish xizmati.',
    icon: Zap
  },
  {
    title: 'Tabiiy Matolar',
    desc: 'Faqat tabiiy va sertifikatlangan premium materiallardan foydalanamiz.',
    icon: Globe
  }
];

const stats = [
  { value: '10+', label: 'Yillik tajriba' },
  { value: '5000+', label: 'Mamnun mijozlar' },
  { value: '100%', label: 'Sifat kafolati' }
];

export function WhyChooseUsSection() {
  return (
    <section className="bg-greenDeep py-24 lg:py-40 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Header */}
        <div className="mb-20">
          <h2 className="mb-6 font-display text-5xl font-black leading-[1.1] tracking-tighter sm:text-6xl">
            Nega aynan <br />
            <span className="text-goldAccent">LIBOS SSM?</span>
          </h2>
          <p className="max-w-xl text-lg text-white/60">
            Biz har bir mijoz uchun alohida yondashuv va yuqori sifatni kafolatlaymiz.
            Liboslarimiz uzoq yillar davomida sizga xizmat qiladi.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mb-32 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="rounded-3xl bg-white/5 p-8 border border-white/5"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-goldAccent text-greenDeep">
                <item.icon size={24} />
              </div>
              <h4 className="mb-4 text-xl font-black">{item.title}</h4>
              <p className="text-sm leading-relaxed text-white/40">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid gap-12 sm:grid-cols-3 border-t border-white/5 pt-16">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center md:text-left">
              <p className="mb-2 text-5xl font-black text-goldAccent lg:text-6xl">{stat.value}</p>
              <p className="text-xs font-black uppercase tracking-widest text-white/30">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


