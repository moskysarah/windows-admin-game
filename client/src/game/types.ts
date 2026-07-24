export interface GameQuestion {
  id: number;
  title: string;
  description: string;
  type: "quiz" | "simulation" | "challenge";
  options: string[];
  correct: number;
  explanation: string;
}

export interface GameLevel {
  id: number;
  name: string;
  questions: GameQuestion[];
  completedQuestions: number;
}

export interface PlayerProgress {
  currentLevel: number;
  completedLevels: number;
  totalScore: number;
  badges: string[];
}

export interface GameState {
  isPlaying: boolean;
  isPaused: boolean;
  currentQuestion: number;
  selectedAnswer: number | null;
  showFeedback: boolean;
  feedbackMessage: string;
  isCorrect: boolean;
}
