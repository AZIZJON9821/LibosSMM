'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sofa, Bed, Utensils, Laptop } from 'lucide-react';

const collections = [
  {
    title: 'Yashash xonasi',
    image: '/images/real/collection-living.jpg',
    icon: Sofa,
    count: '120+',
  },
  {
    title: 'Yotoqxona',
    image: '/images/real/collection-bedroom.jpg',
    icon: Bed,
    count: '85+',
  },
  {
    title: 'Oshxona',
    image: '/images/real/collection-dining.jpg',
    icon: Utensils,
    count: '60+',
  },
  {
    title: 'Ish xonasi',
    image: '/images/real/hero.jpg',
    icon: Laptop,
    count: '40+',
  }
];

export function CollectionsSection() {
  return (
    <section id="mebel" className="bg-white py-24 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Header */}
        <div className="mb-20">
          <h2 className="mb-6 font-display text-5xl font-black leading-[1.1] tracking-tighter text-greenDeep lg:text-6xl">
            Sifatli to&apos;plamlar <br />
            <span className="text-goldAccent italic">har bir xona uchun</span>
          </h2>
          <p className="max-w-xl text-lg text-greenDeep/60">
            Uyingizning har bir burchagi uchun maxsus tanlangan va yuqori sifat bilan tayyorlangan mebellar kolleksiyasi.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {collections.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative h-[500px] overflow-hidden rounded-3xl"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-greenDeep/90 via-greenDeep/20 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-goldAccent text-greenDeep">
                  <item.icon size={20} />
                </div>
                <h3 className="mb-2 text-2xl font-black text-white">{item.title}</h3>
                <p className="text-sm font-bold text-white/60">{item.count} mahsulotlar</p>

                <div className="mt-6 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-goldAccent opacity-0 transition-all group-hover:opacity-100">
                  Korsatish <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <button className="flex h-16 items-center justify-center gap-3 rounded-xl border border-greenDeep/10 bg-white px-10 text-sm font-bold uppercase tracking-widest text-greenDeep transition-all hover:bg-greenDeep hover:text-white">
            Barcha to&apos;plamlarni ko&apos;rish
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}


