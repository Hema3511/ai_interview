
export enum InterviewLevel {
  ENTRY = 'Entry',
  INTERMEDIATE = 'Intermediate',
  SENIOR = 'Senior'
}

export enum InteractionMode {
  TEXT = 'Text',
  VOICE = 'Voice'
}

export interface InterviewContext {
  type: string;
  role: string;
  level: InterviewLevel;
  mode: InteractionMode;
  language: string;
  profile: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface FeedbackReport {
  overallScore: number;
  subScores: {
    contentKnowledge: number;
    confidence: number;
    communicationClarity: number;
    technicalDepth: number;
  };
  strengths: string[];
  areasForImprovement: string[];
  personalizedFeedback: string;
}
