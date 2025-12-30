
"use client";

import { useState, useEffect, useCallback } from 'react';
import * as Tone from 'tone';

/**
 * A custom hook to manage and play audio effects for the game using Tone.js.
 * This hook initializes audio on the client side to avoid SSR issues and provides
 * functions to play sounds for different game events.
 * 
 * @returns An object containing functions to play success, failure, and resume sounds.
 */
export function useSound() {
  const [synths, setSynths] = useState<{
    success: Tone.Synth;
    failure: Tone.Synth;
    resume: Tone.PolySynth;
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
    
    const resumeSynth = new Tone.PolySynth(Tone.Synth, {
      envelope: { attack: 0.02, decay: 0.1, sustain: 0.3, release: 0.5 },
    }).toDestination();

    setSynths({ success: successSynth, failure: failureSynth, resume: resumeSynth });

    // Clean up synths on unmount to prevent memory leaks.
    return () => {
      successSynth.dispose();
      failureSynth.dispose();
      resumeSynth.dispose();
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
  
  /**
   * Plays a hopeful, ascending chime for resuming the game.
   * This sound is designed to feel positive and rewarding.
   */
  const playResume = useCallback(() => {
    if (synths) {
      if (Tone.context.state !== 'running') {
        Tone.start();
      }
      const now = Tone.now();
      synths.resume.triggerAttackRelease(['E5', 'G5', 'C6'], '4n', now);
    }
  }, [synths]);

  return { playSuccess, playFailure, playResume };
}
