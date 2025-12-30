"use client";

import { useState, useEffect, useCallback } from 'react';
import * as Tone from 'tone';

/**
 * A custom hook to manage and play audio effects for the game using Tone.js.
 * This hook initializes audio on the client side to avoid SSR issues and provides
 * functions to play sounds for different game events.
 * 
 * @returns An object containing functions to play success and failure sounds.
 */
export function useSound() {
  const [synths, setSynths] = useState<{
    success: Tone.Synth;
    failure: Tone.Synth;
  } | null>(null);

  useEffect(() => {
    // Tone.js can only be used on the client.
    // We initialize the synths here and store them in state.
    const successSynth = new Tone.Synth({
      oscillator: { type: 'sine' },
      envelope: { attack: 0.01, decay: 0.2, sustain: 0.1, release: 0.1 },
    }).toDestination();

    const failureSynth = new Tone.Synth({
      oscillator: { type: 'square' },
      envelope: { attack: 0.01, decay: 0.3, sustain: 0, release: 0.1 },
    }).toDestination();
    
    setSynths({ success: successSynth, failure: failureSynth });

    // Clean up synths on unmount to prevent memory leaks.
    return () => {
      successSynth.dispose();
      failureSynth.dispose();
    };
  }, []);

  /**
   * Plays a quick, pleasant tone for a successful tap.
   * This is an emotional design choice to create a satisfying dopamine hit.
   */
  const playSuccess = useCallback(() => {
    if (synths) {
      if (Tone.context.state !== 'running') {
        Tone.start(); // Required to start audio context in some browsers.
      }
      synths.success.triggerAttackRelease('C5', '8n');
    }
  }, [synths]);

  /**
   * Plays a short, dissonant buzz for failure.
   * This enhances the 'near-miss' feeling and provides clear negative feedback.
   */
  const playFailure = useCallback(() => {
    if (synths) {
      if (Tone.context.state !== 'running') {
        Tone.start();
      }
      synths.failure.triggerAttackRelease('C3', '8n');
    }
  }, [synths]);

  return { playSuccess, playFailure };
}
