import { useMemo } from 'react';
import { DevAdStudio } from 'virtual:ad-studio';
import { QuizApp } from './components/QuizApp';
import { parseCampaignContext } from './lib/tracking';

export function App() {
  const ctx = useMemo(() => parseCampaignContext(), []);

  if (DevAdStudio && ctx.devPreview) {
    return <DevAdStudio />;
  }

  return <QuizApp ctx={ctx} />;
}

export default App;
