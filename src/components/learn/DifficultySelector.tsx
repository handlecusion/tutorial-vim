import type { Difficulty } from '../../data/types';

interface DifficultySelectorProps {
  difficulty: Difficulty;
  onChange: (difficulty: Difficulty) => void;
}

const OPTIONS: Difficulty[] = ['beginner', 'intermediate', 'advanced'];

export function DifficultySelector({ difficulty, onChange }: DifficultySelectorProps) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-slate-300">Difficulty</span>
      <select
        value={difficulty}
        onChange={(e) => onChange(e.target.value as Difficulty)}
        className="rounded border border-slate-700 bg-slate-900 px-2 py-1 text-slate-100"
      >
        {OPTIONS.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}
