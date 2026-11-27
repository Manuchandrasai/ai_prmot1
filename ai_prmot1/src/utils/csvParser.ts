import type { Candidate } from '../types/candidate';

export const parseCSV = (csvText: string): Candidate[] => {
  const lines = csvText.trim().split('\n');
  const headers = lines[0].split(',');
  
  return lines.slice(1).map((line, index) => {
    const values = parseCSVLine(line);
    
    return {
      id: values[0] || `${index + 1}`,
      user_id: values[1] || '',
      name: values[2] || '',
      college_name: values[3] || '',
      college_id: values[4] || '',
      college_reg_id: values[5] || '',
      total_score: parseFloat(values[6]) || 0,
      total_aptitude: parseFloat(values[7]) || 0,
      total_coding: parseFloat(values[8]) || 0,
      total_english: parseFloat(values[9]) || 0,
      pgest_count: parseInt(values[10]) || 0,
      technical_skills: values[11] || '',
      degree: values[12] || '',
      branch: values[13] || '',
      year_of_passing: parseInt(values[14]) || 0,
      aptitude_percent: parseFloat(values[15]) || 0,
      coding_percent: parseFloat(values[16]) || 0,
      english_percent: parseFloat(values[17]) || 0,
      total_percent: parseFloat(values[18]) || 0,
      pgest_band: values[19] || '',
      rank: parseInt(values[20]) || 0,
      total_users: parseInt(values[21]) || 0,
      percentile: parseFloat(values[22]) || 0,
      skills: values[23] || ''
    };
  });
};

const parseCSVLine = (line: string): string[] => {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  
  result.push(current.trim());
  return result;
};