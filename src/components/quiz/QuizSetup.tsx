import type { QuizConfig } from '../../data/types';

interface QuizSetupProps {
  config: QuizConfig;
  onChange: (patch: Partial<QuizConfig>) => void;
  onStart: () => void;
}

export function QuizSetup({ config, onChange, onStart }: QuizSetupProps) {
  return (
    <div className="space-y-3 rounded-md border border-slate-700/70 bg-slate-900/60 p-3">
      <div className="grid gap-3 md:grid-cols-2">
        <label className="flex items-center justify-between gap-3 text-sm">
          <span>Questions</span>
          <input
            type="number"
            min={1}
            max={50}
            value={config.questionCount}
            onChange={(e) => onChange({ questionCount: Number(e.target.value) })}
            className="w-24 rounded border border-slate-700 bg-slate-950 px-2 py-1"
          />
        </label>
        <label className="flex items-center justify-between gap-3 text-sm">
          <span>Time (sec)</span>
          <input
            type="number"
            min={10}
            max={600}
            value={config.timeLimit}
            onChange={(e) => onChange({ timeLimit: Number(e.target.value) })}
            className="w-24 rounded border border-slate-700 bg-slate-950 px-2 py-1"
          />
        </label>
        <label className="flex items-center justify-between gap-3 text-sm">
          <span>Mode</span>
          <select
            value={config.modeFilter}
            onChange={(e) => onChange({ modeFilter: e.target.value as QuizConfig['modeFilter'] })}
            className="rounded border border-slate-700 bg-slate-950 px-2 py-1"
          >
            <option value="all">all</option>
            <option value="normal">normal</option>
            <option value="insert">insert</option>
            <option value="visual">visual</option>
            <option value="command">command</option>
          </select>
        </label>
        <label className="flex items-center justify-between gap-3 text-sm">
          <span>Difficulty</span>
          <select
            value={config.difficulty}
            onChange={(e) => onChange({ difficulty: e.target.value as QuizConfig['difficulty'] })}
            className="rounded border border-slate-700 bg-slate-950 px-2 py-1"
          >
            <option value="all">all</option>
            <option value="beginner">beginner</option>
            <option value="intermediate">intermediate</option>
            <option value="advanced">advanced</option>
          </select>
        </label>
      </div>
      <button type="button" onClick={onStart} className="rounded bg-sky-600 px-3 py-1 text-sm font-semibold text-white">
        Start Quiz
      </button>
    </div>
  );
}
