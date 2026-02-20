import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AppConfigProvider } from './context/AppConfigContext'
import { AppInputProvider } from './context/AppInputContext'
import { LearnProvider } from './context/LearnContext'
import { QuizProvider } from './context/QuizContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppConfigProvider>
      <AppInputProvider>
        <LearnProvider>
          <QuizProvider>
            <App />
          </QuizProvider>
        </LearnProvider>
      </AppInputProvider>
    </AppConfigProvider>
  </StrictMode>,
)
