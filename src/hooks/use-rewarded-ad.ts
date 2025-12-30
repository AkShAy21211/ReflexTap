
'use client';

import { useState, useEffect, useCallback } from 'react';

/**
 * Represents the states of a rewarded ad.
 * - `idle`: The ad is not loaded.
 * - `loading`: An ad is currently being requested.
 * - `loaded`: An ad has been successfully loaded and is ready to be shown.
 * - `error`: An error occurred while loading the ad.
 * - `rewarded`: The user has completed watching the ad and the reward should be granted.
 */
export type RewardedAdState = 'idle' | 'loading' | 'loaded' | 'error' | 'rewarded';

/**
 * Props for the useRewardedAd hook.
 */
type UseRewardedAdProps = {
  /** Callback function to be executed when the user earns the reward. */
  onReward: () => void;
};

// --- CONFIGURATION ---
// IMPORTANT: Replace this with your actual ad unit path from Google Ad Manager.
// This is a test ad unit path provided by Google for development.
const AD_UNIT_PATH = '/6355419/web/rewarded/video';

/**
 * A custom hook to manage the lifecycle of a Google Publisher Tag (GPT) rewarded ad.
 * It handles loading, displaying, and listening for events to grant rewards.
 * 
 * @param {UseRewardedAdProps} props - The properties for the hook.
 * @returns An object with the ad state, a function to show the ad, and any error message.
 */
export function useRewardedAd({ onReward }: UseRewardedAdProps) {
  const [adState, setAdState] = useState<RewardedAdState>('idle');
  const [adError, setAdError] = useState<string | null>(null);
  
  // Using a ref to hold the ad slot object to avoid re-declarations across renders.
  const adSlotRef =  useState<google.Gpt.Slot | null>(null);
  const [adSlot, setAdSlot] = adSlotRef;

  const defineAdSlot = useCallback(() => {
    // googletag is a global object from the GPT script.
    if (window.googletag && window.googletag.apiReady) {
      window.googletag.cmd.push(() => {
        const slot = window.googletag.defineOutOfPageSlot(AD_UNIT_PATH, window.googletag.enums.OutOfPageFormat.REWARDED);
        
        if (slot) {
          slot.addService(window.googletag.pubads());
          setAdSlot(slot);
          console.log('Rewarded ad slot defined.');
        } else {
          console.error('Failed to define rewarded ad slot. Check your AD_UNIT_PATH.');
          setAdState('error');
          setAdError('Ad slot misconfigured.');
        }
      });
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || adSlot) return;

    // The GPT API is asynchronous. We push commands to a queue.
    window.googletag = window.googletag || { cmd: [] };
    
    window.googletag.cmd.push(() => {
      // This listener is triggered when a rewarded ad slot finishes playing.
      window.googletag.pubads().addEventListener('rewardedSlotClosed', (event: google.Gpt.RewardedSlotClosedEvent) => {
        if (event.slot === adSlot) {
            console.log('Rewarded ad slot closed.');
            // Redefine the ad slot for the next ad request.
            window.googletag.destroySlots([event.slot]);
            defineAdSlot();
            setAdState('idle');
        }
      });

      // This listener is triggered when the user should be granted the reward.
      window.googletag.pubads().addEventListener('rewardedSlotGranted', (event: google.Gpt.RewardedSlotGrantedEvent) => {
        if (event.slot === adSlot) {
          if (event.reward) {
            console.log(`Reward granted: ${event.reward.amount} ${event.reward.type}`);
            setAdState('rewarded');
            onReward();
          } else {
            console.log('Reward not granted.');
          }
        }
      });

      // This listener is triggered when an ad fails to load.
      window.googletag.pubads().addEventListener('slotRenderEnded', (event: google.Gpt.SlotRenderEndedEvent) => {
        if (event.slot === adSlot && event.isEmpty) {
          console.error('Rewarded ad failed to load. No ad available to show.');
          setAdState('error');
          setAdError('No ad available.');
        } else if (event.slot === adSlot) {
            console.log('Rewarded ad loaded successfully.');
            setAdState('loaded');
        }
      });

      window.googletag.enableServices();
    });

    defineAdSlot();

    // Cleanup function to destroy the ad slot when the component unmounts.
    return () => {
        if(adSlot) {
            window.googletag.cmd.push(() => {
                window.googletag.destroySlots([adSlot]);
            });
        }
    }
  }, [defineAdSlot, onReward, adSlot]);

  /**
   * Triggers the display of the loaded rewarded ad.
   */
  const showAd = useCallback(() => {
    if (adSlot && adState === 'loaded') {
      window.googletag.cmd.push(() => {
        window.googletag.display(adSlot);
      });
    } else if (adState !== 'loading') { // Not loaded or already loading
        setAdState('loading');
        setAdError(null);
        window.googletag.cmd.push(() => {
            window.googletag.pubads().refresh([adSlot]);
        });
    }
  }, [adSlot, adState]);

  return { adState, showAd, adError };
}
