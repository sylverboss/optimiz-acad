import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import HeroSection from '@/components/sections/hero-section';
import AboutSection from '@/components/sections/about-section';
import ChallengesSection from '@/components/sections/challenges-section';
import ArticlesSection from '@/components/sections/articles-section';
import NewsletterSection from '@/components/sections/newsletter-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <ChallengesSection />
        <ArticlesSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
