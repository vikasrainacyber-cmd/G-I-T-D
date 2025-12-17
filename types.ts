export enum ThreatLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface AnalysisResult {
  riskScore: number;
  threatLevel: ThreatLevel;
  detectedThreats: string[];
  originAnalysis: 'Human' | 'AI' | 'Hybrid' | 'Unknown';
  linguisticDriftScore: number; // 0-100
  shadowPersonaLikelihood: number; // 0-100
  analysisText: string;
  recommendedAction: string;
  
  // Mandatory Layers
  redTeamDeception: string; 
  blueTeamReasoning: string; 
  financialImpact: string; 
  privacyViolationScore: number; 
  isOfflineResult?: boolean; 

  // Specific Diagnostics for Engines
  driftDiagnosis: string; // e.g. "Shift from professional to aggressive"
  personaDiagnosis: string; // e.g. "Impersonating IT Support"
}

export enum ChaosType {
  EMOTIONAL_MASKING = 'Emotional Masking',
  DECEPTIVE_PROMPTING = 'Deceptive Prompting',
  MULTI_STEP_CHAIN = 'Multi-step Insider Chain',
  LINGUISTIC_OBFUSCATION = 'Linguistic Obfuscation'
}

export interface LogEntry {
  id: string;
  timestamp: string;
  user: string;
  content: string;
  riskScore?: number;
}