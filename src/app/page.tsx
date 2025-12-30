import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Zap, Award } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-background text-foreground">
      <div className="flex flex-col items-center text-center max-w-2xl space-y-8">
        <h1 className="text-5xl sm:text-7xl font-bold text-primary tracking-tighter">
          Welcome to ReflexTap!
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground">
          The ultimate test of your reflexes and timing. Think you're fast? Prove it.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="text-accent" />
                The Goal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Wait for the circle to turn gold, then tap as fast as you can. Don't tap too early!</p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="text-accent" />
                The Challenge
              </CardTitle>
            </CardHeader>
            <CardContent>
             <p>The waiting time is random. The success window is tiny. Each success starts the next round faster.</p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="text-accent" />
                The Glory
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Build your streak and beat your best score. How long can you last under pressure?</p>
            </CardContent>
          </Card>
        </div>

        <Link href="/play" passHref>
          <Button size="lg" className="text-xl py-8 px-12 font-bold animate-pulse">
            Start the Game
          </Button>
        </Link>
      </div>
    </main>
  );
}
