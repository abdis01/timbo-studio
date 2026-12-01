import test from 'node:test';
import assert from 'node:assert/strict';
import { CURRICULUM_SUBJECTS, getTopicsForSubjectForm } from '../index';
import { ALL_STUDY_GUIDES, getTopicStudyGuide } from './index';

test('every active Form V and Form VI curriculum topic has a comprehensive deep study guide', () => {
  const missingGuides: string[] = [];
  let activeTopicCount = 0;

  for (const subject of CURRICULUM_SUBJECTS) {
    for (const formName of ['Form V', 'Form VI'] as const) {
      const topics = getTopicsForSubjectForm(subject.id, formName);
      assert.ok(
        topics.length > 0,
        `Expected active topics for ${subject.id} ${formName}`
      );

      for (const topic of topics) {
        activeTopicCount += 1;
        const guide = getTopicStudyGuide(topic.id);
        if (!guide) {
          missingGuides.push(`${subject.id}:${topic.id}`);
          continue;
        }
        assert.equal(guide.topicId, topic.id);
        assert.ok(
          guide.overview.trim().length >= 160,
          `${topic.id} overview should be detailed and broad (>= 160 chars)`
        );
        assert.ok(
          guide.sections.length >= 3,
          `${topic.id} must have at least 3 comprehensive study sections`
        );
        for (const sec of guide.sections) {
          assert.ok(sec.heading.trim().length > 0, `${topic.id} section heading missing`);
          assert.ok(
            sec.explanation.trim().length >= 120,
            `${topic.id} section "${sec.heading}" needs detailed explanation`
          );
        }
        assert.ok(
          guide.commonMistakes.length >= 2,
          `${topic.id} must include at least 2 common mistakes`
        );
        assert.ok(
          guide.workedExamples.length >= 3,
          `${topic.id} must include at least 3 worked examples`
        );
        assert.ok(
          guide.practiceQuestions.length >= 4,
          `${topic.id} must include at least 4 graded practice questions`
        );
        for (const q of guide.practiceQuestions) {
          assert.ok(q.prompt.trim().length > 0, `${topic.id} practice prompt missing`);
          assert.ok(q.hint.trim().length > 0, `${topic.id} practice hint missing`);
          assert.ok(q.answer.trim().length > 0, `${topic.id} practice answer missing`);
        }
        assert.ok(
          guide.quickRecap.length >= 4,
          `${topic.id} must include at least 4 quick recap points`
        );
      }
    }
  }

  assert.deepEqual(missingGuides, [], `Missing study guides: ${missingGuides.join(', ')}`);
  assert.equal(activeTopicCount, 79);
  assert.equal(Object.keys(ALL_STUDY_GUIDES).length, 79);
});
