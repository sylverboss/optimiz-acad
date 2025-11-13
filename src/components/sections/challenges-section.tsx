import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GitMerge, BarChart, UserCheck, Briefcase, Eye, Target, Sparkles, AlertTriangle, Lightbulb, TrendingUp } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { content } from '@/lib/content';

type Challenge = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const iconMap: { [key: string]: LucideIcon } = {
  Eye,
  TrendingUp,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  Target
};

export default function ChallengesSection() {
    const { title, challenges } = content.painPoints;

  return (
    <section id="pain-points" className="bg-primary text-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12" dangerouslySetInnerHTML={{ __html: title }} />
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 text-lg">
          <ul className="space-y-4">
            {challenges.slice(0, 3).map((challenge, index) => (
              <li key={index} className="flex items-start">
                  <span className="mr-3 mt-1">&gt;</span> 
                  <span>{challenge}</span>
              </li>
            ))}
          </ul>
          <ul className="space-y-4">
            {challenges.slice(3).map((challenge, index) => (
                <li key={index} className="flex items-start">
                    <span className="mr-3 mt-1">&gt;</span>
                    <span>{challenge}</span>
                </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
