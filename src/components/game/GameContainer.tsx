
"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { generateNearMissFeedback } from '@/ai/flows/near-miss-feedback';
import { useSound } from '@/hooks/use-sound';
import { useToast } from "@/hooks/use-toast";

import ScoreDisplay from './ScoreDisplay';
import SoundToggle from './SoundToggle';
import InteractiveElement from './InteractiveElement';
import GameOverScreen from './GameOverScreen';

// Game logic: Constants for timing to control difficulty.
const MIN_WAIT_MS = 1000;
const MAX_WAIT_MS = 3000;
const SUCCESS_WINDOW_MS = 250;
const NEAR_MISS_WINDOW_MS = 300;

type GameState = 'idle' | 'waiting' | 'ready' | 'failure';

export default function GameContainer() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [currentStreak, setCurrentStreak] = useState(0);
  const [lastStreak, setLastStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  
  const { playSuccess, playFailure, playResume } = useSound();
  const { toast } = useToast();

  const gameLoopTimeoutRef = useRef<NodeJS.Timeout>();
  const readyWindowTimeoutRef = useRef<NodeJS.Timeout>();
  const timingRef = useRef<{ readyTimestamp: number | null }>({ readyTimestamp: null });

  // Load state from localStorage on mount (client-side only)
  useEffect(() => {
    setIsMounted(true);
    const storedBest = localStorage.getItem('bestStreak');
    if (storedBest) {
      setBestStreak(parseInt(storedBest, 10));
    }
    const storedMute = localStorage.getItem('isMuted');
    if (storedMute) {
      setIsMuted(JSON.parse(storedMute));
    }
  }, []);

  // Clear timeouts on unmount
  useEffect(() => {
    return () => {
      if (gameLoopTimeoutRef.current) clearTimeout(gameLoopTimeoutRef.current);
      if (readyWindowTimeoutRef.current) clearTimeout(readyWindowTimeoutRef.current);
    };
  }, []);

  const handleMuteToggle = () => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    if(isMounted) {
      localStorage.setItem('isMuted', JSON.stringify(newMutedState));
    }
  };

  const handleFailure = useCallback(async (nearMissCloseness: number | null) => {
    if (!isMuted) playFailure();
    setGameState('failure');
    setLastStreak(currentStreak);
    if (isMounted) {
      localStorage.setItem('lastStreak', currentStreak.toString());
    }

    if (gameLoopTimeoutRef.current) clearTimeout(gameLoopTimeoutRef.current);
    if (readyWindowTimeoutRef.current) clearTimeout(readyWindowTimeoutRef.current);

    // Emotional design choice: Provide near-miss feedback using GenAI
    if (nearMissCloseness !== null && nearMissCloseness > 0) {
      setFeedback("Almost!"); // Optimistic UI
      try {
        const result = await generateNearMissFeedback({ closeness: nearMissCloseness });
        setFeedback(result.feedback);
      } catch (error) {
        console.error("AI feedback generation failed:", error);
        setFeedback("So close!"); // Fallback feedback
        toast({
          title: "AI Error",
          description: "Could not generate feedback.",
          variant: "destructive"
        })
      }
    } else {
        setFeedback(null); // No feedback for clear misses
    }

  }, [isMuted, playFailure, toast, currentStreak, isMounted]);
  
  const startGame = useCallback(() => {
    setFeedback(null);
    setGameState('waiting');
    const waitTime = MIN_WAIT_MS + Math.random() * (MAX_WAIT_MS - MIN_WAIT_MS);
    timingRef.current.readyTimestamp = Date.now() + waitTime;

    gameLoopTimeoutRef.current = setTimeout(() => {
      setGameState('ready');
      // Game logic: If player doesn't tap within the success window, it's a failure.
      readyWindowTimeoutRef.current = setTimeout(() => {
        handleFailure(null); // Failure due to being too slow
      }, SUCCESS_WINDOW_MS);
    }, waitTime);
  }, [handleFailure]);
  
  const handleSuccess = useCallback(() => {
    if (!isMuted) playSuccess();
    if (readyWindowTimeoutRef.current) clearTimeout(readyWindowTimeoutRef.current);

    const newStreak = currentStreak + 1;
    setCurrentStreak(newStreak);
    
    if (newStreak > bestStreak) {
      setBestStreak(newStreak);
      if(isMounted) {
        localStorage.setItem('bestStreak', newStreak.toString());
      }
    }
    
    // Immediately start the next round for that "one more try" feeling
    startGame();
  }, [currentStreak, bestStreak, isMuted, playSuccess, isMounted, startGame]);

  const handleRestart = () => {
    setCurrentStreak(0);
    setLastStreak(0);
    if (isMounted) {
        localStorage.removeItem('lastStreak');
    }
    startGame();
  };

  const handleResume = () => {
    // In a real app, you would show an ad here.
    // For this demo, we'll just simulate it with a toast and a delay.
    if (!isMuted) playResume();
    toast({
        title: "Ad Finished",
        description: "Your game will now resume.",
    });

    const storedLastStreak = localStorage.getItem('lastStreak');
    const streakToResume = storedLastStreak ? parseInt(storedLastStreak, 10) : lastStreak;
    
    setCurrentStreak(streakToResume);
    setTimeout(() => {
        startGame();
    }, 500); // Small delay to let the user read the toast
  };

  const handleTap = () => {
    const now = Date.now();
    switch (gameState) {
      case 'idle':
        handleRestart();
        break;
      case 'failure':
        // Clicks on the game over screen are handled by its buttons
        break;
      case 'waiting':
        // Game logic: Tapped too early.
        const timeUntilReady = timingRef.current.readyTimestamp ? timingRef.current.readyTimestamp - now : Infinity;
        let closeness = null;
        if (timeUntilReady < NEAR_MISS_WINDOW_MS) {
          closeness = 1 - (timeUntilReady / NEAR_MISS_WINDOW_MS);
        }
        handleFailure(closeness);
        break;
      case 'ready':
        // Game logic: Success! Tapped within the window.
        handleSuccess();
        break;
    }
  };

  const getButtonText = () => {
    switch (gameState) {
      case 'idle': return 'START';
      case 'waiting': return '...';
      case 'ready': return 'TAP!';
      default: return '...';
    }
  };

  if (!isMounted) {
    return <div className="h-96 w-full flex items-center justify-center"><p className="animate-pulse font-medium text-lg">Loading Game...</p></div>;
  }
  
  return (
    <div className="flex flex-col items-center justify-between w-full h-full max-w-lg p-4 space-y-8 flex-grow">
      <div className="flex justify-between items-center w-full">
        <h1 className="text-4xl sm:text-5xl font-bold text-primary tracking-tighter">ReflexTap</h1>
        <SoundToggle isMuted={isMuted} onToggle={handleMuteToggle} />
      </div>

      <ScoreDisplay currentStreak={currentStreak} bestStreak={bestStreak} />

      <div className="flex-grow flex items-center justify-center w-full">
        {gameState === 'failure' ? (
          <GameOverScreen
            feedback={feedback}
            score={lastStreak}
            bestScore={bestStreak}
            onRestart={handleRestart}
            onResume={handleResume}
          />
        ) : (
          <InteractiveElement gameState={gameState} onClick={handleTap}>
            {getButtonText()}
          </InteractiveElement>
        )}
      </div>
      
      <div className="h-16" /> {/* Spacer for bottom */}
    </div>
  );
}
