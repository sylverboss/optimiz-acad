
"use client";

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import HeroSection from '@/components/sections/hero-section';
import AboutSection from '@/components/sections/about-section';
import ChallengesSection from '@/components/sections/challenges-section';
import ArticlesSection from '@/components/sections/articles-section';
import NewsletterSection from '@/components/sections/newsletter-section';
import ServicesSection from '@/components/sections/services-section';
import PromoBanner from '@/components/shared/promo-banner';
import SectionWrapper from '@/components/shared/section-wrapper';
import ConfirmationModal from '@/components/shared/confirmation-modal';
import { Suspense } from 'react';

function HomePageContent() {
  const searchParams = useSearchParams();
  const [isModalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (searchParams.get('source') === 'newsletter-confirmed') {
      setModalOpen(true);
    }
  }, [searchParams]);

  return (
    <div className="flex flex-col min-h-screen">
      <ConfirmationModal open={isModalOpen} onOpenChange={setModalOpen} />
      <PromoBanner />
      <Header />
      <main className="flex-grow">
        <SectionWrapper>
          <HeroSection />
        </SectionWrapper>
        <SectionWrapper>
          <AboutSection />
        </SectionWrapper>
        <SectionWrapper>
          <ChallengesSection />
        </SectionWrapper>
        <SectionWrapper>
          <ServicesSection />
        </SectionWrapper>
        <SectionWrapper>
          <ArticlesSection />
        </SectionWrapper>
        <SectionWrapper>
          <NewsletterSection />
        </SectionWrapper>
      </main>
      <Footer />
    </div>
  );
}


export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomePageContent />
    </Suspense>
  )
}
