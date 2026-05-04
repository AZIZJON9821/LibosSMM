'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Star, ShieldCheck, Truck } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] w-full bg-pearl pt-24 lg:pt-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          
          {/* Content */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6 flex items-center gap-2 text-gold">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <span className="ml-2 text-xs font-bold uppercase tracking-widest text-text/50">Premium Sifat</span>
              </div>

              <h1 className="mb-8 font-serif text-6xl font-black leading-[1.1] text-sapphire lg:text-8xl">
                O&apos;z uslubingizga <br />
                <span className="text-gold italic">yangi nafas</span> bering
              </h1>

              <p className="mb-10 max-w-lg text-lg leading-relaxed text-text-muted">
                LIBOS SSM bilan yuqori moda va sifat uyg&apos;unligini kashf eting. Bizning har bir libosimiz sizning shaxsiyligingizni ta&apos;kidlash uchun yaratilgan.
              </p>

              <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {[
                  { icon: ShieldCheck, text: '100% Tabiiy Matolar' },
                  { icon: Truck, text: 'Bepul Yetkazib Berish' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sapphire/5 text-gold">
                       <item.icon size={20} />
                    </div>
                    <span className="text-sm font-bold text-sapphire">{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <button className="btn-primary">
                  Kolleksiyani Ko&apos;rish
                  <ArrowRight size={18} />
                </button>
                <button className="btn-outline">
                  Biz bilan bog&apos;lanish
                </button>
              </div>
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/assets/images/hero.jpg"
                alt="Premium Fashion"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sapphire/40 to-transparent" />
            </div>

            {/* Stats Card */}
            <div className="absolute -bottom-10 -left-10 hidden rounded-2xl bg-white p-8 shadow-2xl lg:block">
              <p className="text-4xl font-black text-sapphire">5000+</p>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gold">Mamnun Mijozlar</p>
            </div>

            <div className="absolute -right-6 -top-6 hidden h-32 w-32 items-center justify-center rounded-full bg-gold/10 p-4 lg:flex">
                <div className="h-full w-full rounded-full border-2 border-dashed border-gold flex items-center justify-center animate-spin-slow">
                   <span className="font-serif text-sm font-bold text-gold">LIBOS SSM</span>
                </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
