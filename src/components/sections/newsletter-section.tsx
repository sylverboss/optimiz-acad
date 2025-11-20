
"use client";

import { useActionState } from 'react';
import { useEffect, useRef, useState } from 'react';
import { subscribeToNewsletter } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { content } from '@/lib/content';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const initialState = {
  message: '',
  status: 'idle' as 'success' | 'error' | 'idle',
};

export default function NewsletterSection() {
  const [state, formAction] = useActionState(subscribeToNewsletter, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const { title, subtitle, form, note } = content.newsletter;

  const isSuccess = state.status === 'success';

  useEffect(() => {
    if (state.status === 'error') {
      toast({
        title: 'Échec de l’abonnement',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <section id="newsletter-cta" className="bg-primary py-24 px-4">
      <div className="max-w-3xl mx-auto text-center bg-white p-12 rounded-lg shadow-xl overflow-hidden">
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-4xl font-bold text-foreground mb-3" dangerouslySetInnerHTML={{ __html: title }}></h2>
              <p className="text-primary mb-8">{subtitle}</p>
              <form ref={formRef} action={formAction} className="flex flex-col md:flex-row items-center justify-center gap-4">
                <Input
                  type="text"
                  name="firstName"
                  placeholder={form.firstNamePlaceholder}
                  required
                  className="w-full md:w-1/3 px-4 py-3 border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
                />
                <Input
                  type="email"
                  name="email"
                  placeholder={form.emailPlaceholder}
                  required
                  className="w-full md:w-1/3 px-4 py-3 border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:outline-none"
                />
                <Button type="submit" variant="outline" className="w-full md:w-auto px-6 py-3 border-primary text-primary rounded-md hover:bg-primary/10">
                  {form.buttonText} <ArrowRight />
                </Button>
              </form>
              <p className="text-xs text-gray-400 mt-4">{note}</p>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex flex-col items-center justify-center min-h-[220px]"
            >
              <CheckCircle2 className="w-24 h-24 text-green-500 mb-6" />
              <h3 className="text-2xl font-bold text-foreground mb-2">Inscription réussie !</h3>
              <p className="text-muted-foreground">{state.message}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
