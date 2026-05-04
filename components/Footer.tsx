'use client';

import Link from 'next/link';
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="footer" className="bg-sapphire pt-24 pb-12 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        
        <div className="grid gap-16 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="font-serif text-3xl font-black tracking-tighter">
              LIBOS<span className="text-gold">SSM</span>
            </Link>
            <p className="text-sm leading-relaxed opacity-60">
              O&apos;zbekiston bozorida yuqori sifatli va eksklyuziv liboslar taqdim etuvchi yetakchi brend. Biz bilan har doim uslubda bo&apos;ling.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <Link key={i} href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 transition-all hover:bg-gold hover:text-sapphire">
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-xl font-bold text-gold">Menyu</h4>
            <div className="flex flex-col gap-4 text-sm opacity-60">
              {['Katalog', 'Yangi Kelganlar', 'Brend Haqida', 'Blog'].map(item => (
                <Link key={item} href="#" className="hover:text-gold transition-colors">{item}</Link>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-xl font-bold text-gold">Bo&apos;limlar</h4>
            <div className="flex flex-col gap-4 text-sm opacity-60">
              {['Erkaklar', 'Ayollar', 'Aksessuarlar', 'Maxsus To\'plamlar'].map(item => (
                <Link key={item} href="#" className="hover:text-gold transition-colors">{item}</Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-xl font-bold text-gold">Bog&apos;lanish</h4>
            <div className="flex flex-col gap-5 text-sm opacity-60">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-gold" />
                <span>+998 71 200 00 00</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-gold" />
                <span>info@libos-ssm.uz</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-gold" />
                <span>Toshkent shahri, Chilonzor tumani</span>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-10 text-center lg:flex-row lg:text-left">
          <p className="text-xs font-bold uppercase tracking-widest opacity-40">
            © 2024 LIBOS SSM STUDIO. BARCHA HUQUQLAR HIMOAYALANGAN.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest opacity-40">
            <Link href="#" className="hover:text-gold">Maxfiylik Siyosati</Link>
            <Link href="#" className="hover:text-gold">Foydalanish Shartlari</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
