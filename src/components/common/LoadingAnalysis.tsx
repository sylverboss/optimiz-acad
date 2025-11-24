"use client";
import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

const messages = [
  "Analyse de vos réponses...",
  "Identification de vos forces et points de vigilance...",
  "Construction de votre profil préliminaire...",
  "Quasiment prêt !"
];

export const LoadingAnalysis = () => {
  const [currentMessage, setCurrentMessage] = useState(messages[0]);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % messages.length;
      setCurrentMessage(messages[i]);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center p-8 rounded-lg bg-white shadow-xl max-w-2xl mx-auto">
      <Loader2 className="h-12 w-12 animate-spin text-brand-blue mb-6" />
      <p className="text-xl font-display text-gray-700 transition-opacity duration-500">
        {currentMessage}
      </p>
    </div>
  );
};
