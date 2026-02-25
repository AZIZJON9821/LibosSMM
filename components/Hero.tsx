'use client';

import Image from 'next/image';
import { motion, Variants } from 'framer-motion';
import { FeaturedProducts } from '@/components/FeaturedProducts';

const stats = [
  { value: '500+', label: 'Mahsulot', delay: 0.6 },
  { value: '24/7', label: 'Qo‘llab-quvvatlash', delay: 0.7 },
  { value: '10 kun', label: 'O‘rtacha yetkazish', delay: 0.8 }
];

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="bosh-sahifa" className="relative isolate overflow-hidden rounded-3xl bg-greenDeep text-beigeLight shadow-soft">
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <Image
          src="/images/real/hero.jpg"
          alt="Zamonaviy yashash xonasi"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#13291d]/95 via-[#1f3d2b]/80 to-transparent" />
      </motion.div>

      <div className="relative z-10 mx-auto grid min-h-[720px] w-full max-w-7xl gap-12 px-5 pb-10 pt-36 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.p
            variants={itemVariants}
            className="mb-6 inline-flex rounded-full border border-goldAccent/30 bg-goldAccent/10 px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.25em] text-goldAccent"
          >
            Premium mebel showroom
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl leading-[1.1] sm:text-6xl lg:text-7xl"
          >
            Uyingizni <span className="text-gradient-gold">qulay</span> va nafis qiling
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-base leading-relaxed text-beigeLight/80 sm:text-lg"
          >
            Sof Mebel bilan zamonaviy va sifatli mebellar orqali uyingizga yangi hayot bag‘ishlang. Har bir detalda nafislik va qulaylik uyg‘unligi.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex w-full flex-col gap-4 sm:max-w-lg sm:flex-row"
          >
            <div className="relative flex-grow">
              <input
                id="search"
                type="text"
                placeholder="Mahsulot qidirish..."
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-6 py-4 text-beigeLight placeholder:text-beigeLight/50 outline-none backdrop-blur-md transition-all duration-300 focus:border-goldAccent/50 focus:bg-white/15"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              className="rounded-2xl bg-goldAccent px-10 py-4 font-bold text-greenDeep shadow-lg shadow-goldAccent/20 transition-all duration-300 hover:bg-goldAccent-hover"
            >
              Batafsil
            </motion.button>
          </motion.div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: stat.delay, duration: 0.8 }}
                className="glass-card-dark rounded-2xl p-4 text-center"
              >
                <p className="font-display text-2xl font-bold text-goldAccent sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-[0.65rem] font-medium uppercase tracking-wider text-beigeLight/60">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="hidden justify-self-end lg:block"
        >
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-goldAccent/10 blur-2xl" />
            <FeaturedProducts />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

