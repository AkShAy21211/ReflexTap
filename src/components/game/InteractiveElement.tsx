"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const elementVariants = cva(
  "relative flex items-center justify-center w-48 h-48 sm:w-64 sm:h-64 rounded-full transition-all duration-150 ease-in-out select-none shadow-lg focus:outline-none focus:ring-4 focus:ring-ring focus:ring-offset-4 focus:ring-offset-background",
  {
    variants: {
      gameState: {
        idle: "bg-secondary hover:bg-secondary/80 cursor-pointer",
        waiting: "bg-secondary cursor-pointer", // Pulse animation is handled by style prop
        ready: "bg-accent scale-110 shadow-accent/50 shadow-2xl cursor-pointer",
        failure: "bg-destructive/50 cursor-pointer",
      },
    },
    defaultVariants: {
      gameState: "idle",
    },
  }
);

interface InteractiveElementProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof elementVariants> {
  gameState: 'idle' | 'waiting' | 'ready' | 'failure';
  streak?: number;
  successWindowMs?: number;
  children: React.ReactNode;
}

export default function InteractiveElement({ gameState, className, children, streak = 0, successWindowMs = 400, ...props }: InteractiveElementProps) {  
  // --- Engaging Element: Dynamic Pulse ---
  // The background pulse gets faster as the streak increases.
  const bgPulseAnimationDuration = Math.max(0.4, 2 - streak * 0.075);
  const shouldAnimateBg = gameState === 'waiting' && streak > 0;

  const bgAnimationStyle = shouldAnimateBg
  ? {
      animation: `pulse ${bgPulseAnimationDuration}s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
    }
  : {};

  // --- Visible Timing Window ---
  // A ring appears and shrinks to show the success window.
  const timingRingAnimation = gameState === 'ready'
  ? {
      animation: `shrink-out ${successWindowMs / 1000}s linear forwards`,
    }
  : {
    opacity: 0, // Hide it otherwise
  };

  return (
    <button 
      className={cn(elementVariants({ gameState }), "font-bold tracking-widest", className)} 
      style={bgAnimationStyle}
      {...props}>
        
      {/* Visible Timing Window Indicator */}
      <div 
        className="absolute inset-[-10px] rounded-full border-4 border-accent"
        style={timingRingAnimation}
      />
      
      <span className="z-10 text-3xl font-bold text-center text-primary">
        {children}
      </span>
    </button>
  );
}

    