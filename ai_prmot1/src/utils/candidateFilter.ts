import type { Candidate, FilterCriteria } from '../types/candidate';

export const filterCandidates = (candidates: Candidate[], criteria: FilterCriteria): Candidate[] => {
  return candidates.filter(candidate => {
    // College filter
    if (criteria.college) {
      const collegeMatch = candidate.college_name.toLowerCase().includes(criteria.college.toLowerCase());
      if (!collegeMatch) return false;
    }

    // Degree filter
    if (criteria.degree) {
      const degreeMatch = candidate.degree.toLowerCase().includes(criteria.degree.toLowerCase());
      if (!degreeMatch) return false;
    }

    // Branch filter
    if (criteria.branch) {
      const branchMatch = candidate.branch.toLowerCase().includes(criteria.branch.toLowerCase());
      if (!branchMatch) return false;
    }

    // Year filter
    if (criteria.yearOfPassing) {
      if (candidate.year_of_passing !== criteria.yearOfPassing) return false;
    }

    // GEST Band filter
    if (criteria.gestBand) {
      if (candidate.pgest_band !== criteria.gestBand) return false;
    }

    // Score filters
    if (criteria.minScore && candidate.total_score < criteria.minScore) return false;
    if (criteria.maxScore && candidate.total_score > criteria.maxScore) return false;

    // Percentile filters
    if (criteria.minPercentile && candidate.percentile < criteria.minPercentile) return false;
    if (criteria.maxPercentile && candidate.percentile > criteria.maxPercentile) return false;

    // Skills filter
    if (criteria.skills && criteria.skills.length > 0) {
      const candidateSkills = (candidate.skills + ' ' + candidate.technical_skills).toLowerCase();
      const hasRequiredSkills = criteria.skills.some(skill => 
        candidateSkills.includes(skill.toLowerCase())
      );
      if (!hasRequiredSkills) return false;
    }

    // Search query filter
    if (criteria.searchQuery) {
      const searchLower = criteria.searchQuery.toLowerCase();
      const searchFields = [
        candidate.name,
        candidate.college_name,
        candidate.branch,
        candidate.skills,
        candidate.technical_skills
      ].join(' ').toLowerCase();
      
      if (!searchFields.includes(searchLower)) return false;
    }

    return true;
  });
};

export const sortCandidates = (candidates: Candidate[], sortBy: string, sortOrder: 'asc' | 'desc'): Candidate[] => {
  return [...candidates].sort((a, b) => {
    let aValue: any;
    let bValue: any;

    switch (sortBy) {
      case 'rank':
        aValue = a.rank;
        bValue = b.rank;
        break;
      case 'score':
        aValue = a.total_score;
        bValue = b.total_score;
        break;
      case 'percentile':
        aValue = a.percentile;
        bValue = b.percentile;
        break;
      case 'name':
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
        break;
      default:
        return 0;
    }

    if (typeof aValue === 'string') {
      return sortOrder === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
  });
};