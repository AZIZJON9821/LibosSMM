import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LIBOS SSM | Premium kiyim-kechak brendi',
  description: 'LIBOS SSM bilan o\'z uslubingizni va shaxsiyligingizni kashf eting. Premium sifatli liboslar va aksessuarlar.',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="%231E3A8A"/><text x="50" y="65" font-family="serif" font-size="50" font-weight="bold" fill="%23D4AF37" text-anchor="middle">L</text></svg>',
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
