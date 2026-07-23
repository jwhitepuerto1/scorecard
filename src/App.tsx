import { useState } from 'react';
import { LandingScreen } from './components/LandingScreen';
import { AssessmentScreen } from './components/AssessmentScreen';
import { LeadCaptureScreen } from './components/LeadCaptureScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { useScorecard } from './hooks/useScorecard';
import { useMautic } from './hooks/useMautic';
import { useUTM } from './hooks/useUTM';
import { useLeadIdentity } from './hooks/useLeadIdentity';
import type { LeadCaptureData, ScreenName } from './types/scorecard.types';

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('landing');
  const [submitted, setSubmitted] = useState(false);
  const scorecard = useScorecard();
  const mautic = useMautic();
  const utm = useUTM();
  const prefilledIdentity = useLeadIdentity();

  const result = scorecard.getResult();

  async function handleLeadSubmit(lead: LeadCaptureData) {
    const { honeypotTriggered } = await mautic.submit({ lead, result, utm });
    setSubmitted(!honeypotTriggered);
    setScreen('results');
  }

  async function handleEmailResults(email: string) {
    await mautic.submit({
      lead: { firstName: '', lastName: '', email, role: '', raiseTiming: '' },
      result,
      utm,
    });
  }

  function handleAssessmentNext() {
    if (scorecard.isLastSection()) {
      if (!scorecard.isCurrentSectionComplete) return;
      setScreen('leadCapture');
    } else {
      scorecard.goNext();
    }
  }

  return (
    <div className="min-h-screen bg-cc-bg">
      {screen === 'landing' && <LandingScreen onStart={() => setScreen('assessment')} />}

      {screen === 'assessment' && (
        <AssessmentScreen
          category={scorecard.currentCategory}
          sectionIndex={scorecard.sectionIndex}
          totalSections={scorecard.totalSections}
          progressPercent={scorecard.progressPercent}
          answers={scorecard.answers}
          isCurrentSectionComplete={scorecard.isCurrentSectionComplete}
          onAnswer={scorecard.setAnswer}
          onNext={handleAssessmentNext}
          onBack={scorecard.goBack}
          isLastSection={scorecard.isLastSection()}
        />
      )}

      {screen === 'leadCapture' && (
        <LeadCaptureScreen
          onSubmit={handleLeadSubmit}
          onSkip={() => {
            setSubmitted(false);
            setScreen('results');
          }}
          prefilledIdentity={prefilledIdentity}
        />
      )}

      {screen === 'results' && (
        <ResultsScreen result={result} submitted={submitted} onEmailResults={handleEmailResults} />
      )}
    </div>
  );
}
