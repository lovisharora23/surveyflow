export interface Survey {
  id: number;
  title: string;
  description: string;
  is_active: boolean;
  created_at: string;
  response_count?: number;
  questions?: Question[];
}

export type QuestionType = 'mcq' | 'text' | 'rating';

export interface Question {
  id?: number;
  survey_id?: number;
  question_text: string;
  question_type: QuestionType;
  options?: string[];
  order_index?: number;
}

export interface SurveyResponse {
  id: number;
  survey_id: number;
  submitted_at: string;
}

export interface Answer {
  id?: number;
  response_id?: number;
  question_id: number;
  answer_value: string | number;
}

export interface AnalyticsResult {
  totalResponses: number;
  perQuestionBreakdown: QuestionBreakdown[];
  responsesPerDay: { date: string; count: number }[];
}

export interface QuestionBreakdown {
  question_id: number;
  question_text: string;
  question_type: QuestionType;
  options?: string[];
  breakdown: any;
}
