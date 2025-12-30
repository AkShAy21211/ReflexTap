
"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import { generateNearMissFeedback } from '@/ai/flows/near-miss-feedback';
import { useSound } from '@/hooks/use-sound';
import { useToast } from "@/hooks/use-toast";

import ScoreDisplay from './ScoreDisplay';
import SoundToggle from './SoundToggle';
import InteractiveElement from './InteractiveElement';
import GameOverScreen from './GameOverScreen';

// --- Game Constants ---
/** Minimum time to wait before the 'ready' state, in milliseconds. */
const MIN_WAIT_MS = 1000;
/** Maximum time to wait before the 'ready' state, in milliseconds. */
const MAX_WAIT_MS = 3000;
/** The time window for a successful tap after the state becomes 'ready', in milliseconds. */
const SUCCESS_WINDOW_MS = 250;
/** The time window before the 'ready' state where a tap is considered a "near miss", in milliseconds. */
const NEAR_MISS_WINDOW_MS = 300;
/** How long to simulate an ad playing for, in milliseconds. */
const AD_SIMULATION_DURATION_MS = 3000;


/**
 * Represents the different states of the game logic.
 * - `idle`: The game is waiting to start.
 * - `waiting`: The player has started, and the game is waiting for a random time before becoming ready.
 * - `ready`: The game is ready for the player to tap.
 * - `failure`: The player has tapped too early, too late, or missed the tap window.
 * - `ad-playing`: The user has opted to "watch an ad" to resume their game.
 */
type GameState = 'idle' | 'waiting' | 'ready' | 'failure' | 'ad-playing';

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
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  
  const { playSuccess, playFailure, playResume } = useSound();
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
    if(isMounted) {
      localStorage.setItem('isMuted', JSON.stringify(newMutedState));
    }
  };

  /**
   * Handles the game failure logic. This is triggered by tapping too early, too late, or not at all.
   * @param {number | null} nearMissCloseness - A value from 0 to 1 indicating how close the player was to a successful tap. If null, it was not a near miss.
   */
  const handleFailure = useCallback(async (nearMissCloseness: number | null) => {
    if (gameState === 'failure') return; // Prevent multiple failure calls
    if (!isMuted) playFailure();
    setGameState('failure');
    setLastStreak(currentStreak);
    if (isMounted) {
      // Save the last streak to localStorage so it can be resumed.
      localStorage.setItem('lastStreak', currentStreak.toString());
    }

    // Clear any pending game timeouts.
    if (gameLoopTimeoutRef.current) clearTimeout(gameLoopTimeoutRef.current);
    if (readyWindowTimeoutRef.current) clearTimeout(readyWindowTimeoutRef.current);

    // Emotional design: Provide encouraging AI-generated feedback for near misses.
    if (nearMissCloseness !== null && nearMissCloseness > 0) {
      setFeedback("Almost!"); // Optimistic UI for immediate feedback
      try {
        const result = await generateNearMissFeedback({ closeness: nearMissCloseness });
        setFeedback(result.feedback);
      } catch (error) {
        console.error("AI feedback generation failed:", error);
        setFeedback("So close!"); // Fallback feedback on error
        toast({
          title: "AI Error",
          description: "Could not generate feedback.",
          variant: "destructive"
        })
      }
    } else {
        setFeedback(null); // No feedback for clear misses or slow taps.
    }

  }, [isMuted, playFailure, toast, currentStreak, isMounted, gameState]);
  
  /**
   * Starts a new round of the game. Sets a random timeout for the 'ready' state.
   */
  const startGame = useCallback(() => {
    setFeedback(null);
    setGameState('waiting');
    const waitTime = MIN_WAIT_MS + Math.random() * (MAX_WAIT_MS - MIN_WAIT_MS);
    timingRef.current.readyTimestamp = Date.now() + waitTime;

    gameLoopTimeoutRef.current = setTimeout(() => {
      setGameState('ready');
      // If the player doesn't tap within the success window, it's a failure.
      readyWindowTimeoutRef.current = setTimeout(() => {
        handleFailure(null); // Failure due to being too slow.
      }, SUCCESS_WINDOW_MS);
    }, waitTime);
  }, [handleFailure]);
  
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
      if(isMounted) {
        localStorage.setItem('bestStreak', newStreak.toString());
      }
    }
    
    // Immediately start the next round for that addictive "one more try" feeling.
    startGame();
  }, [currentStreak, bestStreak, isMuted, playSuccess, isMounted, startGame]);

  /**
   * Restarts the game from a score of 0.
   */
  const handleRestart = () => {
    setCurrentStreak(0);
    setLastStreak(0);
    if (isMounted) {
        localStorage.removeItem('lastStreak');
    }
    startGame();
  };

  /**
   * Simulates watching an ad and then resumes the game from the last score.
   */
  const handleResume = () => {
    setGameState('ad-playing'); // Switch to ad state
    
    // In a real app, you would trigger the ad SDK here.
    // We simulate the ad playing with a timeout.
    setTimeout(() => {
      if (!isMuted) playResume();
      toast({
          title: "Ad Finished",
          description: "Your game will now resume.",
      });

      const storedLastStreak = localStorage.getItem('lastStreak');
      const streakToResume = storedLastStreak ? parseInt(storedLastStreak, 10) : lastStreak;
      
      setCurrentStreak(streakToResume);
      
      // Short delay before starting the next round to let the user get ready.
      setTimeout(() => {
          startGame();
      }, 500);
    }, AD_SIMULATION_DURATION_MS);
  };


  /**
   * The main interaction handler for the game, triggered by tapping the central element.
   * The logic depends on the current gameState.
   */
  const handleTap = () => {
    const now = Date.now();
    switch (gameState) {
      case 'idle':
        handleRestart(); // Start the game for the first time.
        break;
      case 'failure':
      case 'ad-playing':
        // Clicks on the game over screen are handled by its own buttons, so do nothing here.
        break;
      case 'waiting':
        // Tapped too early.
        const timeUntilReady = timingRef.current.readyTimestamp ? timingRef.current.readyTimestamp - now : Infinity;
        let closeness = null;
        if (timeUntilReady < NEAR_MISS_WINDOW_MS) {
          // If within the near-miss window, calculate how close.
          closeness = 1 - (timeUntilReady / NEAR_MISS_WINDOW_MS);
        }
        handleFailure(closeness);
        break;
      case 'ready':
        // Success! Tapped within the correct window.
        handleSuccess();
        break;
    }
  };

  /**
   * Determines the text to display on the interactive element based on the game state.
   */
  const getButtonText = () => {
    switch (gameState) {
      case 'idle': return 'START';
      case 'waiting': return '...';
      case 'ready': return 'TAP!';
      default: return '...';
    }
  };

  // Avoid rendering until the component is mounted to prevent hydration mismatches with localStorage.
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
        {gameState === 'failure' || gameState === 'ad-playing' ? (
          <GameOverScreen
            feedback={feedback}
            score={lastStreak}
            bestScore={bestStreak}
            onRestart={handleRestart}
            onResume={handleResume}
            isAdPlaying={gameState === 'ad-playing'}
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
