'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { content } from '@/lib/content';
import Image from 'next/image';
import Confetti from 'react-confetti';
import { useWindowSize } from '@react-hook/window-size';

export default function HeroSection() {
    const [showConfetti, setShowConfetti] = useState(false);
    const { width, height } = useWindowSize();

    const handleButtonClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const href = e.currentTarget.getAttribute('href');
        if (href?.startsWith('#')) {
            e.preventDefault();
            document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }

        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
    };

    return (
        <>
            {showConfetti && (
                <div className="fixed inset-0 z-50 pointer-events-none">
                    <Confetti
                        width={width}
                        height={height}
                        recycle={false}
                        numberOfPieces={500}
                    />
                </div>
            )}
            <section className="relative bg-white dark:bg-gray-900">
                <div className="container mx-auto px-4 py-20 flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
                        <h1 
                            className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4"
                            dangerouslySetInnerHTML={{ __html: content.hero.title }}
                        />
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                            {content.hero.subtitle}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <Button asChild size="lg">
                                <a href="#challenges" onClick={handleButtonClick}>
                                    {content.hero.cta}
                                </a>
                            </Button>
                            <Button asChild variant="outline" size="lg">
                                <a href={content.hero.secondaryCtaLink}>
                                    {content.hero.secondaryCta}
                                </a>
                            </Button>
                        </div>
                    </div>
                    <div className="md:w-1/2 flex justify-center">
                        <Image
                            src={content.hero.image}
                            alt="Hero Image"
                            width={500}
                            height={500}
                            className="rounded-lg shadow-xl"
                            priority
                        />
                    </div>
                </div>
            </section>
        </>
    );
}
