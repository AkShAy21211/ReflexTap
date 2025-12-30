# **App Name**: ReflexTap

## Core Features:

- Random Timing: Implement random timing logic for the interactive element to prevent predictable gameplay.
- Interactive Element: A single interactive element (button/tile/circle) that the player must tap/click at the exact right moment.
- Success Window: A very small success window (milliseconds) that requires precise timing.
- Instant Game Over: Instant game over on any mistake.
- Streak Scoring: Display the current and best score streak, storing the best streak in localStorage.
- Near-Miss Feedback: Provide near-miss feedback (e.g., “So close!”) to trigger frustration and encourage retries.  The message and how 'close' it was will be decided by a tool that uses LLM to determine best output.
- AdSense Integration: Placeholder components for AdSense banner ads at the top and between retry screens.

## Style Guidelines:

- Primary color: Vibrant purple (#A020F0) for a modern and engaging feel.
- Background color: Dark gray (#222222) for high contrast and a focus on the interactive element.
- Accent color: Electric blue (#7DF9FF) for highlights and CTAs.
- Font: 'Inter', a grotesque-style sans-serif, for a modern, neutral feel suitable for headlines and body text.
- Minimalist icons for sound toggle and retry options.
- Mobile-first responsive design with a focus on one-tap gameplay.
- Smooth micro-animations for success, failure, and near-miss feedback.