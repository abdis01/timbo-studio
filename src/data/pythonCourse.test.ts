import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_PYTHON_LESSONS } from './pythonCourse';
import { runEducationalCode } from '../utils/codeRunner';

test('Every Python course lesson snippet and solution executes cleanly without errors', () => {
  assert.equal(ALL_PYTHON_LESSONS.length, 16);

  for (const lesson of ALL_PYTHON_LESSONS) {
    assert.ok(lesson.walkthrough.length > 0, `Lesson ${lesson.id} should include walkthrough steps`);
    const mainRes = runEducationalCode(lesson.codeSnippet, 'python');
    assert.equal(
      mainRes.ok,
      true,
      `Lesson ${lesson.id} snippet failed: ${mainRes.error ?? 'unknown'}`
    );
    assert.ok(
      mainRes.stdout.length > 0,
      `Lesson ${lesson.id} snippet should produce stdout`
    );

    const solRes = runEducationalCode(lesson.challenge.solutionCode, 'python');
    assert.equal(
      solRes.ok,
      true,
      `Lesson ${lesson.id} challenge solution failed: ${solRes.error ?? 'unknown'}`
    );
    assert.ok(
      solRes.stdout.length > 0,
      `Lesson ${lesson.id} challenge solution should produce stdout`
    );
  }
});
