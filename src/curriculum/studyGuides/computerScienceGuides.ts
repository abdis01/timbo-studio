import type { TopicStudyGuide } from './types';
import { CS_FORM_V_GUIDES } from './csFormVGuides';
import { CS_FORM_VI_GUIDES } from './csFormVIGuides';
import { CS_EXTENSION_GUIDES } from './csExtensionGuides';

export const COMPUTER_SCIENCE_STUDY_GUIDES: Record<string, TopicStudyGuide> = {
  ...CS_FORM_V_GUIDES,
  ...CS_FORM_VI_GUIDES,
  ...CS_EXTENSION_GUIDES,
};
