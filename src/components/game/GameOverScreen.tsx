'use client';

import { RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AdPlaceholder from '../AdPlaceholder';
import ReactConfetti from 'react-confetti';
import { useState, useEffect } from 'react';
import { Badge } from '../ui/badge';

type GameOverScreenProps = {
  /** AI-generated feedback for near-misses, or null. */
  feedback: string | null;
  /** The score the player achieved in the last round. */
  score: number;
  /** The player's all-time best score. */
  bestScore: number;
  /** Whether the last score was a new best score. */
  isNewBestScore: boolean;
  /** Function to call when the player wants to restart the game from zero. */
  onRestart: () => void;
};

// A simple hook to get window dimensions, needed for the confetti effect.
const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState<{
    width: number | undefined;
    height: number | undefined;
  }>({
    width: undefined,
    height: undefined,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener("resize", handleResize);
    handleResize(); // Call once to set initial size

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return windowSize;
}

/**
 * The screen displayed when the game ends. It shows the final score, feedback,
 * and provides an option to restart the game. It also contains a placeholder for a display ad.
 */
export default function GameOverScreen({ feedback, score, bestScore, isNewBestScore, onRestart }: GameOverScreenProps) {
  const { width, height } = useWindowSize();
  
  return (
    <>
      {isNewBestScore && width && height && (
        <ReactConfetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={300}
        />
      )}
      <Card className="w-full max-w-sm text-center animate-in fade-in zoom-in-95 animate-shake border-destructive/50 bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-5xl font-bold tracking-tighter">
            Game Over
          </CardTitle>
          <CardDescription>
            {isNewBestScore ? (
              <span className="flex flex-col items-center gap-2">
                <Badge variant="default" className="text-base bg-accent text-accent-foreground animate-pulse">New Best Score!</Badge>
                <span>You set a new high score of {score}!</span>
              </span>
            ) : (
              `Your final score was ${score}.`
            )}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {feedback && !isNewBestScore && (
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
    </>
  );
}
