'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Loader2, MailCheck, CheckCircle, AlertTriangle, Sparkles, Target, BarChart2, Info, Users, Star, FileText } from "lucide-react";
import { LoadingAnalysis } from '@/components/common/LoadingAnalysis';

interface ReportSummary {
    personalityType: string;
    title: string;
    description: string;
    strengths: string[];
    weaknesses: string[];
}

export default function ReportPage() {
    const searchParams = useSearchParams();
    const [summary, setSummary] = useState<ReportSummary | null>(null);
    const [isLoadingSummary, setIsLoadingSummary] = useState(true);
    const [apiError, setApiError] = useState<string | null>(null);

    // State for the email form
    const [email, setEmail] = useState('');
    const [firstName, setFirstName] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [answers, setAnswers] = useState<Record<string, string>>({});

    useEffect(() => {
        let ignore = false;
    
        const currentAnswers = Object.fromEntries(searchParams.entries());
        setAnswers(currentAnswers);

        const userEmail = currentAnswers.email || '';
        const userFirstName = currentAnswers.firstName || '';
        
        setEmail(userEmail);
        setFirstName(userFirstName);
    
        const generateSummary = async () => {
            setIsLoadingSummary(true);
            setApiError(null); 
            try {
                const response = await fetch('/api/generate-summary', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ answers: currentAnswers }),
                });
    
                if (!response.ok) {
                    throw new Error(`Erreur du serveur: ${response.statusText}`);
                }
                const data = await response.json();

                if (!ignore) {
                    setSummary(data);
                }
            } catch (error: any) {
                if (!ignore) {
                    setApiError(error.message || "Impossible de générer l'aperçu du rapport.");
                }
            } finally {
                if (!ignore) {
                    setIsLoadingSummary(false);
                }
            }
        };
    
        generateSummary();
    
        return () => {
            ignore = true;
        };
    }, [searchParams]);

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitError('');

        // Exclude user info from the selections payload
        const { email: ansEmail, firstName: ansFirstName, ...selections } = answers;

        try {
            const response = await fetch('/api/generate-report', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: email, // Use email from the form state
                    firstName: firstName, // Use firstName from the form state
                    selections: selections, // Pass the rest of the answers as selections
                    ratings: {} // Assuming no ratings for now, pass empty object
                }),
            });

            // Accepter le code 202 (Accepted) en plus de 200
            if (!response.ok && response.status !== 202) {
                const errorData = await response.json().catch(() => ({ message: 'Erreur de connexion au serveur' }));
                throw new Error(errorData.message || 'Une erreur est survenue lors de la génération du rapport.');
            }

            // Succès : le rapport est en cours de génération en arrière-plan
            setIsSuccess(true);
        } catch (err: any) {
            console.error('Error submitting report form:', err);
            setSubmitError(err.message || 'Une erreur est survenue. Veuillez réessayer.');
        } finally {
            setIsSubmitting(false);
        }
    };
    
    const renderContent = () => {
        if (isLoadingSummary) {
            return (
                <div className="flex items-center justify-center py-20">
                    <LoadingAnalysis />
                </div>
            );
        }

        if (apiError) {
            return (
                <div className="text-center py-20">
                    <p className="text-red-500">{apiError}</p>
                </div>
            );
        }
        
        if (summary) {
            return (
                <div className="-mt-20">
                    <div className="bg-gradient-to-br from-purple-500 to-indigo-600 text-white p-8 rounded-2xl shadow-2xl max-w-2xl mx-auto text-center">
                        <div className="text-6xl font-bold font-display">{summary.personalityType}</div>
                        <div className="text-2xl mt-2 font-display">{summary.title}</div>
                        <p className="mt-4 max-w-prose mx-auto">{summary.description}</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-12">
                        <Card className="bg-green-50 border-green-200">
                            <CardHeader className="flex-row items-center space-x-3">
                                <Sparkles className="w-8 h-8 text-green-600"/>
                                <CardTitle className="text-green-800">Vos Forces</CardTitle>
                            </CardHeader>
                            <CardContent className="text-green-700 space-y-2">
                                {summary.strengths.map((strength, i) => (
                                    <p key={i} className="flex items-start"><CheckCircle className="w-5 h-5 mr-2 mt-1 flex-shrink-0"/><span>{strength}</span></p>
                                ))}
                            </CardContent>
                        </Card>
                        <Card className="bg-orange-50 border-orange-200">
                            <CardHeader className="flex-row items-center space-x-3">
                                <AlertTriangle className="w-8 h-8 text-orange-600"/>
                                <CardTitle className="text-orange-800">Points d'attention</CardTitle>
                            </CardHeader>
                            <CardContent className="text-orange-700 space-y-2">
                                {summary.weaknesses.map((weakness, i) => (
                                    <p key={i} className="flex items-start"><Target className="w-5 h-5 mr-2 mt-1 flex-shrink-0"/><span>{weakness}</span></p>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            );
        }

        return null;
    };

    if (isSuccess) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-light-bg">
                <Card className="w-full max-w-lg text-center p-8 bg-white shadow-xl rounded-xl">
                    <div className="mb-6 relative">
                        <MailCheck className="w-20 h-20 mx-auto text-green-500" />
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-24 h-24 bg-green-100 rounded-full -z-10 animate-ping"></div>
                    </div>
                    <CardHeader>
                        <CardTitle className="text-3xl font-display text-green-700">C'est parti ! 🎉</CardTitle>
                        <CardDescription className="mt-4 text-gray-700 text-base leading-relaxed">
                            Votre rapport personnalisé est <strong>en cours de génération</strong>.<br/>
                            Vous le recevrez par email d'ici <strong>quelques minutes</strong>.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="mt-4">
                        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 text-left">
                            <p className="text-sm text-blue-800">
                                <strong>📧 Pensez à vérifier vos spams</strong> si vous ne recevez rien dans les 10 prochaines minutes.
                            </p>
                        </div>
                    </CardContent>
                     <CardFooter className="flex justify-center pt-6 gap-4">
                        <Link href="/" passHref>
                            <Button size="lg" className="bg-brand-blue hover:bg-blue-700">Retour à l'accueil</Button>
                        </Link>
                    </CardFooter>
                </Card>
            </div>
        );
    }

    return (
        <div className="bg-white font-sans">
            <header className="bg-white sticky top-0 z-30">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold font-display text-brand-blue">Optimiz Academy</h1>
                </div>
            </header>

            <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-16">
                <div className="container mx-auto px-6 text-center">
                    <div className="inline-flex items-center bg-white/20 text-sm px-3 py-1 rounded-full mb-4">
                        <CheckCircle className="mr-2 h-4 w-4"/> Analyse complétée
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold font-display">Votre Rapport de Personnalité</h2>
                    <p className="text-lg text-blue-100 mt-2">Aperçu de votre profil professionnel et recommandations personnalisées.</p>
                </div>
            </section>
            
            <main className="container mx-auto px-6 py-12">
                {renderContent()}

                 <div className="relative mt-16 max-w-xl mx-auto">
                    <Card className="relative z-10 bg-white/60 backdrop-blur-md border border-white/30 shadow-2xl rounded-2xl">
                         <CardHeader className="text-center">
                            <Info className="w-12 h-12 mx-auto text-brand-blue"/>
                            <CardTitle className="text-2xl font-bold font-display mt-4">Recevez votre rapport complet</CardTitle>
                        </CardHeader>
                        <CardContent className="px-8 pb-8">
                            <div className="bg-blue-50 border border-blue-200 text-blue-800 rounded-lg p-4 text-sm space-y-2 mb-6">
                               <p className="font-semibold">Le rapport complet inclut :</p>
                               <p className="flex items-start"><BarChart2 className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0"/><span>Analyse de vos traits de personnalité dominants</span></p>
                               <p className="flex items-start"><BarChart2 className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0"/><span>15+ recommandations de carrières adaptées à votre profil</span></p>
                               <p className="flex items-start"><BarChart2 className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0"/><span>Guide d'optimisation de votre environnement de travail</span></p>
                               <p className="flex items-start"><BarChart2 className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0"/><span>Bonus : 30 minutes de consultation gratuite</span></p>
                            </div>
                            <form onSubmit={handleFormSubmit} className="space-y-4">
                                 <div>
                                    <label className="text-sm font-medium text-gray-700">Prénom</label>
                                    <Input type="text" placeholder="Votre prénom" value={firstName} onChange={(e) => setFirstName(e.target.value)} required className="mt-1"/>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700">Email</label>
                                    <Input type="email" placeholder="votre@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1"/>
                                </div>
                                <Button type="submit" disabled={isSubmitting} size="lg" className="w-full bg-brand-blue hover:bg-blue-700">
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                            <span>Génération en cours...</span>
                                        </>
                                    ) : (
                                        'Générez mon rapport'
                                    )}
                                </Button>
                                {submitError && <p className="text-sm text-red-600 text-center mt-2">{submitError}</p>}
                            </form>
                            <p className="text-xs text-gray-500 mt-4 text-center">Vos données sont sécurisées. Nous ne partageons jamais vos informations.</p>
                        </CardContent>
                    </Card>
                </div>
            </main>

             <footer className="bg-light-bg border-t mt-16">
                <div className="container mx-auto px-6 py-12">
                    <div className="grid md:grid-cols-3 gap-8 text-center max-w-4xl mx-auto">
                        <div>
                            <Users className="h-10 w-10 mx-auto text-brand-blue mb-2"/>
                            <div className="text-3xl font-bold">95%</div>
                            <div className="text-gray-600">Taux de satisfaction</div>
                        </div>
                        <div>
                            <FileText className="h-10 w-10 mx-auto text-brand-blue mb-2"/>
                            <div className="text-3xl font-bold">342</div>
                            <div className="text-gray-600">Rapports envoyés</div>
                        </div>
                        <div>
                            <Star className="h-10 w-10 mx-auto text-brand-blue mb-2"/>
                            <div className="text-3xl font-bold">4.9/5</div>
                            <div className="text-gray-600">Note moyenne</div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}