export interface Claim {
  claim: string;
  explanation: string;
}

export interface CredibilityAssessment {
  classification: "Likely True" | "Misleading" | "Likely False" | "Needs More Evidence";
  confidence: string; // e.g. "85%", "High", "Low"
  reasoning: string;
}

export interface BiasAnalysis {
  detected: boolean;
  bias_types: string[]; // e.g. ["Clickbait", "Emotional language", "One-sided narratives"]
  explanation: string;
}

export interface AnalysisResponse {
  claims: Claim[];
  credibility_assessment: CredibilityAssessment;
  bias_analysis: BiasAnalysis;
  manipulation_tactics: string[];
  critical_thinking_questions: string[];
  eli15_explanation: string;
  media_literacy_tip: string;
}

export interface SavedAnalysis {
  id: string;
  text: string;
  timestamp: string;
  result: AnalysisResponse;
}
