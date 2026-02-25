'use client';

import { motion } from 'framer-motion';
import { Leaf, ShieldCheck, PenTool } from 'lucide-react';

const highlights = [
  {
    title: 'Tabiiy materiallar',
    description: 'Yog‘och, mato va aksessuarlar sifat nazoratidan o‘tgan premium materiallardan tanlanadi.',
    icon: Leaf
  },
  {
    title: 'Moslashtirilgan dizayn',
    description: 'Har bir buyurtma interyer uslubingizga mos rang, o‘lcham va kompozitsiya bilan tayyorlanadi.',
    icon: PenTool
  },
  {
    title: 'Kafolat va servis',
    description: 'Yetkazib berishdan keyin ham montaj va servis qo‘llab-quvvatlovi davom etadi.',
    icon: ShieldCheck
  }
];

const stats = [
  { value: '12+', label: 'Yillik tajriba' },
  { value: '4.9', label: 'Mijoz bahosi' },
  { value: '900+', label: 'Tayyor loyiha' }
];

export function WhyChooseUsSection() {
  return (
    <section className="mx-auto mt-20 w-full max-w-7xl px-5 sm:px-8 lg:mt-32 lg:px-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="grid gap-8 rounded-[2.5rem] bg-greenDeep p-8 text-beigeLight shadow-soft md:grid-cols-[1.2fr_0.8fr] md:p-16 lg:gap-16"
      >
        <div>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-[0.65rem] font-bold uppercase tracking-[0.3em] text-goldAccent"
          >
            Nega Sof Mebel
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-4xl leading-[1.2] sm:text-5xl"
          >
            Sifat, uslub va <span className="text-goldAccent">qulaylik</span> bir joyda
          </motion.h2>

          <div className="mt-12 space-y-6">
            {highlights.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                className="group flex gap-5 rounded-[2rem] border border-white/5 bg-white/5 p-6 transition-colors hover:bg-white/10"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-goldAccent/10 text-goldAccent transition-transform group-hover:scale-110">
                  <item.icon size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-goldAccent">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-beigeLight/60">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-end gap-6 lg:pb-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + idx * 0.1 }}
              className="glass-card-dark flex flex-col items-center rounded-[2rem] p-8 text-center"
            >
              <p className="font-display text-5xl font-bold text-goldAccent">{stat.value}</p>
              <p className="mt-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-beigeLight/50">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

