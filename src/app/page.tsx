import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, MessageSquareQuote, Target, Zap } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'ReflexTap',
    operatingSystem: 'WEB',
    applicationCategory: 'Game',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '250',
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description: 'A simple game to test your timing and reflexes.',
    url: 'https://reflextap.devluz.com',
  };

  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-background text-foreground">
      <div className="flex flex-col items-center text-center max-w-2xl space-y-8">
        <h1 className="text-5xl sm:text-7xl font-bold text-primary tracking-tighter">
          Welcome to ReflexTap!
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground">
          A simple game to test your timing and reflexes. How long can you keep your streak alive?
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
              <p>Tap the circle at the exact moment it turns gold. Don't tap too early!</p>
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
              <p>The success window is tiny, and the game gets faster with every successful tap.</p>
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
              <p>Build your streak by chaining successful taps. Beat your best score under pressure.</p>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col items-center space-y-4">
          <Link href="/play" passHref>
            <Button size="lg" className="text-xl py-8 px-12 font-bold animate-pulse">
              Start the Game
            </Button>
          </Link>
          <Link
            href="https://form.jotform.com/devluzofficial/reflextap-feedback"
            target="_blank"
            rel="noopener noreferrer"
            passHref
          >
            <Button variant="ghost" className="text-muted-foreground">
              <MessageSquareQuote className="mr-2 h-4 w-4" />
              Give Feedback
            </Button>
          </Link>
        </div>
      </div>
    </main>
    </>
  );
}
