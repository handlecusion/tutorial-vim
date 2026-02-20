/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { VimMode, ViewType } from '../data/types';

interface AppConfigState {
  currentMode: VimMode;
  currentView: ViewType;
}

type AppConfigAction =
  | { type: 'SET_MODE'; mode: VimMode }
  | { type: 'SET_VIEW'; view: ViewType };

const initialState: AppConfigState = {
  currentMode: 'normal',
  currentView: 'practice',
};

function appConfigReducer(state: AppConfigState, action: AppConfigAction): AppConfigState {
  switch (action.type) {
    case 'SET_MODE':
      return { ...state, currentMode: action.mode };
    case 'SET_VIEW':
      return { ...state, currentView: action.view };
    default:
      return state;
  }
}

interface AppConfigContextValue {
  state: AppConfigState;
  dispatch: React.Dispatch<AppConfigAction>;
}

const AppConfigContext = createContext<AppConfigContextValue | null>(null);

export function AppConfigProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appConfigReducer, initialState);

  return (
    <AppConfigContext.Provider value={{ state, dispatch }}>
      {children}
    </AppConfigContext.Provider>
  );
}

export function useAppConfig(): AppConfigContextValue {
  const context = useContext(AppConfigContext);
  if (!context) {
    throw new Error('useAppConfig must be used within an AppConfigProvider');
  }
  return context;
}
