'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { generateNearMissFeedback } from '@/ai/flows/near-miss-feedback';
import { useSound } from '@/hooks/use-sound';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

import ScoreDisplay from './ScoreDisplay';
import SoundToggle from './SoundToggle';
import InteractiveElement from './InteractiveElement';
import GameOverScreen from './GameOverScreen';
import DifficultySelector from './DifficultySelector';

// --- Game Constants ---
type Difficulty = 'easy' | 'medium' | 'hard';

const DIFFICULTY_SETTINGS: Record<
  Difficulty,
  {
    MIN_WAIT_MS: number;
    MAX_WAIT_MS: number;
    SUCCESS_WINDOW_MS: number;
    NEAR_MISS_WINDOW_MS: number;
  }
> = {
  easy: {
    MIN_WAIT_MS: 1500,
    MAX_WAIT_MS: 3500,
    SUCCESS_WINDOW_MS: 400,
    NEAR_MISS_WINDOW_MS: 450,
  },
  medium: {
    MIN_WAIT_MS: 1000,
    MAX_WAIT_MS: 3000,
    SUCCESS_WINDOW_MS: 250,
    NEAR_MISS_WINDOW_MS: 300,
  },
  hard: {
    MIN_WAIT_MS: 500,
    MAX_WAIT_MS: 2000,
    SUCCESS_WINDOW_MS: 150,
    NEAR_MISS_WINDOW_MS: 200,
  },
};

/**
 * Represents the different states of the game logic.
 * - `idle`: The game is waiting to start.
 * - `waiting`: The player has started, and the game is waiting for a random time before becoming ready.
 * - `ready`: The game is ready for the player to tap.
 * - `failure`: The player has tapped too early, too late, or missed the tap window.
 */
type GameState = 'idle' | 'waiting' | 'ready' | 'failure';
type StreakTier = 'none' | 'low' | 'medium' | 'high';

/**
 * The main component that orchestrates the entire reflex game. It manages game state,
 * scoring, user interactions, and audio feedback.
 */
export default function GameContainer() {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [currentStreak, setCurrentStreak] = useState(0);
  const [lastStreak, setLastStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  const { playSuccess, playFailure } = useSound();
  const { toast } = useToast();

  // Refs to hold timeout IDs to ensure they can be cleared correctly across re-renders.
  const gameLoopTimeoutRef = useRef<NodeJS.Timeout>();
  const readyWindowTimeoutRef = useRef<NodeJS.Timeout>();
  // Ref to hold the timestamp when the game will be ready, to check for early taps.
  const timingRef = useRef<{ readyTimestamp: number | null }>({ readyTimestamp: null });

  // Load state from localStorage on mount (client-side only) to persist best score and mute setting.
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
    const storedDifficulty = localStorage.getItem('difficulty');
    if (storedDifficulty) {
      setDifficulty(storedDifficulty as Difficulty);
    }
  }, []);

  // Effect to clean up timeouts when the component unmounts to prevent memory leaks.
  useEffect(() => {
    return () => {
      if (gameLoopTimeoutRef.current) clearTimeout(gameLoopTimeoutRef.current);
      if (readyWindowTimeoutRef.current) clearTimeout(readyWindowTimeoutRef.current);
    };
  }, []);

  /**
   * Toggles the sound on or off and persists the setting to localStorage.
   */
  const handleMuteToggle = () => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    if (isMounted) {
      localStorage.setItem('isMuted', JSON.stringify(newMutedState));
    }
  };

  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    setDifficulty(newDifficulty);
    if (isMounted) {
      localStorage.setItem('difficulty', newDifficulty);
    }
    // If the game is in progress, changing difficulty resets it.
    if (gameState !== 'idle' && gameState !== 'failure') {
      if (gameLoopTimeoutRef.current) clearTimeout(gameLoopTimeoutRef.current);
      if (readyWindowTimeoutRef.current) clearTimeout(readyWindowTimeoutRef.current);
      setGameState('idle');
      setCurrentStreak(0);
    }
  };

  /**
   * Handles the game failure logic. This is triggered by tapping too early, too late, or not at all.
   * @param {number | null} nearMissCloseness - A value from 0 to 1 indicating how close the player was to a successful tap. If null, it was not a near miss.
   */
  const handleFailure = useCallback(
    async (nearMissCloseness: number | null) => {
      if (gameState === 'failure') return; // Prevent multiple failure calls
      if (!isMuted) playFailure();
      setGameState('failure');
      setLastStreak(currentStreak);

      // Clear any pending game timeouts.
      if (gameLoopTimeoutRef.current) clearTimeout(gameLoopTimeoutRef.current);
      if (readyWindowTimeoutRef.current) clearTimeout(readyWindowTimeoutRef.current);

      // Provide encouraging AI-generated feedback for near misses.
      if (nearMissCloseness !== null && nearMissCloseness > 0) {
        setFeedback('Almost!'); // Optimistic UI for immediate feedback
        try {
          const result = await generateNearMissFeedback({ closeness: nearMissCloseness });
          setFeedback(result.feedback);
        } catch (error) {
          console.error('AI feedback generation failed:', error);
          setFeedback('So close!'); // Fallback feedback on error
          toast({
            title: 'AI Error',
            description: 'Could not generate feedback.',
            variant: 'destructive',
          });
        }
      } else {
        setFeedback(null); // No feedback for clear misses or slow taps.
      }
    },
    [isMuted, playFailure, toast, currentStreak, gameState]
  );

  /**
   * Starts a new round of the game. Sets a random timeout for the 'ready' state.
   * The wait time decreases as the streak increases, making the game faster.
   */
  const startGame = useCallback(() => {
    setFeedback(null);
    setGameState('waiting');
    const { MIN_WAIT_MS, MAX_WAIT_MS, SUCCESS_WINDOW_MS } =
      DIFFICULTY_SETTINGS[difficulty];

    // --- Engaging Element: Speed Increase ---
    // Reduce the max wait time based on the current streak, capping at a 75% reduction.
    // The speed only starts increasing after a streak of 2 to give players a chance to warm up.
    const speedReduction =
      currentStreak > 2 ? Math.min(0.75, (currentStreak - 2) * 0.025) : 0;
    const dynamicMaxWait = MAX_WAIT_MS * (1 - speedReduction);
    const dynamicMinWait = Math.max(200, MIN_WAIT_MS * (1 - speedReduction));

    const waitTime =
      dynamicMinWait + Math.random() * (dynamicMaxWait - dynamicMinWait);
    timingRef.current.readyTimestamp = Date.now() + waitTime;

    gameLoopTimeoutRef.current = setTimeout(() => {
      setGameState('ready');
      // If the player doesn't tap within the success window, it's a failure.
      readyWindowTimeoutRef.current = setTimeout(() => {
        handleFailure(null); // Failure due to being too slow.
      }, SUCCESS_WINDOW_MS);
    }, waitTime);
  }, [handleFailure, difficulty, currentStreak]);

  /**
   * Handles the game success logic when the player taps at the right time.
   */
  const handleSuccess = useCallback(() => {
    if (!isMuted) playSuccess();
    if (readyWindowTimeoutRef.current) clearTimeout(readyWindowTimeoutRef.current);

    const newStreak = currentStreak + 1;
    setCurrentStreak(newStreak);

    if (newStreak > bestStreak) {
      setBestStreak(newStreak);
      if (isMounted) {
        localStorage.setItem('bestStreak', newStreak.toString());
      }
    }

    startGame();
  }, [currentStreak, bestStreak, isMuted, playSuccess, isMounted, startGame]);

  /**
   * Restarts the game from a score of 0.
   */
  const handleRestart = () => {
    setCurrentStreak(0);
    setLastStreak(0);
    startGame();
  };

  /**
   * The main interaction handler for the game, triggered by tapping the central element.
   * The logic depends on the current gameState.
   */
  const handleTap = () => {
    const now = Date.now();
    switch (gameState) {
      case 'idle':
      case 'failure':
        handleRestart(); // Start the game for the first time or after a failure.
        break;
      case 'waiting':
        // Tapped too early.
        const { NEAR_MISS_WINDOW_MS } = DIFFICULTY_SETTINGS[difficulty];
        const timeUntilReady = timingRef.current.readyTimestamp
          ? timingRef.current.readyTimestamp - now
          : Infinity;
        let closeness = null;
        if (timeUntilReady < NEAR_MISS_WINDOW_MS) {
          // If within the near-miss window, calculate how close.
          closeness = 1 - timeUntilReady / NEAR_MISS_WINDOW_MS;
        }
        handleFailure(closeness);
        break;
      case 'ready':
        // Success! Tapped within the correct window.
        handleSuccess();
        break;
    }
  };

  const getStreakTier = (): StreakTier => {
    if (gameState !== 'waiting' && gameState !== 'ready') return 'none';
    if (currentStreak > 15) return 'high';
    if (currentStreak > 7) return 'medium';
    if (currentStreak > 2) return 'low';
    return 'none';
  };
  
  const streakTier = getStreakTier();

  // Avoid rendering until the component is mounted to prevent hydration mismatches with localStorage.
  if (!isMounted) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
        <p className="animate-pulse font-medium text-lg">Loading Game...</p>
      </main>
    );
  }

  return (
    <main
      className={cn(
        'flex min-h-screen flex-col items-center p-4 sm:p-8 overflow-hidden transition-colors duration-1000',
        {
          'bg-background': streakTier === 'none',
          'bg-gradient-radial from-primary/10 to-background animate-pulse-slow': streakTier === 'low',
          'bg-gradient-radial from-primary/20 to-background animate-pulse-medium': streakTier === 'medium',
          'bg-gradient-radial from-accent/20 via-primary/10 to-background animate-pulse-fast': streakTier === 'high',
        }
      )}
    >
      <div className="flex h-full w-full max-w-lg flex-grow flex-col items-center justify-between space-y-8 p-4 z-10">
        <div className="flex w-full items-center justify-between">
          <h1 className="text-4xl font-bold tracking-tighter text-primary sm:text-5xl">
            ReflexTap
          </h1>
          <SoundToggle isMuted={isMuted} onToggle={handleMuteToggle} />
        </div>

        <ScoreDisplay currentStreak={currentStreak} bestStreak={bestStreak} />

        <div className="flex w-full flex-grow items-center justify-center">
          {gameState === 'failure' ? (
            <GameOverScreen
              feedback={feedback}
              score={lastStreak}
              bestScore={bestStreak}
              onRestart={handleRestart}
            />
          ) : (
            <InteractiveElement
              gameState={gameState}
              onClick={handleTap}
              streak={currentStreak}
            >
              {getButtonText(gameState)}
            </InteractiveElement>
          )}
        </div>

        <div className="h-16">
          {gameState === 'idle' || gameState === 'failure' ? (
            <DifficultySelector
              currentDifficulty={difficulty}
              onDifficultyChange={handleDifficultyChange}
            />
          ) : null}
        </div>
      </div>
    </main>
  );
}

// A helper function to get the text for the button based on the game state
function getButtonText(gameState: GameState) {
  switch (gameState) {
    case 'idle':
    case 'failure':
      return 'START';
    case 'waiting':
      return '...';
    case 'ready':
      return 'TAP!';
    default:
      return '...';
  }
}
