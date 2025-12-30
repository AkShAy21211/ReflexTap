import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AdPlaceholder from '../AdPlaceholder';

type GameOverScreenProps = {
  feedback: string | null;
  score: number;
  bestScore: number;
  onRetry: () => void;
};

export default function GameOverScreen({ feedback, score, bestScore, onRetry }: GameOverScreenProps) {
  return (
    <Card className="w-full max-w-sm text-center animate-in fade-in zoom-in-95 animate-shake border-destructive/50">
      <CardHeader>
        <CardTitle className="text-5xl font-bold tracking-tighter">Game Over</CardTitle>
        <CardDescription>Your final score was {score}.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {feedback && (
          // Emotional design choice: GenAI-powered feedback to create a 'near-miss' frustration and encourage another try.
          <div className="p-4 bg-secondary rounded-lg">
            <p className="text-lg font-medium text-accent animate-pulse">{feedback}</p>
          </div>
        )}
        <div className="w-full">
          {/* Ad Monetization: Placeholder for an ad unit on the retry screen. */}
          <AdPlaceholder />
        </div>
        {/* Emotional design choice: A large, easily tappable "Try Again" button to minimize friction for restarting. */}
        <Button onClick={onRetry} size="lg" className="w-full text-lg py-8 bg-primary hover:bg-primary/90 font-bold">
          <RefreshCw className="mr-2 h-6 w-6" />
          Try Again
        </Button>
      </CardContent>
    </Card>
  );
}
