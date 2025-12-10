
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { content } from "@/lib/content";
import { CheckCircle2, FileText, UserPlus, MessageSquare, Mail } from "lucide-react";
import Link from "next/link";
import Header from "@/components/shared/header";
import Footer from "@/components/shared/footer";

export default function RemerciementPage() {
    const { title, subtitle, orderSummary, nextSteps, support } = content.remerciementPage;
    const { title: orderTitle, orderId, date, items, total } = orderSummary;
    const { title: stepsTitle, steps } = nextSteps;
    
    return (
        <div className="flex flex-col min-h-screen bg-primary/5">
            <Header />
            <main className="flex-grow flex items-center justify-center py-20 px-4">
                <div className="w-full max-w-4xl mx-auto">
                    <Card className="w-full text-center p-8 md:p-12 bg-white shadow-xl rounded-2xl mb-12">
                        <CheckCircle2 className="w-20 h-20 mx-auto text-green-500 mb-6" />
                        <CardHeader className="p-0">
                            <CardTitle className="text-3xl font-display font-bold mb-3">{title}</CardTitle>
                            <CardDescription className="text-muted-foreground">{subtitle}</CardDescription>
                        </CardHeader>
                    </Card>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Order Summary */}
                        <Card className="bg-white shadow-lg rounded-xl">
                            <CardHeader>
                                <CardTitle className="text-xl font-bold">{orderTitle}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between text-sm text-muted-foreground"><span>ID de commande</span><span>{orderId}</span></div>
                                <div className="flex justify-between text-sm text-muted-foreground"><span>Date</span><span>{date}</span></div>
                                <div className="border-t pt-4 mt-4">
                                    {items.map((item, index) => (
                                        <div key={index} className="flex justify-between font-medium">
                                            <span>{item.name}</span>
                                            <span>{item.price}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="border-t pt-4 mt-4">
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total payé</span>
                                        <span className="text-primary">{total}</span>
                                    </div>
                                </div>
                                <div className="bg-blue-50 text-blue-700 text-sm p-3 rounded-lg text-center mt-4">
                                    Un reçu complet a été envoyé à votre adresse e-mail.
                                </div>
                            </CardContent>
                        </Card>
                        
                        {/* Next Steps */}
                         <Card className="bg-white shadow-lg rounded-xl">
                            <CardHeader>
                                <CardTitle className="text-xl font-bold">{stepsTitle}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {steps.map((step, index) => (
                                    <div key={index} className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold flex-shrink-0">{index + 1}</div>
                                        <div>
                                            <p className="font-semibold">{step.title}</p>
                                            <p className="text-sm text-muted-foreground">{step.description}</p>
                                            <Button variant="link" asChild className="p-0 h-auto mt-1"><Link href={step.ctaHref}>{step.ctaText}</Link></Button>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Support Section */}
                    <Card className="bg-white shadow-lg rounded-xl mt-8">
                        <CardHeader className="text-center">
                             <CardTitle className="text-xl font-bold">{support.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="grid md:grid-cols-2 gap-8 text-center">
                           <div className="flex flex-col items-center">
                                <Mail className="w-10 h-10 text-primary mb-2"/>
                                <p className="font-semibold">{support.email.title}</p>
                                <a href={`mailto:${support.email.address}`} className="text-primary hover:underline">{support.email.address}</a>
                           </div>
                             <div className="flex flex-col items-center">
                                <MessageSquare className="w-10 h-10 text-primary mb-2"/>
                                <p className="font-semibold">{support.faq.title}</p>
                                <Link href={support.faq.href} className="text-primary hover:underline">Consulter les questions</Link>
                           </div>
                        </CardContent>
                    </Card>

                </div>
            </main>
            <Footer />
        </div>
    );
}

    