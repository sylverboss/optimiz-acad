import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-person');

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="flex justify-center">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={400}
                height={400}
                className="rounded-full object-cover aspect-square border-4 border-secondary"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-headline tracking-tight text-foreground sm:text-4xl md:text-5xl">
              A Personal Welcome
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Welcome to the hub where careers are reimagined. We believe that every professional journey is unique and deserves a personalized approach. With years of experience in career coaching and development, our platform is designed to provide you with the insights and strategies needed to evolve, adapt, and thrive in today's dynamic job market.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
