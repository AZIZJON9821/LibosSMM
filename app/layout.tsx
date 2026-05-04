import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LIBOS SSM | Premium kiyim-kechak brendi',
  description: 'LIBOS SSM bilan o\'z uslubingizni va shaxsiyligingizni kashf eting. Premium sifatli liboslar va aksessuarlar.',
  icons: {
    icon: '/images/outfit-icon-design-vector.jpg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className="scroll-smooth">
      <body className="font-sans antialiased text-sapphire">
        {children}
      </body>
    </html>
  );
}
