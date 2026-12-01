import React, { useState } from 'react';
import {
  createInitialSchoolDb,
  executeSqlQuery,
  type SqlDatabase,
  type SqlQueryResult,
} from '../../utils/tieSqlEngine';
import { Play, RotateCcw } from 'lucide-react';

interface SqlDatabaseLabToolProps {
  initialQuery?: string;
  compact?: boolean;
  onStateChange?: (summary: string) => void;
}

const DEFAULT_QUERY =
  'SELECT s.full_name, s.combination, sub.subject_name, r.score, r.grade FROM results r INNER JOIN students s ON r.student_id = s.student_id INNER JOIN subjects sub ON r.subject_code = sub.subject_code WHERE r.score >= 80 ORDER BY r.score DESC';

const SQL_PRESETS = [
  {
    label: 'JOIN Student Scores',
    sql: DEFAULT_QUERY,
  },
  {
    label: 'GROUP BY Avg Score',
    sql: 'SELECT subject_code, COUNT(*) AS entries, AVG(score) AS avg_score FROM results GROUP BY subject_code ORDER BY avg_score DESC',
  },
  {
    label: 'Filter PCM Students',
    sql: "SELECT student_id, full_name, form_level, region FROM students WHERE combination = 'PCM'",
  },
  {
    label: 'INSERT New Student',
    sql: "INSERT INTO students (student_id, full_name, form_level, combination, region) VALUES (107, 'Rehema Juma', 'Form V', 'PCM', 'Tanga')",
  },
];

export const SqlDatabaseLabTool: React.FC<SqlDatabaseLabToolProps> = ({
  initialQuery = DEFAULT_QUERY,
  compact = false,
  onStateChange,
}) => {
  const [tab, setTab] = useState<'sql' | 'norm'>('sql');
  const [db, setDb] = useState<SqlDatabase>(() => createInitialSchoolDb());
  const [sqlText, setSqlText] = useState(initialQuery);
  const [queryResult, setQueryResult] = useState<SqlQueryResult>(() => {
    const init = executeSqlQuery(createInitialSchoolDb(), initialQuery);
    return init.result;
  });

  const runSql = (query = sqlText) => {
    const out = executeSqlQuery(db, query);
    setDb(out.db);
    setQueryResult(out.result);
    onStateChange?.(`SQL Lab: ${out.result.ok ? out.result.message : out.result.error}`);
  };

  const resetDb = () => {
    const fresh = createInitialSchoolDb();
    const out = executeSqlQuery(fresh, DEFAULT_QUERY);
    setDb(out.db);
    setSqlText(DEFAULT_QUERY);
    setQueryResult(out.result);
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-[3px] rounded-xl apple-subsurface gap-0.5">
          {(
            [
              { id: 'sql', label: 'SQL Query Runner' },
              { id: 'norm', label: '1NF → 2NF → 3NF Guide' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className="px-3 py-1.5 text-xs font-medium rounded-[9px] transition-colors whitespace-nowrap shrink-0"
              style={{
                backgroundColor: tab === item.id ? 'var(--bg-surface)' : 'transparent',
                color: tab === item.id ? 'var(--color-cta)' : 'var(--text-muted)',
                boxShadow: tab === item.id ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
          TIE Form V CS · Topic 2.1 DBMS
        </span>
      </div>

      {tab === 'sql' ? (
        <div className="space-y-3">
          {/* Schema Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            {Object.values(db.tables).map((table) => (
              <div key={table.name} className="p-2.5 rounded-xl apple-surface space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold" style={{ color: 'var(--color-primary)' }}>
                    {table.name}
                  </span>
                  <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {table.rows.length} rows
                  </span>
                </div>
                <div className="font-mono text-[11px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {table.columns
                    .map((c) => (c.name === table.primaryKey ? `${c.name} (PK)` : c.name))
                    .join(', ')}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SQL_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setSqlText(p.sql);
                  runSql(p.sql);
                }}
                className="px-2.5 py-1 text-xs rounded-xl border whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)',
                }}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <textarea
              aria-label="SQL query editor"
              rows={compact ? 2 : 3}
              value={sqlText}
              onChange={(e) => setSqlText(e.target.value)}
              className="w-full p-3 text-xs font-mono rounded-2xl border focus:outline-none leading-relaxed"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => runSql()}
                  className="apple-cta inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" />
                  Run SQL
                </button>
                <button
                  type="button"
                  onClick={resetDb}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl border whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset DB
                </button>
              </div>
              <span
                className="text-xs font-mono"
                style={{ color: queryResult.ok ? 'var(--color-primary)' : 'var(--color-cta)' }}
              >
                {queryResult.ok ? queryResult.message : queryResult.error}
              </span>
            </div>
          </div>

          {queryResult.ok && (
            <div className="rounded-2xl apple-surface overflow-x-auto">
              <table className="w-full text-xs font-mono text-left">
                <thead>
                  <tr className="border-b" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                    {queryResult.columns.map((col) => (
                      <th key={col} className="px-3 py-2 font-semibold whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {queryResult.rows.length === 0 ? (
                    <tr>
                      <td
                        colSpan={Math.max(1, queryResult.columns.length)}
                        className="px-3 py-4 text-center"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Query executed with 0 matching rows.
                      </td>
                    </tr>
                  ) : (
                    queryResult.rows.map((r, i) => (
                      <tr key={i} className="border-b last:border-b-0" style={{ borderColor: 'var(--border-subtle)' }}>
                        {queryResult.columns.map((col) => (
                          <td key={col} className="px-3 py-1.5 whitespace-nowrap" style={{ color: 'var(--text-main)' }}>
                            {String(r[col] ?? 'NULL')}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="p-3.5 rounded-2xl apple-surface space-y-1.5">
            <div className="font-semibold" style={{ color: 'var(--color-cta)' }}>
              1NF — Eliminate Repeating Groups &amp; Ensure Atomic Cells
            </div>
            <p style={{ color: 'var(--text-main)' }}>
              A cell like <code className="font-mono">&quot;MAT:86, PHY:81&quot;</code> violates First Normal Form. Split into one row per student-subject exam mark with primary key <code className="font-mono">(student_id, subject_code)</code>.
            </p>
          </div>
          <div className="p-3.5 rounded-2xl apple-surface space-y-1.5">
            <div className="font-semibold" style={{ color: 'var(--color-primary)' }}>
              2NF — Remove Partial Functional Dependencies
            </div>
            <p style={{ color: 'var(--text-main)' }}>
              In a composite key <code className="font-mono">(student_id, subject_code)</code>, <code className="font-mono">full_name</code> depends only on <code className="font-mono">student_id</code>, and <code className="font-mono">subject_name</code> depends only on <code className="font-mono">subject_code</code>. Move them into separate <code className="font-mono">students</code> and <code className="font-mono">subjects</code> tables.
            </p>
          </div>
          <div className="p-3.5 rounded-2xl apple-surface space-y-1.5">
            <div className="font-semibold" style={{ color: 'var(--color-primary)' }}>
              3NF — Remove Transitive Dependencies
            </div>
            <p style={{ color: 'var(--text-main)' }}>
              Every non-key attribute depends solely on the Primary Key (<code className="font-mono">The Key, the Whole Key, and Nothing but the Key</code>). In our schema, <code className="font-mono">results</code> links <code className="font-mono">students</code> and <code className="font-mono">subjects</code> via foreign keys with zero duplicate student or subject metadata.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
