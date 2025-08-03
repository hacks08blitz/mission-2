export interface Scenario {
  id: number;
  option1: {
    icon: string;
    title: string;
    description: string;
    cost: string;
  };
  option2: {
    icon: string;
    title: string;
    description: string;
    cost: string;
  };
  correctAnswer: 1 | 2;
  explanation: string;
}

export interface MissionState {
  currentScenario: number;
  answers: (1 | 2 | null)[];
  showFeedback: boolean;
  isComplete: boolean;
  score: number;
}