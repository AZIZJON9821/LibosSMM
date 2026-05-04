'use client';

import { Phone, ArrowRight, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export function CTASection() {
  return (
    <section className="bg-pearl py-24 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[3rem] bg-sapphire px-8 py-20 text-white lg:p-24 shadow-2xl shadow-sapphire/20"
        >
          {/* Decorative background element */}
          <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-gold/10 blur-[100px]" />
          
          <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="mb-8 font-serif text-5xl font-black leading-tight tracking-tighter sm:text-6xl">
                Yangi kolleksiyadan <br />
                <span className="text-gold italic">birinchilardan bo&apos;lib</span> xabardor bo&apos;ling
              </h2>
              <p className="text-lg leading-relaxed opacity-80">
                Professional stilistlarimiz sizga mos obrazni tanlashda yordam berishadi. Hoziroq biz bilan bog&apos;laning yoki katalogimizni ko&apos;zdan kechiring.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap gap-4">
                <button className="btn-primary bg-gold text-sapphire hover:bg-white w-full sm:w-auto">
                  Katalogga O&apos;tish
                  <ArrowRight size={18} />
                </button>
                <button className="btn-outline border-white/20 text-white hover:bg-white/10 w-full sm:w-auto">
                  Bog&apos;lanish
                  <Phone size={18} />
                </button>
              </div>
              
              <div className="flex items-center gap-6 pt-6 border-t border-white/10">
                 <div className="flex items-center gap-2">
                    <Mail size={18} className="text-gold" />
                    <span className="text-sm font-bold opacity-70">info@libos-ssm.uz</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <Phone size={18} className="text-gold" />
                    <span className="text-sm font-bold opacity-70">+998 71 200 00 00</span>
                 </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
