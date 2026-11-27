import type { FilterCriteria } from '../types/candidate';

export const analyzePrompt = (prompt: string): FilterCriteria => {
  const lowerPrompt = prompt.toLowerCase();
  const criteria: FilterCriteria = {};

  // Extract skills
  const skillsPattern = /(?:with|having|knows?|skilled in|proficient in)\s+([^.]+?)(?:\s+(?:and|or|,)|\s*$)/gi;
  const skillMatches = [...prompt.matchAll(skillsPattern)];
  
  if (skillMatches.length > 0) {
    const skillsText = skillMatches.map(match => match[1]).join(' ');
    const extractedSkills = extractSkills(skillsText);
    if (extractedSkills.length > 0) {
      criteria.skills = extractedSkills;
    }
  }

  // Extract college names or types
  if (lowerPrompt.includes('iit') || lowerPrompt.includes('indian institute of technology')) {
    criteria.college = 'IIT';
  } else if (lowerPrompt.includes('nit') || lowerPrompt.includes('national institute of technology')) {
    criteria.college = 'NIT';
  } else if (lowerPrompt.includes('vignan')) {
    criteria.college = 'Vignan';
  } else if (lowerPrompt.includes('narayanamma') || lowerPrompt.includes('gnits')) {
    criteria.college = 'Narayanamma';
  }

  // Extract branches
  if (lowerPrompt.includes('computer science') || lowerPrompt.includes('cse') || lowerPrompt.includes('cs')) {
    criteria.branch = 'Computer Science';
  } else if (lowerPrompt.includes('information technology') || lowerPrompt.includes('it')) {
    criteria.branch = 'Information Technology';
  } else if (lowerPrompt.includes('electronics') || lowerPrompt.includes('ece')) {
    criteria.branch = 'Electronics';
  } else if (lowerPrompt.includes('electrical') || lowerPrompt.includes('eee')) {
    criteria.branch = 'Electrical';
  }

  // Extract degree
  if (lowerPrompt.includes('b.e') || lowerPrompt.includes('b.tech') || lowerPrompt.includes('bachelor')) {
    criteria.degree = 'B.E./B.Tech';
  } else if (lowerPrompt.includes('bca')) {
    criteria.degree = 'BCA';
  } else if (lowerPrompt.includes('mca') || lowerPrompt.includes('master')) {
    criteria.degree = 'MCA';
  }

  // Extract year of passing
  const yearMatch = lowerPrompt.match(/(?:year|passing|graduate[sd]?)\s+(?:in\s+)?(\d{4})/);
  if (yearMatch) {
    criteria.yearOfPassing = parseInt(yearMatch[1]);
  }

  // Extract score criteria
  const scoreMatch = lowerPrompt.match(/score(?:s)?\s+(?:above|over|greater than|>\s*)?(\d+)/);
  if (scoreMatch) {
    criteria.minScore = parseInt(scoreMatch[1]);
  }

  const scoreRangeMatch = lowerPrompt.match(/score(?:s)?\s+between\s+(\d+)\s+and\s+(\d+)/);
  if (scoreRangeMatch) {
    criteria.minScore = parseInt(scoreRangeMatch[1]);
    criteria.maxScore = parseInt(scoreRangeMatch[2]);
  }

  // Extract percentile criteria
  const percentileMatch = lowerPrompt.match(/percentile\s+(?:above|over|greater than|>\s*)?(\d+)/);
  if (percentileMatch) {
    criteria.minPercentile = parseInt(percentileMatch[1]);
  }

  // Extract GEST Band
  if (lowerPrompt.includes('a++') || lowerPrompt.includes('a+ band') || lowerPrompt.includes('top performers')) {
    criteria.gestBand = 'A++';
  } else if (lowerPrompt.includes('a+') || lowerPrompt.includes('excellent')) {
    criteria.gestBand = 'A+';
  } else if (lowerPrompt.includes('band a') || lowerPrompt.includes('a band') || lowerPrompt.includes('good')) {
    criteria.gestBand = 'A';
  }

  // Extract top N candidates
  const topMatch = lowerPrompt.match(/(?:top|best|first)\s+(\d+)/);
  if (topMatch) {
    criteria.maxScore = parseInt(topMatch[1]); // We'll use this differently in filtering
  }

  return criteria;
};

const extractSkills = (text: string): string[] => {
  const skillKeywords = [
    'javascript', 'js', 'python', 'java', 'c++', 'cpp', 'c', 'sql', 'html', 'css',
    'react', 'angular', 'vue', 'node', 'nodejs', 'php', 'ruby', 'go', 'rust',
    'kotlin', 'swift', 'dart', 'typescript', 'mongodb', 'mysql', 'postgresql',
    'docker', 'kubernetes', 'aws', 'azure', 'git', 'linux', 'pandas', 'numpy',
    'tensorflow', 'pytorch', 'machine learning', 'ml', 'ai', 'artificial intelligence',
    'data science', 'blockchain', 'cybersecurity', 'devops', 'cloud computing'
  ];

  const foundSkills: string[] = [];
  const lowerText = text.toLowerCase();

  skillKeywords.forEach(skill => {
    if (lowerText.includes(skill)) {
      foundSkills.push(skill);
    }
  });

  return [...new Set(foundSkills)]; // Remove duplicates
};