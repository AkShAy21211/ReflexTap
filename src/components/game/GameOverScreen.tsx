import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AdPlaceholder from '../AdPlaceholder';

type GameOverScreenProps = {
  /** AI-generated feedback for near-misses, or null. */
  feedback: string | null;
  /** The score the player achieved in the last round. */
  score: number;
  /** The player's all-time best score. */
  bestScore: number;
  /** Function to call when the player wants to restart the game from zero. */
  onRestart: () => void;
};


/**
 * The screen displayed when the game ends. It shows the final score, feedback,
 * and provides an option to restart the game. It also contains a placeholder for a display ad.
 */
export default function GameOverScreen({ feedback, score, bestScore, onRestart }: GameOverScreenProps) {
  
  return (
    <Card className="w-full max-w-sm text-center animate-in fade-in zoom-in-95 animate-shake border-destructive/50 bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-5xl font-bold tracking-tighter">Game Over</CardTitle>
        <CardDescription>Your final score was {score}.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {feedback && (
          <div className="p-4 bg-secondary rounded-lg">
            <p className="text-lg font-medium text-accent animate-pulse">{feedback}</p>
          </div>
        )}
        
        <Button onClick={onRestart} size="lg" className="w-full text-lg py-6 font-bold">
          <RefreshCw className="mr-2 h-6 w-6" />
          Try Again
        </Button>
        
        <div className="w-full pt-4">
          {/* <AdPlaceholder /> */}
        </div>
      </CardContent>
    </Card>
  );
}
