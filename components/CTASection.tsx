'use client';

import { motion } from 'framer-motion';

export function CTASection() {
  return (
    <section className="mx-auto mt-20 w-full max-w-7xl px-5 pb-20 sm:px-8 lg:mt-32 lg:px-10 lg:pb-32">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#1a3325] via-[#244834] to-greenDeep p-10 text-beigeLight shadow-2xl shadow-greenDeep/20 sm:p-14 lg:p-20"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-goldAccent/15 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-beigeLight/5 blur-[120px]" />

        <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[0.65rem] font-bold uppercase tracking-[0.4em] text-goldAccent"
            >
              Bepul maslahat
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-6 font-display text-4xl leading-[1.2] sm:text-5xl lg:text-6xl"
            >
              Interyeringiz uchun mos kolleksiyani <span className="text-gradient-gold">birga</span> tanlaymiz
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-8 text-lg leading-relaxed text-beigeLight/70"
            >
              Dizaynerimiz bilan bog‘laning va xonangiz o‘lchamiga mos, estetik va uzoq xizmat qiladigan mebel yechimini oling. Biz bilan har bir loyiha mukammallikka intiladi.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col gap-4 sm:flex-row lg:flex-col"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#"
              className="inline-flex items-center justify-center rounded-2xl bg-goldAccent px-10 py-4 font-bold text-greenDeep shadow-lg shadow-goldAccent/20 transition-all hover:bg-goldAccent-hover"
            >
              Uchrashuv belgilash
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(245, 242, 235, 0.15)' }}
              whileTap={{ scale: 0.95 }}
              href="#"
              className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-10 py-4 font-bold text-beigeLight backdrop-blur-md transition-all"
            >
              Katalogni ko‘rish
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

