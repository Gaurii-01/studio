export interface User {
  id: string;
  name: string;
  email: string;
  photoURL: string;
  role: 'teacher' | 'student';
  createdAt?: Date;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  points: number;
}

export interface Quiz {
  id: string;
  title: string;
  questions: Question[];
  creatorId: string;
  createdAt: Date;
  timePerQuestion: number;
}

export interface SessionParticipant {
  id: string;
  name: string;
  photoURL: string;
}

export interface Session {
  id: string;
  pin: string;
  quizId: string;
  status: 'waiting' | 'active' | 'finished';
  currentQuestion: number;
  participants: SessionParticipant[];
  hostId: string;
}
