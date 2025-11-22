
"use client";

import { useActionState, useTransition } from 'react';
import { useEffect, useRef, useState } from 'react';
import { subscribeToNewsletter } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { content } from '@/lib/content';
import { ArrowRight, CheckCircle2, Loader2, Rocket, RefreshCw, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const initialState = {
  message: '',
  status: 'idle' as 'success' | 'error' | 'idle',
};

type FormStep = 'initial' | 'qualify' | 'success';

export default function NewsletterSection() {
  const [state, formAction] = useActionState(subscribeToNewsletter, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState<FormStep>('initial');
  const [formData, setFormData] = useState({ firstName: '', email: '' });
  const [isPending, startTransition] = useTransition();
  const { title, subtitle, form, note } = content.newsletter;

  useEffect(() => {
    if (state.status === 'error' && !isPending) {
      toast({
        title: 'Échec de l’inscription',
        description: state.message,
        variant: 'destructive',
      });
      // Reset to initial form if there's an error
      setStep('initial');
    }
    if (state.status === 'success' && !isPending) {
      setStep('success');
    }
  }, [state, toast, isPending]);

  const handleInitialSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const firstName = data.get('firstName') as string;
    const email = data.get('email') as string;

    if (firstName && email) {
      setFormData({ firstName, email });
      setStep('qualify');
    }
  };

  const handleAudienceSelect = (audience: string) => {
    const finalFormData = new FormData();
    finalFormData.append('firstName', formData.firstName);
    finalFormData.append('email', formData.email);
    finalFormData.append('audience', audience);
    startTransition(() => {
        formAction(finalFormData);
    });
  };

  const QualificationStep = () => (
    <motion.div
      key="qualify"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center min-h-[220px]"
    >
      <h3 className="text-2xl font-bold text-foreground mb-3">Une dernière chose !</h3>
      <p className="text-muted-foreground mb-8 text-center">Pour mieux vous connaître, quel profil vous correspond le plus ?</p>
      <div className="flex flex-col md:flex-row gap-4 w-full">
        <Button 
          variant="outline" 
          size="lg" 
          className="w-full h-auto py-4 text-base justify-center" 
          onClick={() => handleAudienceSelect('reconversion')}
          disabled={isPending}
        >
          {isPending ? <Loader2 className="animate-spin" /> : <><RefreshCw className="mr-2" /> En reconversion</>}
        </Button>
        <Button 
          variant="outline" 
          size="lg" 
          className="w-full h-auto py-4 text-base justify-center" 
          onClick={() => handleAudienceSelect('entrepreneur')}
          disabled={isPending}
        >
          {isPending ? <Loader2 className="animate-spin" /> : <><Rocket className="mr-2" /> Entrepreneur</>}
        </Button>
         <Button 
          variant="outline" 
          size="lg" 
          className="w-full h-auto py-4 text-base justify-center" 
          onClick={() => handleAudienceSelect('autre')}
          disabled={isPending}
        >
          {isPending ? <Loader2 className="animate-spin" /> : <><HelpCircle className="mr-2" /> Autre</>}
        </Button>
      </div>
    </motion.div>
  );

  const InitialForm = () => (
    <motion.div
      key="form"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3 }}
    >
      <h2 className="text-4xl font-bold text-foreground mb-3" dangerouslySetInnerHTML={{ __html: title }}></h2>
      <p className="text-primary mb-8">{subtitle}</p>
      <form ref={formRef} onSubmit={handleInitialSubmit} className="flex flex-col md:flex-row items-center justify-center gap-4">
        <Input
          type="text"
          name="firstName"
          placeholder={form.firstNamePlaceholder}
          required
          className="w-full md:w-1/3 px-4 py-3 border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:outline-none h-auto"
        />
        <Input
          type="email"
          name="email"
          placeholder={form.emailPlaceholder}
          required
          className="w-full md:w-1/3 px-4 py-3 border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:outline-none h-auto"
        />
        <Button type="submit" variant="outline" className="w-full md:w-auto px-6 py-3 border-primary text-primary rounded-md hover:bg-primary/10 h-auto">
          {form.buttonText} <ArrowRight />
        </Button>
      </form>
      <p className="text-xs text-gray-400 mt-4">{note}</p>
    </motion.div>
  );

  const SuccessMessage = () => (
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
  );

  return (
    <section id="newsletter-cta" className="bg-primary py-24 px-4">
      <div className="max-w-3xl mx-auto text-center bg-white p-12 rounded-lg shadow-xl overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 'initial' && <InitialForm />}
          {step === 'qualify' && <QualificationStep />}
          {step ==='success' && <SuccessMessage />}
        </AnimatePresence>
      </div>
    </section>
  );
}
