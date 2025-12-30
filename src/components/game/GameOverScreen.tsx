import { RefreshCw, Play, Film, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AdPlaceholder from '../AdPlaceholder';
import type { RewardedAdState } from '@/hooks/use-rewarded-ad';

type GameOverScreenProps = {
  /** AI-generated feedback for near-misses, or null. */
  feedback: string | null;
  /** The score the player achieved in the last round. */
  score: number;
  /** The player's all-time best score. */
  bestScore: number;
  /** Function to call when the player wants to restart the game from zero. */
  onRestart: () => void;
  /** Function to call to show the rewarded ad. */
  onResume: () => void;
  /** The current state of the rewarded ad. */
  adState: RewardedAdState;
  /** A message if there was an error with the ad. */
  adError: string | null;
};

/**
 * Renders the appropriate button text and state for the resume button based on the ad state.
 */
const ResumeButtonContent = ({ adState, adError }: { adState: RewardedAdState; adError: string | null }) => {
  switch (adState) {
    case 'loading':
      return (
        <>
          <Loader2 className="mr-2 h-6 w-6 animate-spin" />
          Loading Ad...
        </>
      );
    case 'loaded':
      return (
        <>
          <Play className="mr-2 h-6 w-6" />
          Watch Ad to Resume
        </>
      );
    case 'error':
      return (
         <>
          <AlertCircle className="mr-2 h-6 w-6" />
          {adError || 'Ad Not Available'}
        </>
      );
    default: // 'idle' or 'rewarded'
      return (
        <>
          <Film className="mr-2 h-6 w-6" />
          Watch Ad to Resume
        </>
      );
  }
};


/**
 * The screen displayed when the game ends. It shows the final score, feedback,
 * and provides options to restart or resume the game. It now also handles a
 * state for when an ad is "playing".
 */
export default function GameOverScreen({ feedback, score, bestScore, onRestart, onResume, adState, adError }: GameOverScreenProps) {
  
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
          <Button 
            onClick={onResume} 
            size="lg" 
            className="w-full text-lg py-8 bg-green-600 hover:bg-green-700 font-bold disabled:bg-green-600/50"
            disabled={adState === 'loading' || adState === 'error'}
          >
            <ResumeButtonContent adState={adState} adError={adError} />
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
