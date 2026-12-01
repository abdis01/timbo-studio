import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CURRICULUM_SUBJECTS,
  formatCourseLevel,
  getAllTopicsForSubject,
  getFormUnit,
  getSubjectCurriculum,
  getSubjectStats,
  getTopicsForSubjectForm,
  validateCurriculumIntegrity,
} from './index';

test('curriculum integrity validator reports zero errors', () => {
  const errors = validateCurriculumIntegrity();
  assert.deepEqual(errors, []);
});

test('formatCourseLevel maps Form V to Beginner and Form VI to Intermediate', () => {
  assert.equal(formatCourseLevel('Form V'), 'Beginner');
  assert.equal(formatCourseLevel('Form VI'), 'Intermediate');
});

test('strict subject separation keeps official topics in their own subject', () => {
  const mathTopics = getAllTopicsForSubject('mathematics');
  const phyTopics = getAllTopicsForSubject('physics');
  const csTopics = getAllTopicsForSubject('computer-science');

  assert.ok(mathTopics.length >= 15);
  assert.ok(phyTopics.length >= 15);
  assert.ok(csTopics.length >= 12);

  for (const t of mathTopics) assert.equal(t.subject, 'Mathematics');
  for (const t of phyTopics) assert.equal(t.subject, 'Physics');
  for (const t of csTopics) assert.equal(t.subject, 'Computer Science');
});

test('TIE 2023 annual period totals reconcile accurately for Form V and Form VI', () => {
  for (const subject of CURRICULUM_SUBJECTS) {
    const formV = getFormUnit(subject.id, 'Form V');
    const formVI = getFormUnit(subject.id, 'Form VI');
    assert.ok(formV && formV.status === 'active');
    assert.ok(formVI && formVI.status === 'active');

    const sumPeriods = (unit: NonNullable<typeof formV>) =>
      unit.mainCompetences.reduce(
        (acc, mc) =>
          acc +
          mc.specificCompetences.reduce(
            (scAcc, sc) => scAcc + (sc.periodsAllocated ?? 0),
            0
          ),
        0
      );

    if (subject.id === 'mathematics') {
      assert.equal(sumPeriods(formV), 350);
      assert.equal(sumPeriods(formVI), 350);
    } else if (subject.id === 'physics') {
      assert.equal(sumPeriods(formV), 390);
      assert.equal(sumPeriods(formVI), 390);
    } else if (subject.id === 'computer-science') {
      assert.equal(sumPeriods(formV), 350);
      assert.equal(sumPeriods(formVI), 350);
    }
  }
});

test('every topic stores all required TIE curriculum metadata fields', () => {
  for (const subject of CURRICULUM_SUBJECTS) {
    for (const topic of getAllTopicsForSubject(subject.id)) {
      assert.ok(topic.subject);
      assert.ok(topic.form);
      assert.ok(topic.officialTopicName);
      assert.ok(topic.mainCompetence);
      assert.ok(topic.specificCompetence);
      assert.ok(topic.learningObjectives.length > 0);
      assert.ok(topic.subtopics.length > 0);
      assert.ok(Array.isArray(topic.relatedLessons));
      assert.ok(Array.isArray(topic.relatedTools));
      assert.ok(Array.isArray(topic.practiceQuestions));
      assert.ok(topic.officialSourceReference.url.startsWith('https://'));
      assert.ok(
        topic.curriculumStatus === 'TIE syllabus' ||
          topic.curriculumStatus === 'Extension'
      );
    }
  }
});

test('Form I-IV slots are cleanly extensible without altering schema', () => {
  for (const subject of CURRICULUM_SUBJECTS) {
    const f1 = getFormUnit(subject.id, 'Form I');
    assert.ok(f1);
    assert.equal(f1.status, 'planned');
    assert.deepEqual(getTopicsForSubjectForm(subject.id, 'Form I'), []);
  }
});

test('Extension items are separated from official TIE syllabus classification', () => {
  const csStats = getSubjectStats('computer-science');
  const mathStats = getSubjectStats('mathematics');
  const phyStats = getSubjectStats('physics');
  assert.ok(csStats.tieSyllabusCount > 0);
  assert.ok(csStats.extensionCount >= 2);
  assert.ok(mathStats.extensionCount >= 6);
  assert.ok(phyStats.extensionCount >= 6);

  const cs = getSubjectCurriculum('computer-science');
  assert.equal(cs.sourceDocument.isbn, '978-9987-09-794-4');
});
