
"use client";

import { useActionState } from 'react';
import { useEffect, useRef } from 'react';
import { subscribeToNewsletter } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { content } from '@/lib/content';
import { ArrowRight } from 'lucide-react';

const initialState = {
  message: '',
};

export default function NewsletterSection() {
  const [state, formAction] = useActionState(subscribeToNewsletter, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const { title, subtitle, form, note } = content.newsletter;

  useEffect(() => {
    if (state?.message) {
      const isError = state.message.startsWith('Error');
      toast({
        title: isError ? 'Échec de l’abonnement' : 'Succès!',
        description: state.message,
        variant: isError ? 'destructive' : 'default',
      });
      if (!isError) {
        formRef.current?.reset();
      }
    }
  }, [state, toast]);

  return (
    <section id="newsletter-cta" className="bg-primary py-24 px-4">
      <div className="max-w-3xl mx-auto text-center bg-white p-12 rounded-lg shadow-xl">
        <h2 className="text-4xl font-bold text-foreground mb-3" dangerouslySetInnerHTML={{ __html: title }}></h2>
        <p className="text-primary mb-8">{subtitle}</p>
        <form ref={formRef} action={formAction} className="flex flex-col md:flex-row items-center justify-center gap-4">
          <Input
            type="text"
            name="firstName"
            placeholder={form.firstNamePlaceholder}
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
      </div>
    </section>
  );
}
