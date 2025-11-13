"use client";

import Image from 'next/image';
import { content } from '@/lib/content';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const Paragraph = ({ content }: { content: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.p
      ref={ref}
      style={{
        transform: isInView ? "none" : "translateY(50px)",
        opacity: isInView ? 1 : 0,
        transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.3s"
      }}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};

export default function AboutSection() {
  const { title, subtitle, introduction, image, persona, closing } = content.about;
  const aboutImage = image;

  return (
    <section id="introduction" className="py-24 px-4 text-center bg-white overflow-hidden">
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
          {persona.map((paragraph, index) => (
            <Paragraph key={index} content={paragraph} />
          ))}
        </div>
        <div className="mt-12">
          <a href="#" className="text-primary font-semibold hover:underline" dangerouslySetInnerHTML={{ __html: closing }}>
          </a>
        </div>
      </div>
    </section>
  );
}
