'use client';
import { useState, useReducer, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import Confetti from 'react-confetti';
import { useWindowSize } from '@react-hook/window-size';

// --- State Management --- //

interface State {
    formStep: 1 | 2;
    subscriptionId: string | null;
    firstName: string;
    email: string;
    loading: boolean;
    error: string | null;
    step1Success: boolean; // Flag to trigger confetti effect
}

type Action =
    | { type: 'SET_FIELD'; payload: { field: 'firstName' | 'email'; value: string } }
    | { type: 'SUBSCRIBE_START' }
    | { type: 'SUBSCRIBE_STEP1_SUCCESS'; payload: string }
    | { type: 'SUBSCRIBE_ERROR'; payload: string }
    | { type: 'TAG_UPDATE_START' }
    | { type: 'TAG_UPDATE_SUCCESS' }
    | { type: 'RESET_EFFECTS' }
    | { type: 'RESET_FORM' };

const initialState: State = {
    formStep: 1,
    subscriptionId: null,
    firstName: '',
    email: '',
    loading: false,
    error: null,
    step1Success: false,
};

const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case 'SET_FIELD':
            return { ...state, [action.payload.field]: action.payload.value, error: null };
        case 'SUBSCRIBE_START':
            return { ...state, loading: true, error: null };
        case 'SUBSCRIBE_STEP1_SUCCESS':
            return { ...state, loading: false, formStep: 2, subscriptionId: action.payload, step1Success: true };
        case 'SUBSCRIBE_ERROR':
            return { ...state, loading: false, error: action.payload };
        case 'TAG_UPDATE_START':
            return { ...state, loading: true, error: null };
        case 'TAG_UPDATE_SUCCESS':
            return { ...initialState };
        case 'RESET_EFFECTS':
            return { ...state, step1Success: false };
        case 'RESET_FORM':
            return { ...initialState };
        default:
            return state;
    }
};

// --- Component --- //

export default function NewsletterSection() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const { toast } = useToast();
    const [showConfetti, setShowConfetti] = useState(false);
    const { width, height } = useWindowSize();

    // Effect to trigger confetti on step 1 success
    useEffect(() => {
        if (state.step1Success) {
            setShowConfetti(true);
            const timer = setTimeout(() => setShowConfetti(false), 5000);
            dispatch({ type: 'RESET_EFFECTS' }); // Reset the flag
            return () => clearTimeout(timer); // Cleanup timer
        }
    }, [state.step1Success]);

    const handleSubmitStep1 = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        dispatch({ type: 'SUBSCRIBE_START' });

        try {
            const response = await fetch('/api/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: state.email, firstName: state.firstName }),
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Une erreur est survenue.');
            if (!data.subscriptionId) throw new Error("ID d'abonnement manquant.");

            dispatch({ type: 'SUBSCRIBE_STEP1_SUCCESS', payload: data.subscriptionId });

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
            dispatch({ type: 'SUBSCRIBE_ERROR', payload: errorMessage });
            toast({ title: "Erreur d'inscription", description: errorMessage, variant: 'destructive' });
        }
    };

    const handleProfileSelect = async (tag: string) => {
        if (!state.subscriptionId) return;
        dispatch({ type: 'TAG_UPDATE_START' });

        try {
            const response = await fetch('/api/subscribe', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ subscriptionId: state.subscriptionId, tag }),
            });

            if (!response.ok) throw new Error((await response.json()).error || 'Impossible de mettre à jour.');
            
            toast({ title: "Profil mis à jour !", description: "Merci ! Vous recevrez du contenu adapté." });
            dispatch({ type: 'TAG_UPDATE_SUCCESS' });

        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Erreur inconnue';
            dispatch({ type: 'SUBSCRIBE_ERROR', payload: errorMessage });
            toast({ title: "Erreur de mise à jour", description: errorMessage, variant: 'destructive' });
        }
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
            <section className="py-20 bg-gray-50 dark:bg-gray-800">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">
                        {state.formStep === 1 ? "Pas encore prêt à plonger ?" : "Merci ! Une dernière chose..."}
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                        {state.formStep === 1 
                            ? "Abonnez-vous à notre newsletter pour recevoir des conseils de carrière et des mises à jour."
                            : "Pour personnaliser votre expérience, dites-nous qui vous êtes :"}
                    </p>

                    {state.formStep === 1 ? (
                        <form onSubmit={handleSubmitStep1} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                            <Input type="text" placeholder="Votre prénom" value={state.firstName} onChange={(e) => dispatch({ type: 'SET_FIELD', payload: { field: 'firstName', value: e.target.value } })} disabled={state.loading} required />
                            <Input type="email" placeholder="Votre adresse e-mail" value={state.email} onChange={(e) => dispatch({ type: 'SET_FIELD', payload: { field: 'email', value: e.target.value } })} disabled={state.loading} required />
                            <Button type="submit" disabled={state.loading || !state.email || !state.firstName}>
                                {state.loading ? '...' : "S'abonner"}
                            </Button>
                        </form>
                    ) : (
                        <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto justify-center">
                            <Button onClick={() => handleProfileSelect('entrepreneur')} disabled={state.loading}>{state.loading ? '...' : 'Entrepreneur'}</Button>
                            <Button onClick={() => handleProfileSelect('reconversion')} disabled={state.loading}>{state.loading ? '...' : 'En Reconversion'}</Button>
                            <Button onClick={() => handleProfileSelect('autre')} disabled={state.loading}>{state.loading ? '...' : 'Autre'}</Button>
                        </div>
                    )}
                    
                    {state.error && <p className="text-red-500 mt-4">{state.error}</p>}
                </div>
            </section>
        </>
    );
}
