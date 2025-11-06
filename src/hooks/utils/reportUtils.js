import { CRITERIA_NAMES } from "./nbaConstants";

export const createReportData = (formData) => {
  const totalScore = Object.values(formData.criteria).reduce((sum, score) => sum + score, 0);
  const maxScore = 18;
  const percentage = Math.round((totalScore / maxScore) * 100);
  
  const recommendation = getAccreditationRecommendation(percentage);
  
  const criteriaDetails = CRITERIA_NAMES.map((name, index) => ({
    name,
    score: formData.criteria[`criterion${index + 1}`],
    rating: ['Does not Meet', 'Partially Meets', 'Meets', 'Exceeds'][formData.criteria[`criterion${index + 1}`]],
    comments: formData.comments[`c${index + 1}_comments`] || 'No comments provided'
  }));

  return {
    ...formData,
    totalScore,
    maxScore,
    percentage,
    recommendation,
    criteriaDetails,
    generatedDate: new Date().toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  };
};

export const getAccreditationRecommendation = (percentage) => {
  if (percentage >= 75) {
    return { status: "Accreditation Recommended", level: "Full Accreditation", color: "#27ae60" };
  } else if (percentage >= 60) {
    return { status: "Conditional Accreditation", level: "Needs Improvement", color: "#f39c12" };
  } else {
    return { status: "Accreditation Not Recommended", level: "Significant Improvement Required", color: "#e74c3c" };
  }
};

