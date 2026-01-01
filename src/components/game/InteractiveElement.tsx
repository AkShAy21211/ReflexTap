"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const elementVariants = cva(
  "relative flex items-center justify-center w-48 h-48 sm:w-64 sm:h-64 rounded-full transition-all duration-150 ease-in-out select-none shadow-lg focus:outline-none focus:ring-4 focus:ring-ring focus:ring-offset-4 focus:ring-offset-background",
  {
    variants: {
      gameState: {
        idle: "bg-secondary hover:bg-secondary/80 cursor-pointer",
        waiting: "bg-secondary cursor-pointer", // Pulse animation is now handled via style prop
        ready: "bg-accent scale-110 shadow-accent/50 shadow-2xl cursor-pointer",
        success: "bg-primary scale-100 shadow-primary/40 cursor-default",
        failure: "bg-destructive/50 cursor-pointer",
      },
    },
    defaultVariants: {
      gameState: "idle",
    },
  }
);

interface InteractiveElementProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof elementVariants> {
  gameState: 'idle' | 'waiting' | 'ready' | 'failure' | 'success';
  streak?: number;
  children: React.ReactNode;
}

export default function InteractiveElement({ gameState, className, children, streak = 0, ...props }: InteractiveElementProps) {  
  // --- Engaging Element: Dynamic Pulse ---
  // Calculate animation properties based on streak.
  // The pulse gets faster as the streak increases.
  const animationDuration = Math.max(0.4, 2 - streak * 0.075); // Speed up, but don't go below 0.4s
  const shouldAnimate = gameState === 'waiting' && streak > 0;

  const animationStyle = shouldAnimate
  ? {
      animation: `pulse ${animationDuration}s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
    }
  : {};

  return (
    <button 
      className={cn(elementVariants({ gameState }), "font-bold tracking-widest", className)} 
      style={animationStyle}
      {...props}>
      <span className="text-3xl font-bold text-center text-accent-foreground">
        {children}
      </span>
    </button>
  );
}
