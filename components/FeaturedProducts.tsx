'use client';

import Image from 'next/image';

const products = [
  { name: 'Sifatli divan', price: '$250', image: '/images/real/product-sofa.jpg' },
  { name: 'Klassik stul', price: '$100', image: '/images/real/product-chair.jpg' },
  { name: 'Yumshoq kreslo', price: '$170', image: '/images/real/product-armchair.jpg' }
];

export function FeaturedProducts() {
  return (
    <div className="w-full max-w-sm rounded-[2rem] bg-white/5 p-6 border border-white/5">
      <p className="mb-4 text-[10px] font-black uppercase tracking-widest text-goldAccent">Tanlanganlar</p>
      <ul className="space-y-3">
        {products.map((product) => (
          <li
            key={product.name}
            className="flex items-center justify-between gap-4 rounded-xl bg-white/[0.02] p-2 border border-white/5"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                <Image src={product.image} alt={product.name} fill className="object-cover" />
              </div>
              <span className="text-sm font-bold text-white/80">{product.name}</span>
            </div>
            <span className="text-sm font-black text-goldAccent">{product.price}</span>
          </li>
        ))}
      </ul>
      <button className="mt-6 w-full rounded-xl bg-goldAccent py-3 text-[10px] font-black uppercase tracking-widest text-greenDeep transition-all hover:bg-white hover:text-greenDeep">
        Barcha mahsulotlar
      </button>
    </div>
  );
}
