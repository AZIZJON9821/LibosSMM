'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const gallery = [
  '/assets/images/hero.jpg',
  '/assets/images/men-1.jpg',
  '/assets/images/women.jpg',
  '/assets/images/men-2.jpg',
  '/assets/images/men-3.jpg',
  '/assets/images/hero.jpg'
];

export function ShowroomSection() {
  return (
    <section id="featured" className="bg-white py-24 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        
        <div className="text-center mb-16">
          <h2 className="section-title">Bizning <span className="text-gold italic">Lookbook</span></h2>
          <p className="section-subtitle">
            Eng so&apos;nggi urfdagi va trenddagi modellarimiz bilan tanishing.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-8">
          {gallery.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-pearl shadow-lg"
            >
              <Image
                src={src}
                alt={`Gallery ${i}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-sapphire/20 opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
