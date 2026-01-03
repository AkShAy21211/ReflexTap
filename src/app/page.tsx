import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, MessageSquareQuote, Mouse, Smartphone, Target, Zap } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  const appSchema = {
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
    description: 'A simple online game to test your reaction time and tap precision.',
    url: 'https://reflextap.devluz.com',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is ReflexTap?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'ReflexTap is a simple, addictive online reflex game designed to test your timing and reaction speed. The goal is to tap a circle the moment it changes color, building a streak for each successful tap.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do you play?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Start the game and wait for the circle to turn from purple to gold. Tap it as quickly as you can while it\'s gold. Tapping too early or too late will end the game. The longer your streak, the faster the game gets.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is this a good way to test my reaction time?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, ReflexTap is a fun and simple way to test and train your reaction time. While not a scientific tool, it provides a consistent challenge to measure your tap reflex speed and focus.',
        },
      },
    ],
  };


  return (
    <>
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-background text-foreground">
      <div className="flex flex-col items-center text-center max-w-4xl space-y-8">
        
        <div className="max-w-2xl">
          <h1 className="text-5xl sm:text-7xl font-bold text-primary tracking-tighter">
            Test Your Reflexes & Reaction Time
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mt-4">
            How fast are your reflexes? Tap at the perfect moment in this simple online game to build your streak and challenge your reaction speed.
          </p>
        </div>


        <div className="flex flex-col items-center space-y-4">
          <Link href="/play" passHref>
            <Button size="lg" className="text-xl py-8 px-12 font-bold animate-pulse">
              Start the Reflex Test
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

        <div className="w-full text-left pt-8">
          <h2 className="text-3xl font-bold text-center mb-6">A Simple Challenge of Speed and Precision</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-secondary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="text-accent" />
                  Test Your Timing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>The goal is simple: tap the circle the instant it turns gold. Don't tap too early or you'll have to start over!</p>
              </CardContent>
            </Card>
            <Card className="bg-secondary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="text-accent" />
                  Challenge Your Speed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>The success window is tiny. With every successful tap, the game gets faster, pushing your reaction time to the limit.</p>
              </CardContent>
            </Card>
            <Card className="bg-secondary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="text-accent" />
                  Achieve a High Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>Build your streak by chaining successful taps. Compete against yourself and set a new personal best score under pressure.</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="w-full max-w-2xl text-left pt-8">
          <h3 className="text-2xl font-bold text-center mb-4">Frequently Asked Questions</h3>
          <div className="space-y-2 text-muted-foreground">
              <div>
                <h4 className="font-semibold text-foreground">What is ReflexTap?</h4>
                <p>ReflexTap is a simple, addictive online reflex game designed to test your timing and reaction speed. The goal is to tap a circle the moment it changes color, building a streak for each successful tap.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">How do you play?</h4>
                <p>Start the game and wait for the circle to turn from purple to gold. Tap it as quickly as you can while it's gold. Tapping too early or too late will end the game. The longer your streak, the faster the game gets.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Is this a good way to test my reaction time?</h4>
                <p>Yes, ReflexTap is a fun and simple way to test and train your reaction time. While not a scientific tool, it provides a consistent challenge to measure your tap reflex speed and focus.</p>
              </div>
          </div>
        </div>

      </div>
    </main>
    </>
  );
}
