'use client';

import { Instagram, Facebook, Send, MapPin, Phone, Mail } from 'lucide-react';
import Link from 'next/link';

const links = [
  {
    title: 'Katalog',
    items: [
      { label: 'Yashash xonasi', href: '#mebel' },
      { label: 'Yotoqxona', href: '#mebel' },
      { label: 'Oshxona', href: '#mebel' },
      { label: 'Ofis', href: '#mebel' }
    ]
  },
  {
    title: 'Kompaniya',
    items: [
      { label: 'Biz haqimizda', href: '#biz-haqimizda' },
      { label: 'Showroom', href: '#showroom' },
      { label: 'Yangiliklar', href: '#' },
      { label: 'Kontakt', href: '#footer' }
    ]
  }
];

export function Footer() {
  return (
    <footer id="footer" className="bg-greenDeep pt-24 pb-12 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="grid gap-16 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="mb-8 block">
              <span className="text-3xl font-black tracking-tighter">
                SOF<span className="text-goldAccent">MEBEL</span>
              </span>
            </Link>
            <p className="mb-8 max-w-md text-lg leading-relaxed text-white/60">
              Premium interyerlar uchun professional mebel yechimlari.
              Sifat va ishonch uyg&apos;unligini biz bilan kashf eting.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Send].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 transition-all hover:bg-goldAccent hover:text-greenDeep"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {links.map((group, idx) => (
            <div key={idx}>
              <h4 className="mb-8 text-xs font-black uppercase tracking-widest text-goldAccent">
                {group.title}
              </h4>
              <ul className="space-y-4">
                {group.items.map((item, idy) => (
                  <li key={idy}>
                    <Link
                      href={item.href}
                      className="text-sm font-bold text-white/50 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-20 grid gap-8 border-y border-white/5 py-12 md:grid-cols-3">
          <div className="flex items-center gap-4">
            <MapPin size={24} className="text-goldAccent" />
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Manzil</p>
              <p className="text-sm font-bold">Toshkent sh., Yunusobod tumani</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Phone size={24} className="text-goldAccent" />
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Telefon</p>
              <p className="text-sm font-bold">+998 71 200 00 00</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Mail size={24} className="text-goldAccent" />
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/40">E-mail</p>
              <p className="text-sm font-bold">info@sofmebel.uz</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 md:flex-row">
          <p className="text-[10px] font-black uppercase tracking-widest text-white/20">
            © {new Date().getFullYear()} SOF MEBEL. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-white/20">
            <Link href="#" className="hover:text-white">Maxfiylik siyosati</Link>
            <Link href="#" className="hover:text-white">Foydalanish shartlari</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}


