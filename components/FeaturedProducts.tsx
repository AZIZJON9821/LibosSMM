'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const products = [
  { name: 'Qora divan', price: '$250', image: '/images/real/product-sofa.jpg' },
  { name: 'Qora stul', price: '$100', image: '/images/real/product-chair.jpg' },
  { name: 'Yumshoq kreslo', price: '$170', image: '/images/real/product-armchair.jpg' }
];

export function FeaturedProducts() {
  return (
    <aside className="glass-card soft-ring w-full max-w-sm rounded-3xl p-6 text-beigeLight lg:max-w-xs">
      <p className="mb-6 text-[0.6rem] font-bold uppercase tracking-[0.25em] text-goldAccent/80">Tanlangan mahsulotlar</p>
      <ul className="space-y-4">
        {products.map((product, idx) => (
          <motion.li
            key={product.name}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 + idx * 0.1 }}
            whileHover={{ x: 5 }}
            className="flex items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/5 p-3 transition-colors hover:bg-white/10"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/10">
                <Image src={product.image} alt={product.name} fill className="object-cover" />
              </div>
              <span className="text-sm font-medium">{product.name}</span>
            </div>
            <span className="text-sm font-bold text-goldAccent">{product.price}</span>
          </motion.li>
        ))}
      </ul>
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="button"
        className="mt-8 w-full rounded-2xl bg-goldAccent py-4 text-xs font-bold uppercase tracking-widest text-greenDeep transition-all hover:bg-goldAccent-hover shadow-lg shadow-goldAccent/10"
      >
        Ko‘proq mahsulot
      </motion.button>
    </aside>
  );
}

