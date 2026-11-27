export interface Candidate {
  id: string;
  user_id: string;
  name: string;
  college_name: string;
  college_id: string;
  college_reg_id: string;
  total_score: number;
  total_aptitude: number;
  total_coding: number;
  total_english: number;
  pgest_count: number;
  technical_skills: string;
  degree: string;
  branch: string;
  year_of_passing: number;
  aptitude_percent: number;
  coding_percent: number;
  english_percent: number;
  total_percent: number;
  pgest_band: string;
  rank: number;
  total_users: number;
  percentile: number;
  skills: string;
}

export interface FilterCriteria {
  college?: string;
  degree?: string;
  branch?: string;
  yearOfPassing?: number;
  gestBand?: string;
  minScore?: number;
  maxScore?: number;
  minPercentile?: number;
  maxPercentile?: number;
  skills?: string[];
  searchQuery?: string;
}