'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { generateNearMissFeedback } from '@/ai/flows/near-miss-feedback';
import { useSound } from '@/hooks/use-sound';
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
    SUCCESS_WINDOW_MS: 450,
    NEAR_MISS_WINDOW_MS: 500,
  },
  medium: {
    MIN_WAIT_MS: 1000,
    MAX_WAIT_MS: 3000,
    SUCCESS_WINDOW_MS: 400,
    NEAR_MISS_WINDOW_MS: 450,
  },
  hard: {
    MIN_WAIT_MS: 500,
    MAX_WAIT_MS: 2000,
    SUCCESS_WINDOW_MS: 350,
    NEAR_MISS_WINDOW_MS: 400,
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

  const readyWindowTimeoutRef = useRef<NodeJS.Timeout>();
  // Ref to hold the timestamp when the game will be ready, to check for early taps.
  const timingRef = useRef<{ readyTimestamp: number | null }>({ readyTimestamp: null });

  // Ref to prevent rapid double-taps
  const cooldownRef = useRef(false);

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
      if (readyWindowTimeoutRef.current) clearTimeout(readyWindowTimeoutRef.current);
      setGameState('idle');
      setCurrentStreak(0);
      timingRef.current.readyTimestamp = null;
    }
  };

  /**
   * Handles the game failure logic. This is triggered by tapping too early, too late, or not at all.
   * @param {number | null} nearMissCloseness - A value from 0 to 1 indicating how close the player was to a successful tap. If null, it was not a near miss.
   */
  const handleFailure = useCallback(
    async (nearMissCloseness: number | null) => {
      if (gameState === 'failure') return; // Prevent multiple failure calls
      
      // Clear any pending game timeouts.
      if (readyWindowTimeoutRef.current) clearTimeout(readyWindowTimeoutRef.current);
      timingRef.current.readyTimestamp = null;
      
      setGameState('failure');
      setLastStreak(currentStreak);
      
      if (!isMuted) playFailure();
      
      // Provide encouraging AI-generated feedback for near misses.
      if (nearMissCloseness !== null && nearMissCloseness > 0) {
        setFeedback('Almost!'); // Optimistic UI for immediate feedback
        try {
          const result = await generateNearMissFeedback({ closeness: nearMissCloseness });
          setFeedback(result.feedback);
        } catch (error) {
          console.error('AI feedback generation failed:', error);
          setFeedback('So close!'); // Fallback feedback on error
        }
      } else {
        setFeedback(null); // No feedback for clear misses or slow taps.
      }
      
      // Reset cooldown after a short delay
      setTimeout(() => {
        cooldownRef.current = false;
      }, 300);
    },
    [isMuted, playFailure, currentStreak, gameState]
  );

  /**
   * Starts a new round of the game. Sets a random timeout for the 'ready' state.
   */
  const startGame = useCallback(() => {
    setFeedback(null);
    setGameState('waiting');

    const { MIN_WAIT_MS, MAX_WAIT_MS } = DIFFICULTY_SETTINGS[difficulty];
    
    // --- Dynamic Speed Increase ---
    // The game gets faster as the streak increases.
    // This reduction is capped to ensure the game remains humanly possible.
    const speedReduction = Math.min(currentStreak * 25, MAX_WAIT_MS * 0.6);
    const dynamicMaxWait = MAX_WAIT_MS - speedReduction;
    const dynamicMinWait = MIN_WAIT_MS - speedReduction / 2;
    
    const waitTime = Math.max(250, dynamicMinWait + Math.random() * (dynamicMaxWait - dynamicMinWait));

    timingRef.current.readyTimestamp = Date.now() + waitTime;
  }, [difficulty, currentStreak]);

  /**
   * Handles the game success logic when the player taps at the right time.
   */
  const handleSuccess = useCallback(() => {
    if (readyWindowTimeoutRef.current) clearTimeout(readyWindowTimeoutRef.current);
    timingRef.current.readyTimestamp = null;

    const newStreak = currentStreak + 1;
    setCurrentStreak(newStreak);

    if (newStreak > bestStreak) {
      setBestStreak(newStreak);
      if (isMounted) {
        localStorage.setItem('bestStreak', newStreak.toString());
      }
    }

    if (!isMuted) playSuccess();
    
    // Start a new round
    startGame();
    
    // Set a brief cooldown to prevent accidental double-taps
    cooldownRef.current = true;
    setTimeout(() => {
      cooldownRef.current = false;
    }, 150);
  }, [currentStreak, bestStreak, isMuted, playSuccess, isMounted, startGame]);

  /**
   * Resets and starts the game from the beginning.
   */
  const handleRestart = () => {
    if (readyWindowTimeoutRef.current) clearTimeout(readyWindowTimeoutRef.current);
    timingRef.current.readyTimestamp = null;
    
    // A small delay before starting allows the UI to reset.
    setTimeout(() => {
      setCurrentStreak(0);
      setLastStreak(0);
      startGame();
    }, 50);
  };

  /**
   * The main interaction handler for the game, triggered by tapping the central element.
   * The logic depends on the current gameState.
   */
  const handleTap = () => {
    // Prevent rapid double-taps
    if (cooldownRef.current) return;
    
    const now = Date.now();
    const { readyTimestamp } = timingRef.current;
    const { SUCCESS_WINDOW_MS, NEAR_MISS_WINDOW_MS } = DIFFICULTY_SETTINGS[difficulty];

    switch (gameState) {
      case 'idle':
        // On first start, reset streak and begin
        setCurrentStreak(0);
        setLastStreak(0);
        startGame();
        break;
      case 'failure':
        handleRestart();
        break;
      case 'waiting':
      case 'ready': // Both states use the same timing logic
        if (readyTimestamp === null) return; // Should not happen, but a good safeguard.
        
        const timeUntilReady = readyTimestamp - now;

        if (timeUntilReady > SUCCESS_WINDOW_MS) {
           // This is a clear miss (tapped way too early)
           handleFailure(null);
           return;
        }

        // Tap is within the success window (from the start of the window until its end)
        if (now >= readyTimestamp && now <= readyTimestamp + SUCCESS_WINDOW_MS) {
          handleSuccess();
        } 
        // Tap was too early, but let's check if it was a "near miss"
        else if (now < readyTimestamp) {
          let closeness = null;
          if (timeUntilReady < NEAR_MISS_WINDOW_MS) {
            closeness = 1 - timeUntilReady / NEAR_MISS_WINDOW_MS;
          }
          handleFailure(closeness);
        } else {
          // Tap was too late
          handleFailure(null);
        }
        break;
    }
  };

  // Main game loop using requestAnimationFrame for timing accuracy.
  useEffect(() => {
    if (gameState !== 'waiting') return;

    let animationFrameId: number;

    const gameLoop = () => {
      const now = Date.now();
      const { readyTimestamp } = timingRef.current;
      const { SUCCESS_WINDOW_MS } = DIFFICULTY_SETTINGS[difficulty];

      if (readyTimestamp !== null) {
        // We are past the time limit to tap
        if (now > readyTimestamp + SUCCESS_WINDOW_MS) {
          handleFailure(null);
          return;
        }
        
        // The moment it becomes ready
        if (now >= readyTimestamp) {
          // Update the state visually
          setGameState('ready');
        }
      }
      // Continue the loop if still waiting
      animationFrameId = requestAnimationFrame(gameLoop);
    };

    // Start the loop
    animationFrameId = requestAnimationFrame(gameLoop);

    // Cleanup function
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [gameState, difficulty, handleFailure]);

  const getStreakTier = (): StreakTier => {
    if (gameState !== 'waiting' && gameState !== 'ready') return 'none';
    if (currentStreak > 15) return 'high';
    if (currentStreak > 7) return 'medium';
    if (currentStreak > 2) return 'low';
    return 'none';
  };
  
  const streakTier = getStreakTier();

  const derivedGameState =
    gameState === 'waiting' &&
    timingRef.current.readyTimestamp &&
    Date.now() >= timingRef.current.readyTimestamp
      ? 'ready'
      : gameState;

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
          {derivedGameState === 'failure' ? (
            <GameOverScreen
              feedback={feedback}
              score={lastStreak}
              bestScore={bestStreak}
              onRestart={handleRestart}
            />
          ) : (
            <InteractiveElement
              gameState={derivedGameState}
              onClick={handleTap}
              streak={currentStreak}
            >
              {getButtonText(derivedGameState)}
            </InteractiveElement>
          )}
        </div>

        <div className="h-16">
          {derivedGameState === 'idle' || derivedGameState === 'failure' ? (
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
      return 'START';
    case 'failure':
      return 'RESTART';
    case 'waiting':
      return '...';
    case 'ready':
      return 'TAP!';
    default:
      return '...';
  }
}
