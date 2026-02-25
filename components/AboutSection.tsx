'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export function AboutSection() {
  return (
    <section id="biz-haqimizda" className="mx-auto mt-20 w-full max-w-7xl px-5 sm:px-8 lg:mt-32 lg:px-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="grid gap-12 rounded-[2.5rem] bg-[#e9e4d8] p-8 shadow-soft md:grid-cols-2 md:items-center md:p-16"
      >
        <div className="order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-goldAccent"
          >
            Biz haqimizda
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-4 font-display text-4xl leading-[1.2] text-greenDeep sm:text-5xl"
          >
            Har bir uy uchun <span className="italic">nafis</span> yechim
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-6 text-lg leading-relaxed text-greenDeep/80"
          >
            Biz mijozlarimizga sifatli, zamonaviy va uzoq xizmat qiladigan mebellarni taklif qilamiz. Bizning har bir mahsulotimiz uyingizning o‘ziga xosligini ta’kidlab turadi.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-4 text-xs font-bold uppercase tracking-wider"
          >
            <span className="rounded-full bg-greenDeep px-6 py-3 text-beigeLight shadow-lg shadow-greenDeep/10">Yuqori sifat</span>
            <span className="rounded-full bg-white px-6 py-3 text-greenDeep shadow-md shadow-gray-200/50">Individual dizayn</span>
            <span className="rounded-full bg-white px-6 py-3 text-greenDeep shadow-md shadow-gray-200/50">Tez yetkazib berish</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 relative aspect-[4/3] overflow-hidden rounded-3xl md:order-2"
        >
          <Image
            src="/images/real/about.jpg"
            alt="Sifatli mebel kolleksiyasi"
            fill
            className="object-cover transition-transform duration-1000 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1f3d2b]/40 via-transparent to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}

