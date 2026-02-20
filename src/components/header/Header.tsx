import { ModeSelector } from './ModeSelector';
import { ModeIndicator } from './ModeIndicator';
import { ViewSelector } from './ViewSelector';

export function Header() {
  return (
    <header className="space-y-3 rounded-lg border border-slate-700/70 bg-slate-900/70 p-4">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-lg font-bold">Vim Shortcut Visualizer</h1>
        <ModeIndicator />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ModeSelector />
        <ViewSelector />
      </div>
    </header>
  );
}
