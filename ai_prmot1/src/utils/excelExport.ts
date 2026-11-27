import type { Candidate } from '../types/candidate';

export const exportToExcel = (candidates: Candidate[], filename: string = 'candidates.csv') => {
  const headers = [
    'ID', 'Name', 'College Name', 'Degree', 'Branch', 'Year of Passing',
    'Total Score', 'Aptitude Score', 'Coding Score', 'English Score',
    'Total Percentage', 'GEST Band', 'Rank', 'Percentile', 'Technical Skills', 'Skills'
  ];

  const csvContent = [
    headers.join(','),
    ...candidates.map(candidate => [
      candidate.id,
      `"${candidate.name}"`,
      `"${candidate.college_name}"`,
      `"${candidate.degree}"`,
      `"${candidate.branch}"`,
      candidate.year_of_passing,
      candidate.total_score,
      candidate.total_aptitude,
      candidate.total_coding,
      candidate.total_english,
      candidate.total_percent,
      candidate.pgest_band,
      candidate.rank,
      candidate.percentile,
      `"${candidate.technical_skills}"`,
      `"${candidate.skills}"`
    ].join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};