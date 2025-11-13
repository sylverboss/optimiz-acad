import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GitMerge, BarChart, UserCheck, Briefcase } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Challenge = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const challenges: Challenge[] = [
  {
    icon: GitMerge,
    title: 'Career Pivot',
    description: 'Navigate a successful transition into a new industry or role with a clear, strategic plan.',
  },
  {
    icon: BarChart,
    title: 'Skill Upgrading',
    description: 'Identify and acquire the in-demand skills you need to stay competitive and advance.',
  },
  {
    icon: UserCheck,
    title: 'Leadership Growth',
    description: 'Develop your leadership capabilities to inspire teams and drive impactful results.',
  },
  {
    icon: Briefcase,
    title: 'First Management Role',
    description: 'Master the transition from individual contributor to an effective and respected manager.',
  },
];

const IconWrapper = ({ icon: Icon }: { icon: LucideIcon }) => (
    <div className="mb-4">
      <Icon className="h-10 w-10 text-accent drop-shadow-[0_0_8px_hsl(var(--accent))] transition-all duration-300 group-hover:drop-shadow-[0_0_12px_hsl(var(--accent))]" />
    </div>
  );

export default function ChallengesSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-headline tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Tackle Your Biggest Career Challenges
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We provide tailored solutions for the most common career hurdles.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {challenges.map((challenge, index) => (
            <Card key={index} className="group flex flex-col text-center items-center p-6 border-border/50 hover:border-accent hover:shadow-2xl hover:shadow-accent/10 transition-all duration-300">
              <CardHeader className="p-0">
                <IconWrapper icon={challenge.icon} />
                <CardTitle className="font-headline tracking-wide">{challenge.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-2">
                <p className="text-muted-foreground text-sm">{challenge.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
