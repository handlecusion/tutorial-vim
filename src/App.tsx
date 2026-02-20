import { useCallback, useState } from 'react';
import { Header } from './components/header/Header';
import { LearningView } from './components/learn/LearningView';
import { PracticeView } from './components/practice/PracticeView';
import { QuizView } from './components/quiz/QuizView';
import { useAppConfig } from './context/AppConfigContext';
import type { SequenceResult } from './data/types';
import { useKeyboardListener } from './hooks/useKeyboardListener';
import { useSequenceEngine } from './hooks/useSequenceEngine';

function App() {
  const { state: configState } = useAppConfig();
  const { processKey } = useSequenceEngine();
  const [lastResult, setLastResult] = useState<SequenceResult | null>(null);

  const handleVimKey = useCallback((vimKey: string) => {
    const result = processKey(vimKey);
    setLastResult(result);
  }, [processKey]);

  useKeyboardListener(handleVimKey);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 p-4 text-slate-100">
      <Header />

      <main className="flex-1 rounded-lg border border-slate-700/60 bg-slate-950/40 p-4">
        {configState.currentView === 'practice' && <PracticeView result={lastResult} />}
        {configState.currentView === 'learn' && <LearningView result={lastResult} />}
        {configState.currentView === 'quiz' && <QuizView result={lastResult} />}
      </main>

      <footer className="text-center text-xs text-slate-400">
        Best experienced with a physical keyboard.
      </footer>
    </div>
  );
}

export default App;
