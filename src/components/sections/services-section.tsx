import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { content } from '@/lib/content';
import { ArrowRight, Check, MessageSquare, Sprout, Star, Rocket } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Badge } from '../ui/badge';

const iconMap: { [key: string]: LucideIcon } = {
  Sprout,
  Star,
  Rocket
};

const badgeColors: { [key: string]: string } = {
  GRATUIT: 'bg-gray-100 text-gray-700',
  PREMIUM: 'bg-primary text-white',
  ELITE: 'bg-indigo-100 text-indigo-700',
}

const borderColors: { [key: string]: string } = {
  GRATUIT: 'border-gray-300',
  PREMIUM: 'border-primary',
  ELITE: 'border-indigo-500',
}

const buttonColors: { [key: string]: string } = {
    GRATUIT: 'bg-brand-dark text-white hover:bg-gray-700',
    PREMIUM: 'bg-primary text-white hover:bg-blue-600',
    ELITE: 'bg-indigo-600 text-white hover:bg-indigo-700',
}

const checkColors: { [key: string]: string } = {
    GRATUIT: 'bg-primary',
    PREMIUM: 'bg-primary',
    ELITE: 'bg-indigo-500',
}


export default function ServicesSection() {
    const { title, subtitle, services, cta } = content.services;

    return (
        <section id="services" className="py-24 px-4 bg-gradient-to-br from-gray-50 to-white">
            <div className="max-w-7xl mx-auto text-center">
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6" dangerouslySetInnerHTML={{ __html: title }}></h2>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{subtitle}</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 text-left">
                    {services.map((service) => {
                        const Icon = iconMap[service.icon];
                        return (
                            <Card key={service.id} id={service.id} className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col border-l-4 ${borderColors[service.badge.text]} ${service.popular ? 'relative' : ''}`}>
                                {service.popular && (
                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                        <Badge className="bg-primary text-white text-sm font-bold">POPULAIRE</Badge>
                                    </div>
                                )}
                                <CardHeader className="p-0 mb-6">
                                    <div className={`w-16 h-16 ${service.popular ? 'bg-blue-50' : 'bg-gray-100'} rounded-full flex items-center justify-center mb-4`}>
                                        {Icon && <Icon className="text-primary text-2xl" />}
                                    </div>
                                    <CardTitle className="text-2xl font-bold mb-3 text-foreground" dangerouslySetInnerHTML={{ __html: service.title }}></CardTitle>
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className={`${badgeColors[service.badge.text]} px-3 py-1 rounded-full text-sm font-medium`}>{service.badge.text}</span>
                                        {service.badge.oldPrice && <span className="text-gray-400 line-through text-sm">{service.badge.oldPrice}</span>}
                                    </div>
                                </CardHeader>
                                <CardContent className="p-0 mb-6 flex-grow">
                                    <p className="text-muted-foreground text-lg">{service.description}</p>
                                </CardContent>
                                <div className="space-y-4 text-muted-foreground mb-8">
                                    {service.features.map((feature, index) => (
                                        <div key={index} className="flex items-start">
                                            <div className={`w-6 h-6 ${checkColors[service.badge.text]} rounded-full flex items-center justify-center mt-0.5 mr-3 flex-shrink-0`}>
                                                <Check className="text-white text-xs" />
                                            </div>
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <CardFooter className="p-0 mt-auto">
                                    <Button className={`w-full px-6 py-4 rounded-xl text-lg font-semibold shadow-lg h-auto ${buttonColors[service.badge.text]}`}>
                                        {service.buttonText}
                                        <ArrowRight />
                                    </Button>
                                </CardFooter>
                            </Card>
                        )
                    })}
                </div>
                <div className="mt-16 text-center">
                    <p className="text-muted-foreground mb-6">{cta.text}</p>
                    <a href="#" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
                        <MessageSquare />
                        {cta.linkText}
                    </a>
                </div>
            </div>
        </section>
    )
}
