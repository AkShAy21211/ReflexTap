'use client';

import { Button } from '@/components/ui/button';

type Difficulty = 'easy' | 'medium' | 'hard';

type DifficultySelectorProps = {
  currentDifficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
};

export default function DifficultySelector({
  currentDifficulty,
  onDifficultyChange,
}: DifficultySelectorProps) {
  const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];

  return (
    <div className="flex items-center justify-center space-x-2 rounded-lg bg-secondary/30 p-2">
      <p className="text-sm font-medium text-muted-foreground mr-2">Difficulty:</p>
      {difficulties.map(level => (
        <Button
          key={level}
          variant={currentDifficulty === level ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onDifficultyChange(level)}
          className="capitalize"
        >
          {level}
        </Button>
      ))}
    </div>
  );
}
