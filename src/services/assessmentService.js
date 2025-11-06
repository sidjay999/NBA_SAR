import { collections } from '../config/db';
import { BaseService } from './baseService';

class AssessmentService extends BaseService {
  constructor() {
    super(collections.assessments);
  }

  async getAssessmentsByProgram(programId, options = {}) {
    return this.find({ programId }, options);
  }

  async getLatestAssessment(programId) {
    const assessments = await this.find(
      { programId },
      { limit: 1, sort: { assessmentDate: -1 } }
    );
    return assessments[0] || null;
  }

  async getAssessmentScores(programId) {
    const pipeline = [
      { $match: { programId } },
      {
        $project: {
          _id: 0,
          assessmentDate: 1,
          overallScore: 1,
          'criteria.criterion1.rating': 1,
          'criteria.criterion2.rating': 1,
          'criteria.criterion3.rating': 1,
          'criteria.criterion4.rating': 1,
          'criteria.criterion5.rating': 1,
          'criteria.criterion6.rating': 1
        }
      },
      { $sort: { assessmentDate: 1 } }
    ];

    const collection = await this.getCollection();
    return collection.aggregate(pipeline).toArray();
  }

  async calculateOverallScore(assessmentId) {
    const assessment = await this.findById(assessmentId);
    if (!assessment) return null;

    const criteria = assessment.criteria || {};
    const criteriaCount = Object.keys(criteria).length;
    
    if (criteriaCount === 0) return 0;

    const totalScore = Object.values(criteria).reduce(
      (sum, criterion) => sum + (criterion.rating || 0),
      0
    );

    const overallScore = totalScore / criteriaCount;
    
    // Update the assessment with the calculated score
    await this.update(assessmentId, { overallScore });
    
    return overallScore;
  }
}

export const assessmentService = new AssessmentService();
