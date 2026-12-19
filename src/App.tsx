import { useMemo } from 'react';
import { AdStudioPreview } from './components/AdStudioPreview';
import { QuizApp } from './components/QuizApp';
import { parseCampaignContext } from './lib/tracking';

export function App() {
  const ctx = useMemo(() => parseCampaignContext(), []);

  if (ctx.isAdStudioPreview) {
    return <AdStudioPreview />;
  }

  return <QuizApp ctx={ctx} />;
}

export default App;
