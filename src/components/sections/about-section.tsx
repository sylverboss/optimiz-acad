"use client";

import Image from 'next/image';
import { content } from '@/lib/content';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function AboutSection() {
  const { title, subtitle, introduction, image, persona, closing } = content.about;
  const aboutImage = image;

  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section id="introduction" ref={containerRef} className="py-24 px-4 text-center bg-white overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-2" dangerouslySetInnerHTML={{ __html: title }}></h2>
        <p className="text-2xl text-primary mb-8">{subtitle}</p>
        <p className="text-lg text-muted-foreground mb-10">{introduction}</p>
        <div className="mb-12">
            <Image
              src={aboutImage.src}
              alt={aboutImage.alt}
              width={96}
              height={96}
              className="w-24 h-24 rounded-full mx-auto border-4 border-white shadow-lg"
              data-ai-hint={aboutImage.aiHint}
            />
        </div>
        <div className="text-left space-y-6 text-muted-foreground text-base leading-relaxed">
          <p dangerouslySetInnerHTML={{ __html: persona[0] }} />
          <div className="relative h-[300px]">
            {persona.slice(1).map((paragraph, index) => {
              const start = 0.2 + index * 0.15;
              const end = 0.35 + index * 0.15;
              const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
              const y = useTransform(scrollYProgress, [start, end], [50, 0]);

              return (
                <motion.p
                  key={index}
                  style={{ opacity, y }}
                  dangerouslySetInnerHTML={{ __html: paragraph }}
                  className="absolute left-0 right-0"
                />
              );
            })}
          </div>
        </div>
        <div className="mt-12">
          <a href="#" className="text-primary font-semibold hover:underline" dangerouslySetInnerHTML={{ __html: closing }}>
          </a>
        </div>
      </div>
    </section>
  );
}
