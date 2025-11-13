"use client";

import { useFormState } from 'react-dom';
import { useEffect, useRef } from 'react';
import { subscribeToNewsletter } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  message: '',
};

export default function NewsletterSection() {
  const [state, formAction] = useFormState(subscribeToNewsletter, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.message) {
      const isError = state.message.startsWith('Error');
      toast({
        title: isError ? 'Subscription Failed' : 'Success!',
        description: state.message,
        variant: isError ? 'destructive' : 'default',
      });
      if (!isError) {
        formRef.current?.reset();
      }
    }
  }, [state, toast]);

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-headline tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Stay Ahead of the Curve
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Subscribe to our newsletter for the latest career insights, tips, and platform updates delivered straight to your inbox.
          </p>
          <form ref={formRef} action={formAction} className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="flex-grow text-base"
            />
            <Button type="submit" className="w-full sm:w-auto">
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
