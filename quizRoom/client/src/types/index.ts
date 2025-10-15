export interface Question {
  id: string;
  text: string;
  options: string[];
  correctOption: number;
  timeLimit: number; // in seconds
  points: number;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  createdBy: string;
  createdAt: string;
}

export interface Participant {
  id: string;
  name: string;
  score: number;
  answers: {
    questionId: string;
    optionSelected: number | null;
    timeRemaining: number;
    score: number;
  }[];
}

export interface QuizRoom {
  id: string;
  code: string;
  quiz: Quiz;
  host: string;
  participants: Participant[];
  activeQuestion: number | null;
  status: 'waiting' | 'active' | 'completed';
  timeStarted: string | null;
  timeEnded: string | null;
}

export interface User {
  id: string;
  name: string;
}