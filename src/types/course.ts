export type PhaseId = 'data' | 'ml' | 'ai';

export interface Phase {
  id: PhaseId;
  number: number;
  title: string;
  badge: string;
  color: string;
  gradient: string;
  tagline: string;
  description: string;
  iconName: string;
  meetingIds: number[];
}

export interface CodeSnippet {
  language: string;
  filename: string;
  code: string;
  output?: string;
  explanation?: string;
}

export interface Section {
  step: number;
  title: string;
  description: string;
  keyPoints?: string[];
  codeSnippet?: CodeSnippet;
  alertBox?: {
    type: 'tip' | 'note' | 'warning';
    title: string;
    message: string;
  };
}

export interface StudyCase {
  title: string;
  description: string;
  datasetInfo?: string;
  instructions: string[];
  expectedOutput: string;
  hints?: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Meeting {
  id: number;
  phaseId: PhaseId;
  weekNumber: number;
  phaseMeetingNumber: number; // 1, 2, or 3 within the phase
  title: string;
  subtitle: string;
  duration: string;
  level: 'Pemula' | 'Menengah' | 'Lanjutan';
  pdfResource?: {
    title: string;
    filename: string;
    fileSize: string;
    downloadUrl: string;
  };
  codeResource?: {
    title: string;
    filename: string;
    type: 'ipynb' | 'zip' | 'github';
    url: string;
  };
  keyTopics: string[];
  overview?: string;
  sections: Section[];
  caseStudy?: StudyCase;
  quiz?: QuizQuestion;
}

export interface UserProgress {
  completedMeetings: number[]; // meeting IDs
  notes?: Record<number, string>;
}
