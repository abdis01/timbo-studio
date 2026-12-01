import { COMPUTER_SCIENCE_STUDY_GUIDES } from './computerScienceGuides';
import { MATHEMATICS_STUDY_GUIDES } from './mathematicsGuides';
import { PHYSICS_STUDY_GUIDES } from './physicsGuides';
import type { TopicStudyGuide } from './types';

export type {
  StudyPracticeExercise,
  StudySection,
  StudyWorkedExample,
  TopicStudyGuide,
} from './types';

export const ALL_STUDY_GUIDES: Record<string, TopicStudyGuide> = {
  ...COMPUTER_SCIENCE_STUDY_GUIDES,
  ...MATHEMATICS_STUDY_GUIDES,
  ...PHYSICS_STUDY_GUIDES,
};

export function getTopicStudyGuide(topicId: string): TopicStudyGuide | undefined {
  return ALL_STUDY_GUIDES[topicId];
}
