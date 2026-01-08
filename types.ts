
export interface MathStep {
  title: string;
  explanation: string;
  expression?: string;
}

export interface MathSolution {
  problemType: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  summary: string;
  steps: MathStep[];
  finalAnswer: string;
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SOLVED = 'SOLVED',
  ERROR = 'ERROR'
}
