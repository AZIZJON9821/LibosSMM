'use client';

import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { CollectionsSection } from '@/components/CollectionsSection';
import { AboutSection } from '@/components/AboutSection';
import { ShowroomSection } from '@/components/ShowroomSection';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-pearl">
      <Navbar />
      
      <Hero />

      <CollectionsSection />
      
      <AboutSection />
      
      <ShowroomSection />

      <CTASection />

      <Footer />
    </main>
  );
}
