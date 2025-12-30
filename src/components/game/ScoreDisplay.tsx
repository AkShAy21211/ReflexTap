type ScoreDisplayProps = {
  currentStreak: number;
  bestStreak: number;
};

export default function ScoreDisplay({ currentStreak, bestStreak }: ScoreDisplayProps) {
  return (
    <div className="flex justify-around w-full max-w-xs text-center">
      <div>
        <p className="text-sm text-muted-foreground uppercase tracking-widest">Score</p>
        <p className="text-5xl font-bold text-primary">{currentStreak}</p>
      </div>
      <div>
        <p className="text-sm text-muted-foreground uppercase tracking-widest">Best</p>
        <p className="text-5xl font-bold">{bestStreak}</p>
      </div>
    </div>
  );
}
