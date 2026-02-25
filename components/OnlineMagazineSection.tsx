import Image from 'next/image';

const magazineStacks = [
  {
    title: 'Italian Design Notes',
    description: 'Minimal shakllar, yumshoq ranglar va premium kompozitsiya yondashuvlari.',
    image: '/images/real/magazine-italian.jpg'
  },
  {
    title: 'Turkiya Mebel Trendlari',
    description: 'Ustaxona sifati, klassik elementlar va zamonaviy interyerga mos yechimlar.',
    image: '/images/real/magazine-turkiya.jpg'
  },
  {
    title: 'Material & Texture',
    description: 'Mato, yog‘och va metal uyg‘unligi bo‘yicha amaliy tavsiyalar va case studylar.',
    image: '/images/real/magazine-material.jpg'
  }
];

export function OnlineMagazineSection() {
  return (
    <section id="online-magazine" className="mt-20 py-24 bg-stone-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="mb-4 font-display text-4xl font-black text-greenDeep lg:text-5xl">Blog & Maqolalar</h2>
            <p className="text-lg text-greenDeep/60">Interyer dizayni va mebel tanlash bo&apos;yicha mutaxassis maslahatlari.</p>
          </div>
          <span className="hidden md:block text-[10px] font-black uppercase tracking-widest text-goldAccent">Tez orada</span>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {magazineStacks.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-3xl bg-white p-6 shadow-sm border border-black/5"
            >
              <div className="relative mb-6 h-48 overflow-hidden rounded-2xl">
                <Image src={item.image} alt={item.title} fill className="object-cover transition-transform group-hover:scale-105" />
              </div>
              <h3 className="mb-4 font-display text-2xl font-black text-greenDeep">{item.title}</h3>
              <p className="text-sm leading-relaxed text-greenDeep/60">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
