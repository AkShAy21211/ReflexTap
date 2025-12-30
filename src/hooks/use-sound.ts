"use client";

import { useState, useEffect, useCallback } from 'react';
import * as Tone from 'tone';

// This hook initializes audio on the client side to avoid SSR issues.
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

    return () => {
      // Clean up synths on unmount
      successSynth.dispose();
      failureSynth.dispose();
    };
  }, []);

  // Emotional design choice: A quick, pleasant tone for success to create a dopamine hit.
  const playSuccess = useCallback(() => {
    if (synths) {
      if (Tone.context.state !== 'running') {
        Tone.start();
      }
      synths.success.triggerAttackRelease('C5', '8n');
    }
  }, [synths]);

  // Emotional design choice: A short, dissonant buzz for failure to enhance the 'near-miss' feeling.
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
