import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { AboutSection } from '@/components/AboutSection';
import { CollectionsSection } from '@/components/CollectionsSection';
import { WhyChooseUsSection } from '@/components/WhyChooseUsSection';
import { ShowroomSection } from '@/components/ShowroomSection';
import { CTASection } from '@/components/CTASection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <main className="relative">
        <div className="relative mx-auto w-full max-w-[1600px] px-4 pt-4 sm:px-6 sm:pt-6">
          <Navbar />
          <Hero />
        </div>
        <div className="space-y-4 lg:space-y-8">
          <AboutSection />
          <CollectionsSection />
          <WhyChooseUsSection />
          <ShowroomSection />
          <CTASection />
        </div>
      </main>
      <Footer />
    </>
  );
}
