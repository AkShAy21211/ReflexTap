type ScoreDisplayProps = {
  currentStreak: number;
  bestStreak: number;
};

export default function ScoreDisplay({ currentStreak, bestStreak }: ScoreDisplayProps) {
  return (
    <div className="flex justify-around w-full max-w-sm text-center bg-secondary/30 p-4 rounded-xl">
      <div>
        <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium">Score</p>
        <p className="text-6xl font-bold text-primary font-mono">{currentStreak}</p>
      </div>
      <div>
        <p className="text-sm text-muted-foreground uppercase tracking-widest font-medium">Best</p>
        <p className="text-6xl font-bold font-mono">{bestStreak}</p>
      </div>
    </div>
  );
}
