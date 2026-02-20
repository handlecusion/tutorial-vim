import { useAppConfig } from '../../context/AppConfigContext';
import type { ViewType } from '../../data/types';

const VIEWS: { view: ViewType; label: string }[] = [
  { view: 'practice', label: 'Practice' },
  { view: 'learn', label: 'Learn' },
  { view: 'quiz', label: 'Quiz' },
];

export function ViewSelector() {
  const { state, dispatch } = useAppConfig();

  return (
    <div className="flex gap-2">
      {VIEWS.map(({ view, label }) => {
        const selected = state.currentView === view;
        return (
          <button
            key={view}
            type="button"
            onClick={() => dispatch({ type: 'SET_VIEW', view })}
            className="rounded-md border border-gray-700 px-3 py-1 text-sm transition"
            style={{
              background: selected ? '#334155' : 'transparent',
              color: selected ? '#fff' : '#cbd5e1',
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
