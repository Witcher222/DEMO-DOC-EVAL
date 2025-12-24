export interface EvaluationModule {
  id: string;
  name: string;
  icon: string;
  color: string;
  score: number;
  confidence: number;
  status: 'pending' | 'evaluating' | 'completed';
  explanation: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
}

export interface DocumentInfo {
  id: string;
  name: string;
  size: number;
  uploadedAt: Date;
  sections: Record<string, string>;
}

export interface RedFlag {
  severity: 'low' | 'medium' | 'high';
  title: string;
  description: string;
}

export interface SimilarProposal {
  id: string;
  title: string;
  similarity: number;
  score: number;
  date: string;
}

export interface BudgetItem {
  category: string;
  amount: number;
  percentage: number;
}

export interface EvaluationResult {
  id: string;
  documentName: string;
  finalScore: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  recommendation: 'APPROVE' | 'NEEDS REVIEW' | 'REJECT';
  evaluationDate: Date;
  modules: EvaluationModule[];
  redFlags: RedFlag[];
  keyFindings: string[];
  similarProposals: SimilarProposal[];
  budgetBreakdown: BudgetItem[];
  executiveSummary: string;
}

export interface EvaluationState {
  status: 'idle' | 'parsing' | 'extracting' | 'evaluating' | 'generating' | 'completed';
  currentModuleIndex: number;
  progress: number;
  document: DocumentInfo | null;
  result: EvaluationResult | null;
}

export type ModuleType = 'novelty' | 'technical' | 'financial' | 'impact' | 'commercialization' | 'team';
