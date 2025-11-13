import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import HeroSection from '@/components/sections/hero-section';
import AboutSection from '@/components/sections/about-section';
import ChallengesSection from '@/components/sections/challenges-section';
import ArticlesSection from '@/components/sections/articles-section';
import NewsletterSection from '@/components/sections/newsletter-section';
import ServicesSection from '@/components/sections/services-section';
import PromoBanner from '@/components/shared/promo-banner';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <PromoBanner />
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <ChallengesSection />
        <ServicesSection />
        <ArticlesSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
