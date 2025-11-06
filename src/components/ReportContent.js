import React from 'react';
import ScoreSummary from './ScoreSummary';
import ReportHeader from './ReportHeader';
import ExecutiveSummary from './ExecutiveSummary';
import InstitutionProfile from './InstitutionProfile';
import DetailedAssessment from './DetailedAssessment';
import Recommendations from './Recommendations';
import Conclusion from './Conclusion';
import ReportFooter from './ReportFooter';

const ReportContent = ({ report }) => (
  <div className="space-y-6 text-sm leading-relaxed">
    <ScoreSummary 
      totalScore={report.totalScore}
      maxScore={report.maxScore}
      percentage={report.percentage}
      recommendation={report.recommendation}
    />
    
    <ReportHeader report={report} />
    
    <ExecutiveSummary report={report} />
    
    <InstitutionProfile report={report} />
    
    <DetailedAssessment criteriaDetails={report.criteriaDetails} />
    
    <Recommendations percentage={report.percentage} />
    
    <Conclusion report={report} />
    
    <ReportFooter report={report} />
  </div>
);

export default ReportContent;

