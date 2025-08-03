import React, { useState } from 'react';
import { MissionIntro } from './components/MissionIntro';
import { ScenarioCard } from './components/ScenarioCard';
import { ProgressBar } from './components/ProgressBar';
import { ResultsScreen } from './components/ResultsScreen';
import { scenarios } from './data/scenarios';
import { MissionState } from './types/mission';

function App() {
  const [missionState, setMissionState] = useState<MissionState>({
    currentScenario: -1, // -1 means intro screen
    answers: new Array(scenarios.length).fill(null),
    showFeedback: false,
    isComplete: false,
    score: 0
  });

  const handleStart = () => {
    setMissionState(prev => ({
      ...prev,
      currentScenario: 0
    }));
  };

  const handleOptionSelect = (option: 1 | 2) => {
    const newAnswers = [...missionState.answers];
    newAnswers[missionState.currentScenario] = option;
    
    setMissionState(prev => ({
      ...prev,
      answers: newAnswers,
      showFeedback: true
    }));
  };

  const handleNext = () => {
    const currentAnswer = missionState.answers[missionState.currentScenario];
    const isCorrect = currentAnswer === scenarios[missionState.currentScenario].correctAnswer;
    const newScore = missionState.score + (isCorrect ? 1 : 0);

    if (missionState.currentScenario < scenarios.length - 1) {
      setMissionState(prev => ({
        ...prev,
        currentScenario: prev.currentScenario + 1,
        showFeedback: false,
        score: newScore
      }));
    } else {
      setMissionState(prev => ({
        ...prev,
        isComplete: true,
        score: newScore
      }));
    }
  };

  const handleRetry = () => {
    setMissionState({
      currentScenario: 0,
      answers: new Array(scenarios.length).fill(null),
      showFeedback: false,
      isComplete: false,
      score: 0
    });
  };

  const handleNextMission = () => {
    alert('Congratulations! You would now proceed to Mission 3. This is where the app would navigate to the next mission.');
  };

  // Intro screen
  if (missionState.currentScenario === -1) {
    return (
      <div className="min-h-screen bg-navy-900 py-8 px-4">
        <MissionIntro onStart={handleStart} />
      </div>
    );
  }

  // Results screen
  if (missionState.isComplete) {
    return (
      <div className="min-h-screen bg-navy-900 py-8 px-4">
        <ResultsScreen 
          score={missionState.score}
          total={scenarios.length}
          onNextMission={handleNextMission}
          onRetry={handleRetry}
        />
      </div>
    );
  }

  // Mission in progress
  const currentScenario = scenarios[missionState.currentScenario];
  const selectedOption = missionState.answers[missionState.currentScenario];

  return (
    <div className="min-h-screen bg-navy-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <ProgressBar 
          current={missionState.currentScenario + 1} 
          total={scenarios.length} 
        />
        
        <ScenarioCard
          scenario={currentScenario}
          selectedOption={selectedOption}
          showFeedback={missionState.showFeedback}
          onOptionSelect={handleOptionSelect}
        />

        {missionState.showFeedback && (
          <div className="text-center mt-8">
            <button 
              onClick={handleNext}
              className="btn-primary text-lg px-8 py-4"
            >
              {missionState.currentScenario < scenarios.length - 1 ? 'Next Question' : 'View Results'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;