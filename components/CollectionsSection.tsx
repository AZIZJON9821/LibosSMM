'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const collections = [
  {
    title: 'Yashash xonasi',
    description: 'Keng divanlar, zamonaviy stol va qulay kreslolar to‘plami.',
    image: '/images/real/collection-living.jpg'
  },
  {
    title: 'Yotoqxona',
    description: 'Dam olish uchun minimalist va nafis yotoqxona mebellari.',
    image: '/images/real/collection-bedroom.jpg'
  },
  {
    title: 'Oshxona va ovqatlanish',
    description: 'Issiq muhit yaratadigan stol-stul kombinatsiyalari.',
    image: '/images/real/collection-dining.jpg'
  }
];

export function CollectionsSection() {
  return (
    <section id="mebel" className="mx-auto mt-20 w-full max-w-7xl px-5 sm:px-8 lg:mt-32 lg:px-10">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative overflow-hidden rounded-[2.5rem] border border-greenDeep/5 bg-[#f0ece3]/75 p-6 shadow-soft sm:p-10 lg:p-16"
      >
        <Image
          src="/images/real/showroom-main.jpg"
          alt=""
          fill
          aria-hidden
          className="object-cover opacity-[0.03] grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#f6f2e8]/95 via-[#f3efe5]/85 to-[#ece7dc]/90" />

        <div className="relative z-10">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-goldAccent"
              >
                Kolleksiyalar
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="mt-4 font-display text-4xl leading-[1.2] text-greenDeep sm:text-5xl"
              >
                Har xona uchun <span className="text-goldAccent">maxsus</span> yechim
              </motion.h2>
            </div>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#"
              className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm font-bold text-greenDeep shadow-md transition-all hover:shadow-lg md:mt-0"
            >
              Barcha kolleksiyalar
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection, index) => (
              <motion.article
                key={collection.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-white/80 p-5 shadow-soft transition-all duration-500 hover:shadow-xl hover:shadow-greenDeep/5"
              >
                <div className="relative h-72 overflow-hidden rounded-2xl">
                  <Image
                    src={collection.image}
                    alt={collection.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/5 transition-opacity group-hover:opacity-0" />
                  <div className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-1.5 text-[0.65rem] font-bold text-greenDeep backdrop-blur-sm">
                    0{index + 1}
                  </div>
                </div>

                <div className="mt-6 flex flex-grow flex-col">
                  <h3 className="font-display text-2xl text-greenDeep group-hover:text-goldAccent transition-colors">
                    {collection.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-greenDeep/60">
                    {collection.description}
                  </p>
                  <div className="mt-auto pt-6">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-goldAccent">
                      Ko‘rish <span className="h-px w-8 bg-goldAccent transition-all group-hover:w-12" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

