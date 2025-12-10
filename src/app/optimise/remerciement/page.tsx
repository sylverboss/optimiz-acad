
'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { content } from "@/lib/content";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Header from "@/components/shared/header";
import Footer from "@/components/shared/footer";

export default function RemerciementPage() {
    const { title, subtitle, message, cta } = content.remerciementPage;
    return (
        <div className="flex flex-col min-h-screen bg-light-bg">
            <Header />
            <main className="flex-grow flex items-center justify-center py-20 px-4">
                <Card className="w-full max-w-lg text-center p-8 md:p-12 bg-white shadow-xl rounded-2xl">
                    <CheckCircle2 className="w-20 h-20 mx-auto text-green-500 mb-6" />
                    <CardHeader className="p-0">
                        <CardTitle className="text-3xl font-display font-bold mb-3">{title}</CardTitle>
                        <p className="text-muted-foreground">{subtitle}</p>
                    </CardHeader>
                    <CardContent className="p-0 mt-6">
                        <p className="text-gray-600 mb-8">{message}</p>
                        <Button size="lg" asChild>
                            <Link href="/">{cta}</Link>
                        </Button>
                    </CardContent>
                </Card>
            </main>
            <Footer />
        </div>
    );
}
