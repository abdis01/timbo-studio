import type { TopicStudyGuide } from './types';
import { PHY_FORM_V_GUIDES } from './phyFormVGuides';
import { PHY_FORM_VI_GUIDES } from './phyFormVIGuides';
import { PHY_EXTENSION_GUIDES } from './phyExtensionGuides';

export const PHYSICS_STUDY_GUIDES: Record<string, TopicStudyGuide> = {
  ...PHY_FORM_V_GUIDES,
  ...PHY_FORM_VI_GUIDES,
  ...PHY_EXTENSION_GUIDES,
};
