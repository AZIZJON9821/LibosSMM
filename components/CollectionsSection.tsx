'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const collections = [
  {
    title: 'Erkaklar',
    desc: 'Klassik va zamonaviy obrazlar',
    image: '/assets/images/men-1.jpg',
  },
  {
    title: 'Ayollar',
    desc: 'Nafis va eksklyuziv liboslar',
    image: '/assets/images/women.jpg',
  },
  {
    title: 'Aksessuarlar',
    desc: 'Uslubingizni to\'ldiruvchi detallar',
    image: '/assets/images/men-2.jpg',
  }
];

export function CollectionsSection() {
  return (
    <section id="collections" className="bg-white py-24 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        
        <div className="text-center mb-16">
          <h2 className="section-title">Asosiy <span className="text-gold italic">To&apos;plamlar</span></h2>
          <p className="section-subtitle">
            Har bir bo&apos;lim uchun maxsus saralangan premium mahsulotlarimizni kashf eting.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {collections.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-pearl p-4 card-hover border border-sapphire/5"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-6 flex items-end justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-black text-sapphire">{item.title}</h3>
                  <p className="text-sm text-text-muted mt-1">{item.desc}</p>
                </div>
                <button className="flex h-12 w-12 items-center justify-center rounded-full bg-sapphire text-white transition-all group-hover:bg-gold">
                  <ArrowRight size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
