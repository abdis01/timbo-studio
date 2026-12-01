import type { SubjectDomain, ToolId, ToolLaunchPreset } from '../types';
import type { CourseSection } from '../data/syllabusCourses';

export type CurriculumSubjectId = 'mathematics' | 'physics' | 'computer-science';

export type EducationLevel = 'O-Level' | 'A-Level';

export type EducationForm =
  | 'Form I'
  | 'Form II'
  | 'Form III'
  | 'Form IV'
  | 'Form V'
  | 'Form VI';

export type CurriculumStatus = 'TIE syllabus' | 'Extension';

export type ContentAvailability = 'authored' | 'partial' | 'planned';

export interface OfficialSourceReference {
  documentTitle: string;
  editionYear: number;
  isbn: string;
  section: string;
  pages: string;
  url: string;
}

export interface CurriculumSubtopic {
  id: string;
  title: string;
  status: 'authored' | 'planned';
}

export interface TopicLessonRef {
  id: string;
  title: string;
  summary: string;
  linkedCourseId?: string;
  linkedCourseSectionIndex?: number;
  linkedPythonLessonIds?: string[];
  diagramType?: CourseSection['diagramType'];
  equations?: string[];
  keyTakeaways?: string[];
}

export interface TopicWorkedExampleRef {
  id: string;
  title: string;
  problem: string;
  solution: string;
  equations?: string[];
}

export interface TopicExerciseRef {
  id: string;
  prompt: string;
  hint?: string;
  answerOutline?: string;
  difficulty: 'Foundation' | 'Standard' | 'Exam';
}

export interface TopicToolLink {
  toolId: ToolId;
  label: string;
  reason: string;
  preset: ToolLaunchPreset;
}

export interface TopicReferenceItem {
  title: string;
  detail: string;
  url?: string;
}

export interface CrossSubjectLink {
  subjectId: CurriculumSubjectId;
  form: EducationForm;
  topicId: string;
  label: string;
  relation: string;
}

export interface TopicContentStatus {
  lessons: ContentAvailability;
  workedExamples: ContentAvailability;
  exercises: ContentAvailability;
  missingNotes: string[];
}

export interface CurriculumTopic {
  id: string;
  subject: SubjectDomain;
  subjectId: CurriculumSubjectId;
  form: EducationForm;
  mainCompetenceCode: string;
  mainCompetence: string;
  specificCompetenceCode: string;
  specificCompetence: string;
  activityCode: string;
  officialTopicName: string;
  learningObjectives: string[];
  subtopics: CurriculumSubtopic[];
  periodsAllocated: number | null;
  periodScopeNote?: string;
  suggestedResources: string[];
  relatedLessons: TopicLessonRef[];
  workedExamples: TopicWorkedExampleRef[];
  practiceQuestions: TopicExerciseRef[];
  relatedTools: TopicToolLink[];
  references: TopicReferenceItem[];
  crossSubjectLinks?: CrossSubjectLink[];
  officialSourceReference: OfficialSourceReference;
  curriculumStatus: CurriculumStatus;
  contentStatus: TopicContentStatus;
}

export interface CurriculumSpecificCompetence {
  id: string;
  code: string;
  title: string;
  periodsAllocated: number | null;
  assessmentNote?: string;
  topics: CurriculumTopic[];
}

export interface CurriculumMainCompetence {
  id: string;
  code: string;
  title: string;
  specificCompetences: CurriculumSpecificCompetence[];
}

export interface CurriculumFormUnit {
  form: EducationForm;
  level: EducationLevel;
  totalPeriodsPerYear: number | null;
  status: 'active' | 'planned';
  statusNote?: string;
  mainCompetences: CurriculumMainCompetence[];
}

export interface CurriculumSubject {
  id: CurriculumSubjectId;
  name: SubjectDomain;
  tagline: string;
  sourceDocument: {
    title: string;
    publisher: string;
    year: number;
    isbn: string;
    url: string;
    periodsPerWeek: number;
    caWeightPct: number;
    examWeightPct: number;
  };
  forms: CurriculumFormUnit[];
}
