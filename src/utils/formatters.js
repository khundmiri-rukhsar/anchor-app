// src/utils/formatters.js
export const normalizePriority = (p) => {
    if (!p) return 'medium';
    const t = String(p).toLowerCase();
    if (t.includes('high')) return 'high';
    if (t.includes('low')) return 'low';
    return 'medium';
  };
  
  export const parseTimeEstimateToHours = (estimate) => {
      if (!estimate) return 0;
      const lowerEstimate = String(estimate).toLowerCase();
      let hours = 0;
      if (lowerEstimate.includes('h')) {
          hours = parseFloat(lowerEstimate.replace('h', '')) || 0;
      } else if (lowerEstimate.includes('m')) {
          const minutes = parseFloat(lowerEstimate.replace('m', '')) || 0;
          hours = minutes / 60;
      } else {
          hours = parseFloat(lowerEstimate) || 0;
      }
      return hours;
  };
  
  export const formatTimeEstimate = (estimate) => {
      if (!estimate && estimate !== 0) return 'N/A';
      const hours = parseTimeEstimateToHours(estimate);
      if (hours === 0) return 'N/A';
      const formattedHours = hours % 1 === 0 ? hours : hours.toFixed(1);
      return `~${formattedHours}h`;
  };
  
  export const formatDueDate = (deadline) => {
      if (!deadline || deadline.toLowerCase() === 'n/a' || deadline.toLowerCase() === 'tbd') {
          return 'Due: TBD';
      }
      return `Due: ${deadline}`;
  };