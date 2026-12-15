export type ModuleTab = 'phishing' | 'link' | 'code' | 'apk' | 'academy' | 'profile' | 'assistant';

export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface PhishingResult {
  riskLevel: RiskLevel;
  riskScore: number;
  category: string;
  indicators: string[];
  explanation: string;
  recommendations: string[];
  psychologicalTricks?: string[];
  scriptType?: 'latin' | 'cyrillic' | 'mixed';
  aiPowered?: boolean;
}

export interface LinkResult {
  url: string;
  domain: string;
  isHttps: boolean;
  riskLevel: RiskLevel;
  riskScore: number;
  domainReputation: string;
  signals: string[];
  explanation: string;
  recommendations: string[];
  aiPowered?: boolean;
}

export interface VulnerabilityItem {
  id: string;
  title: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  line: number;
  codeSnippet: string;
  cwe: string;
  description: string;
  recommendation: string;
}

export interface CodeResult {
  riskScore: number;
  summary: string;
  vulnerabilities: VulnerabilityItem[];
  cleanCodeSnippet?: string;
  language: string;
  aiPowered?: boolean;
}

export interface ApkDangerousPerm {
  name: string;
  label: string;
  weight: number;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
}

export interface ApkFinding {
  type: string;
  title: string;
  description: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
}

export interface ApkResult {
  appName: string;
  packageName: string;
  riskLevel: RiskLevel;
  riskScore: number;
  permissionsScanned: number;
  dangerousPermissionsCount: number;
  detectedDangerousPerms: ApkDangerousPerm[];
  findings: ApkFinding[];
  aiVerdict: string;
  recommendations: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
  explanation: string;
}

export interface AcademyLesson {
  id: string;
  title: string;
  duration: string;
  icon: string;
  summary: string;
  content: {
    intro: string;
    sections: {
      heading: string;
      body: string;
      example?: string;
    }[];
    goldenRules: string[];
  };
  quiz: QuizQuestion;
  badge: {
    id: string;
    name: string;
    description: string;
    icon: string;
  };
}

export interface UserCyberProfile {
  phishingAwareness: number;
  passwordSecurity: number;
  privacyAwareness: number;
  linkSafety: number;
  socialEngineering: number;
  overallScore: number;
  completedLessons: string[];
  badges: string[];
}

export interface ScanHistoryEntry {
  id: string;
  type: 'phishing' | 'link' | 'code' | 'apk';
  timestamp: string;
  title: string;
  riskLevel: RiskLevel;
  riskScore: number;
  summary: string;
}
