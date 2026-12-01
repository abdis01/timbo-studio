import type { TopicStudyGuide } from './types';
import { MATH_FORM_V_GUIDES } from './mathFormVGuides';
import { MATH_FORM_VI_GUIDES } from './mathFormVIGuides';
import { MATH_EXTENSION_GUIDES } from './mathExtensionGuides';

export const MATHEMATICS_STUDY_GUIDES: Record<string, TopicStudyGuide> = {
  ...MATH_FORM_V_GUIDES,
  ...MATH_FORM_VI_GUIDES,
  ...MATH_EXTENSION_GUIDES,
};
