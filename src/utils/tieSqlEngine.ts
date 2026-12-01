export type SqlValue = string | number | null;
export type SqlRow = Record<string, SqlValue>;

export interface SqlTable {
  name: string;
  primaryKey: string;
  foreignKeys?: Array<{ column: string; references: string }>;
  columns: Array<{ name: string; type: 'INTEGER' | 'TEXT' | 'REAL' }>;
  rows: SqlRow[];
}

export interface SqlDatabase {
  tables: Record<string, SqlTable>;
}

export interface SqlQueryResult {
  ok: boolean;
  error?: string;
  columns: string[];
  rows: SqlRow[];
  message: string;
}

export function createInitialSchoolDb(): SqlDatabase {
  return {
    tables: {
      students: {
        name: 'students',
        primaryKey: 'student_id',
        columns: [
          { name: 'student_id', type: 'INTEGER' },
          { name: 'full_name', type: 'TEXT' },
          { name: 'form_level', type: 'TEXT' },
          { name: 'combination', type: 'TEXT' },
          { name: 'region', type: 'TEXT' },
        ],
        rows: [
          { student_id: 101, full_name: 'Amina Hassan', form_level: 'Form V', combination: 'PCM', region: 'Dar es Salaam' },
          { student_id: 102, full_name: 'Juma Mwamba', form_level: 'Form VI', combination: 'PMC', region: 'Arusha' },
          { student_id: 103, full_name: 'Neema Massawe', form_level: 'Form V', combination: 'PGM', region: 'Kilimanjaro' },
          { student_id: 104, full_name: 'Baraka Nyerere', form_level: 'Form VI', combination: 'PCM', region: 'Mwanza' },
          { student_id: 105, full_name: 'Zawadi Mushi', form_level: 'Form V', combination: 'PMC', region: 'Dodoma' },
          { student_id: 106, full_name: 'Kelvin Shayo', form_level: 'Form VI', combination: 'EGM', region: 'Mbeya' },
        ],
      },
      subjects: {
        name: 'subjects',
        primaryKey: 'subject_code',
        columns: [
          { name: 'subject_code', type: 'TEXT' },
          { name: 'subject_name', type: 'TEXT' },
          { name: 'periods_per_week', type: 'INTEGER' },
        ],
        rows: [
          { subject_code: 'MAT', subject_name: 'Advanced Mathematics', periods_per_week: 10 },
          { subject_code: 'PHY', subject_name: 'Physics', periods_per_week: 10 },
          { subject_code: 'CSC', subject_name: 'Computer Science', periods_per_week: 10 },
          { subject_code: 'CHE', subject_name: 'Chemistry', periods_per_week: 10 },
        ],
      },
      results: {
        name: 'results',
        primaryKey: 'result_id',
        foreignKeys: [
          { column: 'student_id', references: 'students.student_id' },
          { column: 'subject_code', references: 'subjects.subject_code' },
        ],
        columns: [
          { name: 'result_id', type: 'INTEGER' },
          { name: 'student_id', type: 'INTEGER' },
          { name: 'subject_code', type: 'TEXT' },
          { name: 'score', type: 'INTEGER' },
          { name: 'grade', type: 'TEXT' },
        ],
        rows: [
          { result_id: 1, student_id: 101, subject_code: 'MAT', score: 86, grade: 'A' },
          { result_id: 2, student_id: 101, subject_code: 'PHY', score: 81, grade: 'A' },
          { result_id: 3, student_id: 102, subject_code: 'CSC', score: 92, grade: 'A' },
          { result_id: 4, student_id: 102, subject_code: 'MAT', score: 78, grade: 'B' },
          { result_id: 5, student_id: 103, subject_code: 'PHY', score: 74, grade: 'B' },
          { result_id: 6, student_id: 104, subject_code: 'MAT', score: 89, grade: 'A' },
          { result_id: 7, student_id: 105, subject_code: 'CSC', score: 84, grade: 'A' },
          { result_id: 8, student_id: 106, subject_code: 'MAT', score: 68, grade: 'C' },
        ],
      },
    },
  };
}

function cloneDb(db: SqlDatabase): SqlDatabase {
  return {
    tables: Object.fromEntries(
      Object.entries(db.tables).map(([k, t]) => [
        k,
        {
          ...t,
          columns: [...t.columns],
          rows: t.rows.map((r) => ({ ...r })),
        },
      ])
    ),
  };
}

function parseLiteral(raw: string): SqlValue {
  const s = raw.trim();
  if ((s.startsWith("'") && s.endsWith("'")) || (s.startsWith('"') && s.endsWith('"'))) {
    return s.slice(1, -1);
  }
  if (/^null$/i.test(s)) return null;
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  return s;
}

function splitCommaRespectingQuotes(str: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let inQuote: string | null = null;
  let depth = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if ((ch === "'" || ch === '"') && str[i - 1] !== '\\') {
      if (inQuote === ch) inQuote = null;
      else if (!inQuote) inQuote = ch;
      cur += ch;
    } else if (!inQuote && ch === '(') {
      depth++;
      cur += ch;
    } else if (!inQuote && ch === ')') {
      depth = Math.max(0, depth - 1);
      cur += ch;
    } else if (!inQuote && depth === 0 && ch === ',') {
      parts.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function resolveField(row: SqlRow, fieldExpr: string): SqlValue {
  const clean = fieldExpr.trim();
  if (clean in row) return row[clean];
  const bare = clean.includes('.') ? clean.split('.').pop()! : clean;
  if (bare in row) return row[bare];
  // Check suffixed alias columns if present
  const matchKey = Object.keys(row).find((k) => k.toLowerCase() === clean.toLowerCase());
  if (matchKey) return row[matchKey];
  return undefined as unknown as SqlValue;
}

function evaluateCondition(row: SqlRow, clause: string): boolean {
  const orParts = clause.split(/\s+OR\s+/i);
  return orParts.some((orPart) => {
    const andParts = orPart.split(/\s+AND\s+/i);
    return andParts.every((cond) => {
      const likeMatch = cond.match(/^([\w.]+)\s+LIKE\s+(['"].*['"])$/i);
      if (likeMatch) {
        const val = String(resolveField(row, likeMatch[1]) ?? '');
        const pattern = String(parseLiteral(likeMatch[2]) ?? '')
          .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
          .replace(/%/g, '.*')
          .replace(/_/g, '.');
        return new RegExp(`^${pattern}$`, 'i').test(val);
      }

      const cmpMatch = cond.match(/^([\w.]+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
      if (!cmpMatch) {
        throw new Error(`Invalid WHERE condition: "${cond.trim()}"`);
      }
      const leftVal = resolveField(row, cmpMatch[1]);
      const op = cmpMatch[2];
      const rightVal = parseLiteral(cmpMatch[3]);

      if (op === '=') return String(leftVal) === String(rightVal);
      if (op === '!=' || op === '<>') return String(leftVal) !== String(rightVal);
      const ln = Number(leftVal);
      const rn = Number(rightVal);
      if (Number.isNaN(ln) || Number.isNaN(rn)) return false;
      if (op === '>') return ln > rn;
      if (op === '<') return ln < rn;
      if (op === '>=') return ln >= rn;
      if (op === '<=') return ln <= rn;
      return false;
    });
  });
}

function stripTrailingAlias(expr: string): { expr: string; alias?: string } {
  const m = expr.match(/^(.+?)\s+AS\s+([\w]+)$/i);
  if (m) return { expr: m[1].trim(), alias: m[2].trim() };
  return { expr: expr.trim() };
}

function computeAggregate(fn: string, arg: string, groupRows: SqlRow[]): SqlValue {
  const upper = fn.toUpperCase();
  if (upper === 'COUNT') {
    if (arg.trim() === '*') return groupRows.length;
    return groupRows.filter((r) => resolveField(r, arg) !== null && resolveField(r, arg) !== undefined).length;
  }
  const nums = groupRows
    .map((r) => Number(resolveField(r, arg)))
    .filter((n) => Number.isFinite(n));
  if (nums.length === 0) return null;
  if (upper === 'SUM') return nums.reduce((a, b) => a + b, 0);
  if (upper === 'AVG') return Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 100) / 100;
  if (upper === 'MIN') return Math.min(...nums);
  if (upper === 'MAX') return Math.max(...nums);
  return null;
}

export function executeSqlQuery(
  dbInput: SqlDatabase,
  rawSql: string
): { db: SqlDatabase; result: SqlQueryResult } {
  const db = cloneDb(dbInput);
  const sql = rawSql.trim().replace(/;+\s*$/, '').replace(/\s+/g, ' ');

  if (!sql) {
    return {
      db,
      result: { ok: false, error: 'Enter an SQL statement to run.', columns: [], rows: [], message: '' },
    };
  }

  try {
    // INSERT INTO table (col1, col2) VALUES (v1, v2)
    const insertMatch = sql.match(/^INSERT\s+INTO\s+(\w+)\s*\(([^)]+)\)\s*VALUES\s*\(([^)]+)\)$/i);
    if (insertMatch) {
      const tableName = insertMatch[1].toLowerCase();
      const table = db.tables[tableName];
      if (!table) throw new Error(`Unknown table "${insertMatch[1]}".`);
      const cols = splitCommaRespectingQuotes(insertMatch[2]).map((c) => c.trim());
      const vals = splitCommaRespectingQuotes(insertMatch[3]).map(parseLiteral);
      if (cols.length !== vals.length) {
        throw new Error('Column count does not match VALUES count.');
      }
      const newRow: SqlRow = {};
      table.columns.forEach((c) => {
        newRow[c.name] = null;
      });
      cols.forEach((c, idx) => {
        if (!table.columns.some((tc) => tc.name === c)) {
          throw new Error(`Unknown column "${c}" in ${tableName}.`);
        }
        newRow[c] = vals[idx];
      });
      table.rows.push(newRow);
      return {
        db,
        result: {
          ok: true,
          columns: table.columns.map((c) => c.name),
          rows: [newRow],
          message: `1 row inserted into ${tableName}.`,
        },
      };
    }

    // UPDATE table SET col = val [WHERE ...]
    const updateMatch = sql.match(/^UPDATE\s+(\w+)\s+SET\s+(.+?)(?:\s+WHERE\s+(.+))?$/i);
    if (updateMatch) {
      const tableName = updateMatch[1].toLowerCase();
      const table = db.tables[tableName];
      if (!table) throw new Error(`Unknown table "${updateMatch[1]}".`);
      const assignments = splitCommaRespectingQuotes(updateMatch[2]).map((part) => {
        const eqIdx = part.indexOf('=');
        if (eqIdx === -1) throw new Error(`Invalid SET assignment: ${part}`);
        return {
          col: part.slice(0, eqIdx).trim(),
          val: parseLiteral(part.slice(eqIdx + 1)),
        };
      });
      let updated = 0;
      table.rows.forEach((r) => {
        if (!updateMatch[3] || evaluateCondition(r, updateMatch[3])) {
          assignments.forEach((a) => {
            r[a.col] = a.val;
          });
          updated++;
        }
      });
      return {
        db,
        result: {
          ok: true,
          columns: table.columns.map((c) => c.name),
          rows: table.rows,
          message: `${updated} row(s) updated in ${tableName}.`,
        },
      };
    }

    // DELETE FROM table [WHERE ...]
    const deleteMatch = sql.match(/^DELETE\s+FROM\s+(\w+)(?:\s+WHERE\s+(.+))?$/i);
    if (deleteMatch) {
      const tableName = deleteMatch[1].toLowerCase();
      const table = db.tables[tableName];
      if (!table) throw new Error(`Unknown table "${deleteMatch[1]}".`);
      const before = table.rows.length;
      table.rows = deleteMatch[2]
        ? table.rows.filter((r) => !evaluateCondition(r, deleteMatch[2]))
        : [];
      const deleted = before - table.rows.length;
      return {
        db,
        result: {
          ok: true,
          columns: table.columns.map((c) => c.name),
          rows: table.rows,
          message: `${deleted} row(s) deleted from ${tableName}.`,
        },
      };
    }

    // SELECT [DISTINCT] ... FROM table [JOIN ...] [WHERE ...] [GROUP BY ...] [ORDER BY ...] [LIMIT n]
    const selectMatch = sql.match(
      /^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+(\w+)(?:\s+(\w+))?(.*)$/i
    );
    if (!selectMatch) {
      throw new Error('Supported commands: SELECT, INSERT INTO, UPDATE, DELETE FROM.');
    }

    const isDistinct = Boolean(selectMatch[1]);
    const selectClause = selectMatch[2].trim();
    const baseTableName = selectMatch[3].toLowerCase();
    const maybeAlias = selectMatch[4];
    let tail = selectMatch[5] || '';

    const reservedAfterFrom = ['INNER', 'JOIN', 'WHERE', 'GROUP', 'ORDER', 'LIMIT'];
    let baseAlias = baseTableName;
    if (maybeAlias && reservedAfterFrom.includes(maybeAlias.toUpperCase())) {
      tail = `${maybeAlias}${tail}`;
    } else if (maybeAlias) {
      baseAlias = maybeAlias;
    }

    const baseTable = db.tables[baseTableName];
    if (!baseTable) throw new Error(`Unknown table "${selectMatch[3]}". Available: students, subjects, results.`);

    // Prefix keys with alias & keep bare keys when unambiguous
    let workingRows: SqlRow[] = baseTable.rows.map((r) => {
      const combined: SqlRow = {};
      Object.entries(r).forEach(([k, v]) => {
        combined[`${baseAlias}.${k}`] = v;
        combined[`${baseTableName}.${k}`] = v;
        combined[k] = v;
      });
      return combined;
    });
    let availableCols = baseTable.columns.map((c) => c.name);

    // Optional INNER JOIN(s)
    const joinRegex = /^\s*(?:INNER\s+)?JOIN\s+(\w+)(?:\s+(\w+))?\s+ON\s+([\w.]+)\s*=\s*([\w.]+)(.*)$/i;
    let jm = tail.match(joinRegex);
    while (jm) {
      const joinTableName = jm[1].toLowerCase();
      const joinTable = db.tables[joinTableName];
      if (!joinTable) throw new Error(`Unknown joined table "${jm[1]}".`);
      const joinAlias = jm[2] && !reservedAfterFrom.includes(jm[2].toUpperCase()) ? jm[2] : joinTableName;
      const leftKey = jm[3];
      const rightKey = jm[4];
      tail = (jm[2] && reservedAfterFrom.includes(jm[2].toUpperCase()) ? `${jm[2]} ` : '') + (jm[5] || '');

      const nextRows: SqlRow[] = [];
      for (const lRow of workingRows) {
        for (const rRaw of joinTable.rows) {
          const rPrefixed: SqlRow = {};
          Object.entries(rRaw).forEach(([k, v]) => {
            rPrefixed[`${joinAlias}.${k}`] = v;
            rPrefixed[`${joinTableName}.${k}`] = v;
          });
          const mergedCandidate = { ...lRow, ...rPrefixed };
          const lv = resolveField(mergedCandidate, leftKey);
          const rv = resolveField(mergedCandidate, rightKey);
          if (lv !== undefined && rv !== undefined && String(lv) === String(rv)) {
            const finalMerged = { ...lRow };
            Object.entries(rRaw).forEach(([k, v]) => {
              finalMerged[`${joinAlias}.${k}`] = v;
              finalMerged[`${joinTableName}.${k}`] = v;
              if (!(k in finalMerged)) finalMerged[k] = v;
            });
            nextRows.push(finalMerged);
          }
        }
      }
      workingRows = nextRows;
      availableCols = Array.from(new Set([...availableCols, ...joinTable.columns.map((c) => c.name)]));
      jm = tail.match(joinRegex);
    }

    // Extract WHERE, GROUP BY, ORDER BY, LIMIT
    tail = ` ${tail.trim()}`;
    let whereClause = '';
    let groupByClause = '';
    let orderByClause = '';
    let limitNum: number | null = null;

    const limitMatch = tail.match(/\s+LIMIT\s+(\d+)\s*$/i);
    if (limitMatch) {
      limitNum = parseInt(limitMatch[1], 10);
      tail = tail.slice(0, limitMatch.index);
    }
    const orderMatch = tail.match(/\s+ORDER\s+BY\s+([\w.]+(?:\s+(?:ASC|DESC))?)\s*$/i);
    if (orderMatch) {
      orderByClause = orderMatch[1].trim();
      tail = tail.slice(0, orderMatch.index);
    }
    const groupMatch = tail.match(/\s+GROUP\s+BY\s+([\w.]+)\s*$/i);
    if (groupMatch) {
      groupByClause = groupMatch[1].trim();
      tail = tail.slice(0, groupMatch.index);
    }
    const whereMatch = tail.match(/^\s*WHERE\s+(.+)$/i);
    if (whereMatch) {
      whereClause = whereMatch[1].trim();
    } else if (tail.trim()) {
      throw new Error(`Unrecognized SQL clause near "${tail.trim()}".`);
    }

    if (whereClause) {
      workingRows = workingRows.filter((r) => evaluateCondition(r, whereClause));
    }

    const selectItems =
      selectClause === '*'
        ? availableCols.map((c) => ({ expr: c, alias: c }))
        : splitCommaRespectingQuotes(selectClause).map((item) => {
            const { expr, alias } = stripTrailingAlias(item);
            const colLabel =
              alias || (expr.includes('.') && !/\(/.test(expr) ? expr.split('.').pop()! : expr);
            return { expr, alias: colLabel };
          });

    const hasAggregate = selectItems.some((it) =>
      /^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(it.expr)
    );

    let outRows: SqlRow[] = [];
    if (groupByClause || hasAggregate) {
      const groups = new Map<string, SqlRow[]>();
      if (groupByClause) {
        workingRows.forEach((r) => {
          const key = String(resolveField(r, groupByClause) ?? 'NULL');
          const list = groups.get(key) ?? [];
          list.push(r);
          groups.set(key, list);
        });
      } else {
        groups.set('__all__', workingRows);
      }

      groups.forEach((gRows) => {
        const projected: SqlRow = {};
        selectItems.forEach(({ expr, alias }) => {
          const aggMatch = expr.match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(([^)]+)\)$/i);
          if (aggMatch) {
            projected[alias] = computeAggregate(aggMatch[1], aggMatch[2], gRows);
          } else {
            projected[alias] = gRows[0] ? resolveField(gRows[0], expr) : null;
          }
        });
        outRows.push(projected);
      });
    } else {
      outRows = workingRows.map((r) => {
        const projected: SqlRow = {};
        selectItems.forEach(({ expr, alias }) => {
          projected[alias] = resolveField(r, expr) ?? null;
        });
        return projected;
      });
    }

    if (isDistinct) {
      const seen = new Set<string>();
      outRows = outRows.filter((r) => {
        const sig = JSON.stringify(r);
        if (seen.has(sig)) return false;
        seen.add(sig);
        return true;
      });
    }

    if (orderByClause) {
      const [orderColRaw, dirRaw] = orderByClause.split(/\s+/);
      const desc = dirRaw?.toUpperCase() === 'DESC';
      const orderColBare = orderColRaw.includes('.') ? orderColRaw.split('.').pop()! : orderColRaw;
      outRows.sort((a, b) => {
        const av = a[orderColRaw] ?? a[orderColBare];
        const bv = b[orderColRaw] ?? b[orderColBare];
        if (typeof av === 'number' && typeof bv === 'number') {
          return desc ? bv - av : av - bv;
        }
        return desc
          ? String(bv ?? '').localeCompare(String(av ?? ''))
          : String(av ?? '').localeCompare(String(bv ?? ''));
      });
    }

    if (limitNum !== null) {
      outRows = outRows.slice(0, limitNum);
    }

    const outColumns = selectItems.map((s) => s.alias);
    return {
      db,
      result: {
        ok: true,
        columns: outColumns,
        rows: outRows,
        message: `${outRows.length} row(s) returned.`,
      },
    };
  } catch (err: unknown) {
    return {
      db,
      result: {
        ok: false,
        error: err instanceof Error ? err.message : 'SQL syntax error.',
        columns: [],
        rows: [],
        message: '',
      },
    };
  }
}
