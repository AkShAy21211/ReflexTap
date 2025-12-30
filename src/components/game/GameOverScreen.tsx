
import { RefreshCw, Play, Film } from 'lucide-react';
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
  /** Function to call when the player wants to resume from their last score after watching an ad. */
  onResume: () => void;
};

/**
 * The screen displayed when the game ends. It shows the final score, feedback,
 * and provides options to restart or resume the game.
 */
export default function GameOverScreen({ feedback, score, bestScore, onRestart, onResume }: GameOverScreenProps) {
  return (
    <Card className="w-full max-w-sm text-center animate-in fade-in zoom-in-95 animate-shake border-destructive/50">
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
        
        {/* Only show the "Resume" button if the player scored at least one point. */}
        {score > 0 && (
          <Button onClick={onResume} size="lg" className="w-full text-lg py-8 bg-green-600 hover:bg-green-700 font-bold">
            <Film className="mr-2 h-6 w-6" />
            Watch Ad to Resume
          </Button>
        )}

        <Button onClick={onRestart} size="lg" variant={score > 0 ? "secondary" : "default"} className="w-full text-lg py-6 font-bold">
          <RefreshCw className="mr-2 h-6 w-6" />
          {score > 0 ? 'Restart Game' : 'Try Again'}
        </Button>
        
        <div className="w-full pt-4">
          <AdPlaceholder />
        </div>
      </CardContent>
    </Card>
  );
}
