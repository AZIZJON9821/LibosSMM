'use client';

import { motion } from 'framer-motion';

const links = [
  { label: 'Bosh sahifa', href: '/#bosh-sahifa' },
  { label: 'Mebel', href: '/#mebel' },
  { label: 'Aksessuarlar', href: '/#aksessuarlar' },
  { label: 'Online Magazine', href: '/online-magazine' },
  { label: 'Biz haqimizda', href: '/#biz-haqimizda' }
];

export function Footer() {
  return (
    <footer className="border-t border-greenDeep/5 bg-[#ece7dc] py-12">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 sm:px-8 lg:flex-row lg:items-start lg:justify-between lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-2xl font-bold tracking-tight text-greenDeep">
            <span className="font-display text-goldAccent">Sof</span> Mebel
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-greenDeep/60">
            Premium interyer uchun zamonaviy mebel yechimlari. Biz bilan orzungizdagi uyni yarating.
          </p>
        </motion.div>

        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-x-8 gap-y-4"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-greenDeep/80 transition-colors hover:text-goldAccent"
            >
              {link.label}
            </a>
          ))}
        </motion.nav>
      </div>

      <div className="mx-auto mt-12 w-full max-w-7xl border-t border-greenDeep/5 px-5 pt-8 sm:px-8 lg:px-10">
        <p className="text-center text-[0.65rem] font-bold uppercase tracking-[0.2em] text-greenDeep/40">
          © {new Date().getFullYear()} Sof Mebel. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </footer>
  );
}

