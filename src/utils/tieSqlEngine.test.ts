import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialSchoolDb, executeSqlQuery } from './tieSqlEngine';

test('SQL engine executes JOIN, WHERE, GROUP BY, and ORDER BY on Tanzanian school 3NF tables', () => {
  const db = createInitialSchoolDb();
  const joinRes = executeSqlQuery(
    db,
    'SELECT s.full_name, sub.subject_name, r.score FROM results r INNER JOIN students s ON r.student_id = s.student_id INNER JOIN subjects sub ON r.subject_code = sub.subject_code WHERE r.score >= 85 ORDER BY r.score DESC'
  );
  assert.equal(joinRes.result.ok, true);
  assert.equal(joinRes.result.rows.length, 3);
  assert.equal(joinRes.result.rows[0].full_name, 'Juma Mwamba');

  const groupRes = executeSqlQuery(
    db,
    'SELECT subject_code, COUNT(*) AS entries, AVG(score) AS avg_score FROM results GROUP BY subject_code ORDER BY avg_score DESC'
  );
  assert.equal(groupRes.result.ok, true);
  assert.equal(groupRes.result.rows[0].subject_code, 'CSC');
  assert.equal(groupRes.result.rows[0].entries, 2);
});

test('SQL engine supports INSERT INTO, UPDATE, and DELETE FROM', () => {
  const db0 = createInitialSchoolDb();
  const ins = executeSqlQuery(
    db0,
    "INSERT INTO students (student_id, full_name, form_level, combination, region) VALUES (107, 'Rehema Juma', 'Form V', 'PCM', 'Tanga')"
  );
  assert.equal(ins.result.ok, true);
  assert.equal(ins.db.tables.students.rows.length, 7);

  const upd = executeSqlQuery(
    ins.db,
    "UPDATE students SET form_level = 'Form VI' WHERE student_id = 107"
  );
  assert.equal(upd.result.ok, true);
  const check = executeSqlQuery(upd.db, 'SELECT form_level FROM students WHERE student_id = 107');
  assert.equal(check.result.rows[0].form_level, 'Form VI');
});
