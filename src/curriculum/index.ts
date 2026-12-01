import { MATHEMATICS_CURRICULUM } from './mathematics';
import { PHYSICS_CURRICULUM } from './physics';
import { COMPUTER_SCIENCE_CURRICULUM } from './computerScience';
import { ALL_PYTHON_LESSONS } from '../data/pythonCourse';
import { STUDIO_TOOLS, SYLLABUS_COURSES } from '../data/syllabusCourses';
import type {
  CurriculumFormUnit,
  CurriculumSubject,
  CurriculumSubjectId,
  CurriculumTopic,
  EducationForm,
} from './types';

export * from './types';
export { MATHEMATICS_CURRICULUM, MATH_SYLLABUS_URL } from './mathematics';
export { PHYSICS_CURRICULUM, PHYSICS_SYLLABUS_URL } from './physics';
export { COMPUTER_SCIENCE_CURRICULUM, CS_SYLLABUS_URL } from './computerScience';

export const CURRICULUM_SUBJECTS: CurriculumSubject[] = [
  MATHEMATICS_CURRICULUM,
  PHYSICS_CURRICULUM,
  COMPUTER_SCIENCE_CURRICULUM,
];

export const ADVANCED_FORMS: EducationForm[] = ['Form V', 'Form VI'];
export const ALL_FORMS: EducationForm[] = [
  'Form I',
  'Form II',
  'Form III',
  'Form IV',
  'Form V',
  'Form VI',
];

export type CourseLevel = 'Beginner' | 'Intermediate';
export type CourseLevelFilter = 'all' | CourseLevel;

export function formatCourseLevel(form: EducationForm): CourseLevel {
  return form === 'Form VI' ? 'Intermediate' : 'Beginner';
}

export function getSubjectCurriculum(
  subjectId: CurriculumSubjectId
): CurriculumSubject {
  return (
    CURRICULUM_SUBJECTS.find((s) => s.id === subjectId) ??
    MATHEMATICS_CURRICULUM
  );
}

export function getFormUnit(
  subjectId: CurriculumSubjectId,
  form: EducationForm
): CurriculumFormUnit | undefined {
  return getSubjectCurriculum(subjectId).forms.find((f) => f.form === form);
}

export function getTopicsForSubjectForm(
  subjectId: CurriculumSubjectId,
  form: EducationForm
): CurriculumTopic[] {
  const formUnit = getFormUnit(subjectId, form);
  if (!formUnit) return [];
  return formUnit.mainCompetences.flatMap((mc) =>
    mc.specificCompetences.flatMap((sc) => sc.topics)
  );
}

export function getAllTopicsForSubject(
  subjectId: CurriculumSubjectId
): CurriculumTopic[] {
  const subject = getSubjectCurriculum(subjectId);
  return subject.forms.flatMap((formUnit) =>
    formUnit.mainCompetences.flatMap((mc) =>
      mc.specificCompetences.flatMap((sc) => sc.topics)
    )
  );
}

export function findTopicById(
  subjectId: CurriculumSubjectId,
  topicId: string
): CurriculumTopic | undefined {
  return getAllTopicsForSubject(subjectId).find((t) => t.id === topicId);
}

export function getSubjectStats(
  subjectId: CurriculumSubjectId,
  form?: EducationForm
): {
  totalTopics: number;
  tieSyllabusCount: number;
  extensionCount: number;
  withAuthoredLessons: number;
  outlineOnlyCount: number;
  withStudioTools: number;
} {
  const topics = form
    ? getTopicsForSubjectForm(subjectId, form)
    : getAllTopicsForSubject(subjectId);

  return {
    totalTopics: topics.length,
    tieSyllabusCount: topics.filter((t) => t.curriculumStatus === 'TIE syllabus')
      .length,
    extensionCount: topics.filter((t) => t.curriculumStatus === 'Extension')
      .length,
    withAuthoredLessons: topics.filter(
      (t) =>
        t.contentStatus.lessons === 'authored' ||
        t.contentStatus.lessons === 'partial'
    ).length,
    outlineOnlyCount: topics.filter(
      (t) => t.contentStatus.lessons === 'planned'
    ).length,
    withStudioTools: topics.filter((t) => t.relatedTools.length > 0).length,
  };
}

export function validateCurriculumIntegrity(): string[] {
  const errors: string[] = [];
  const validToolIds = new Set(STUDIO_TOOLS.map((t) => t.id));
  const validCourseIds = new Set(SYLLABUS_COURSES.map((c) => c.id));
  const validPythonLessonIds = new Set(ALL_PYTHON_LESSONS.map((l) => l.id));

  for (const subject of CURRICULUM_SUBJECTS) {
    const seenTopicIds = new Set<string>();
    for (const formUnit of subject.forms) {
      for (const mc of formUnit.mainCompetences) {
        for (const sc of mc.specificCompetences) {
          for (const topic of sc.topics) {
            if (seenTopicIds.has(topic.id)) {
              errors.push(`Duplicate topic id: ${topic.id}`);
            }
            seenTopicIds.add(topic.id);

            if (topic.subject !== subject.name || topic.subjectId !== subject.id) {
              errors.push(
                `Subject mismatch on ${topic.id}: expected ${subject.name}, got ${topic.subject}`
              );
            }
            if (topic.form !== formUnit.form) {
              errors.push(
                `Form mismatch on ${topic.id}: expected ${formUnit.form}, got ${topic.form}`
              );
            }
            if (topic.mainCompetence !== mc.title) {
              errors.push(`Main competence mismatch on ${topic.id}`);
            }
            if (topic.specificCompetence !== sc.title) {
              errors.push(`Specific competence mismatch on ${topic.id}`);
            }
            if (!topic.officialSourceReference.url || !topic.officialSourceReference.isbn) {
              errors.push(`Missing official source reference on ${topic.id}`);
            }
            for (const toolLink of topic.relatedTools) {
              if (!validToolIds.has(toolLink.toolId)) {
                errors.push(
                  `Invalid toolId "${toolLink.toolId}" on topic ${topic.id}`
                );
              }
            }
            for (const lessonRef of topic.relatedLessons) {
              if (
                lessonRef.linkedCourseId &&
                !validCourseIds.has(lessonRef.linkedCourseId)
              ) {
                errors.push(
                  `Invalid linkedCourseId "${lessonRef.linkedCourseId}" on ${topic.id}`
                );
              }
              if (lessonRef.linkedPythonLessonIds) {
                for (const pyId of lessonRef.linkedPythonLessonIds) {
                  if (!validPythonLessonIds.has(pyId)) {
                    errors.push(
                      `Invalid linkedPythonLessonId "${pyId}" on ${topic.id}`
                    );
                  }
                }
              }
            }
            if (topic.crossSubjectLinks) {
              for (const cross of topic.crossSubjectLinks) {
                const target = findTopicById(cross.subjectId, cross.topicId);
                if (!target || target.form !== cross.form) {
                  errors.push(
                    `Broken crossSubjectLink "${cross.subjectId}/${cross.form}/${cross.topicId}" on ${topic.id}`
                  );
                }
              }
            }
          }
        }
      }
    }
  }

  return errors;
}
