// FIX: Created type definitions to be used across the application.
export enum Page {
  Observation = 'Observation',
  Log = 'Log',
  HazardAlert = 'HazardAlert',
}

export enum RiskLevel {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
  Extreme = 'Extreme',
}

export interface HseAnalysisResult {
  hazard_type: string;
  visible_issues: string[];
  possible_causes: string;
  immediate_actions: string;
  standards_refs: string;
  likelihood: number; // 1-5
  severity: number; // 1-5
  risk_level: RiskLevel;
  responsible_role: string;
  possible_consequences: string[];
}

export interface Observation {
  obs_id: string;
  date: string;
  location: string;
  subject: string;
  description: string;
  proposed_corrective_action: string;
  reported_by: string;
  status: 'Open' | 'Closed';
  activity_type?: string;
  department?: string;
  observation_type?: 'UNSAFE-CONDITION' | 'UNSAFE-ACT';
  analysis?: HseAnalysisResult;
  // FIX: Corrected typo from image_base664 to image_base64.
  image_base64?: string;
  image_mime_type?: string;
}

// FIX: Replaced HazardAlertData with a more detailed interface based on new requirements.
export interface HazardAlert {
  report_id: string;
  datetime: string;
  location: string;
  floor?: string;
  subject: string;
  risk: {
    likelihood: number;
    severity: number;
    score: number;
    level: RiskLevel;
  };
  observation_text: string;
  possible_consequences: string[];
  requirements: {
    corrective_preventive_action: string[];
    responsible_role: string;
    due_date: string;
  };
  references: string[];
  photos: string[]; // URLs
  image_base64?: string;
  image_mime_type?: string;
}

export interface User {
  name: string;
  username: string;
  password?: string;
  department?: string;
  profilePicture?: string;
  employeeId?: string;
  isProfileComplete?: boolean;
}