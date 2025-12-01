import AboutSection from '@/components/sections/about-section';
import ArticlesSection from '@/components/sections/articles-section';
import ChallengesSection from '@/components/sections/challenges-section';
import HeroSection from '@/components/sections/hero-section';
import NewsletterSection from '@/components/sections/newsletter-section';
import ServicesSection from '@/components/sections/services-section';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <HeroSection />
      <ChallengesSection />
      <ServicesSection />
      <AboutSection />
      <ArticlesSection />
      <NewsletterSection />
    </main>
  );
}
