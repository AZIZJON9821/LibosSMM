'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const images = [
  {
    src: '/images/real/showroom-main.jpg',
    alt: 'Premium showroom zonasi',
    label: 'Main Hall'
  },
  {
    src: '/images/real/showroom-side-1.jpg',
    alt: 'Zamonaviy ovqatlanish zonasi',
    label: 'Dining Area'
  },
  {
    src: '/images/real/showroom-side-2.jpg',
    alt: 'Minimalist mehmonxona interyeri',
    label: 'Living Suite'
  }
];

export function ShowroomSection() {
  return (
    <section id="aksessuarlar" className="mx-auto mt-20 w-full max-w-7xl px-5 sm:px-8 lg:mt-32 lg:px-10">
      <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-goldAccent"
          >
            Showroom
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-4xl leading-[1.2] text-greenDeep sm:text-5xl"
          >
            Jonli interyer <span className="italic text-goldAccent">ilhomlari</span>
          </motion.h2>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-full border border-greenDeep/10 bg-white px-8 py-3 text-sm font-bold text-greenDeep shadow-sm transition-all hover:shadow-md"
        >
          Virtual Tur
        </motion.button>
      </div>

      <div className="grid gap-6 md:grid-cols-12 md:grid-rows-2 h-[600px] md:h-[700px]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="group relative h-full overflow-hidden rounded-[2.5rem] md:col-span-8 md:row-span-2"
        >
          <Image
            src={images[0].src}
            alt={images[0].alt}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-greenDeep/60 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
          <div className="absolute bottom-8 left-8">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-goldAccent">Eksklyuziv</p>
            <h3 className="mt-2 text-2xl font-bold text-white">{images[0].label}</h3>
          </div>
        </motion.div>

        {images.slice(1).map((image, idx) => (
          <motion.div
            key={image.label}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + idx * 0.2, duration: 0.8 }}
            className="group relative h-full overflow-hidden rounded-[2rem] md:col-span-4"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-greenDeep/60 via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-6 left-6">
              <h3 className="text-xl font-bold text-white">{image.label}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

