'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Camera, Maximize2 } from 'lucide-react';

const galleryImages = [
  { src: '/images/real/showroom-main.jpg', label: 'Markaziy Showroom' },
  { src: '/images/real/showroom-side-1.jpg', label: 'Oshxona Brend-Zonasi' },
  { src: '/images/real/showroom-side-2.jpg', label: 'Dam olish hududi' },
  { src: '/images/real/collection-bedroom.jpg', label: 'Yotoqxona Suite' }
];

export function ShowroomSection() {
  return (
    <section id="aksessuarlar" className="bg-white py-24 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Header */}
        <div className="mb-20">
          <h2 className="mb-6 font-display text-5xl font-black leading-[1.1] tracking-tighter text-greenDeep lg:text-6xl">
            Bizning <span className="text-goldAccent">Showroom</span>
          </h2>
          <p className="max-w-xl text-lg text-greenDeep/60">
            Mebellarimizni jonli ko'rish va ularning sifatiga shaxsan ishonch hosil qilish uchun showroomimizga tashrif buyuring.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {galleryImages.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative h-[400px] overflow-hidden rounded-3xl"
            >
              <Image
                src={item.src}
                alt={item.label}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all group-hover:opacity-100">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white">
                  <Maximize2 size={32} />
                </div>
              </div>

              <div className="absolute bottom-8 left-8">
                <p className="text-sm font-black uppercase tracking-widest text-white">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}


