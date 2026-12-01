import type { CurriculumSubject, OfficialSourceReference } from './types';

export const MATH_SYLLABUS_URL =
  'https://www.tie.go.tz/uploads/documents/sw-1727267396-Advanced%20Mathematics.pdf';

const mathSource = (
  section: string,
  pages: string
): OfficialSourceReference => ({
  documentTitle:
    'Mathematics Syllabus for Advanced Secondary Education Form V–VI',
  editionYear: 2023,
  isbn: '978-9987-09-826-2',
  section,
  pages,
  url: MATH_SYLLABUS_URL,
});

export const MATHEMATICS_CURRICULUM: CurriculumSubject = {
  id: 'mathematics',
  name: 'Mathematics',
  tagline:
    'Official TIE Advanced Mathematics Form V–VI: functions, calculus, set theory & logic, algebra, differential equations, numerical methods, conics, vectors, complex numbers, and statistics.',
  sourceDocument: {
    title: 'Mathematics Syllabus for Advanced Secondary Education Form V–VI',
    publisher: 'Tanzania Institute of Education (TIE)',
    year: 2023,
    isbn: '978-9987-09-826-2',
    url: MATH_SYLLABUS_URL,
    periodsPerWeek: 10,
    caWeightPct: 30,
    examWeightPct: 70,
  },
  forms: [
    {
      form: 'Form V',
      level: 'A-Level',
      totalPeriodsPerYear: 350,
      status: 'active',
      mainCompetences: [
        {
          id: 'math-v-mc1',
          code: '1.0',
          title: 'Demonstrate mastery of some advanced concepts in Mathematics',
          specificCompetences: [
            {
              id: 'math-v-sc1-1',
              code: '1.1',
              title:
                'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
              periodsAllocated: 110,
              topics: [
                {
                  id: 'math-v-functions',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(a)',
                  officialTopicName: 'Functions',
                  learningObjectives: [
                    'Determine domain, range, and graphical behaviour of polynomial, rational, composite, exponential, and logarithmic functions.',
                    'Identify vertical/horizontal asymptotes and evaluate composite functions accurately.',
                  ],
                  subtopics: [
                    { id: 'fn-polynomial', title: 'Polynomial functions', status: 'planned' },
                    { id: 'fn-rational', title: 'Rational functions & asymptotes', status: 'planned' },
                    { id: 'fn-composite', title: 'Composite functions', status: 'planned' },
                    { id: 'fn-exponential', title: 'Exponential functions', status: 'planned' },
                    { id: 'fn-logarithmic', title: 'Logarithmic functions', status: 'planned' },
                  ],
                  periodsAllocated: 110,
                  periodScopeNote: '110 periods shared across SC 1.1(a)–(d)',
                  suggestedResources: [
                    'Mathematical software (Maple, GeoGebra, MATLAB)',
                    'Graphing tools',
                  ],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus Plotter',
                      reason: 'Inspect polynomial, rational, exponential, and logarithmic curves interactively.',
                      preset: { toolId: 'plot-2d', expression: 'exp(0.5*x) - 2' },
                    },
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Evaluate compositions, algebraic simplifications, and logarithmic values.',
                      preset: { toolId: 'cas-math', expression: 'log(100, 10) + exp(1)' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, Main Competence 1.0, Specific Competence 1.1(a), p. 8.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 3 · SC 1.1(a)', 'p. 8'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Full lesson notes for polynomial, rational, composite, exponential, and logarithmic functions are not yet authored.',
                      'Worked examples and NECTA-style practice exercises for Functions are pending.',
                    ],
                  },
                },
                {
                  id: 'math-v-linear-programming',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(b)',
                  officialTopicName: 'Linear Programming (Transportation Problems)',
                  learningObjectives: [
                    'Formulate transportation linear programming models with two sources and two destinations.',
                    'Extend formulation and optimization to problems with two sources and three destinations.',
                  ],
                  subtopics: [
                    {
                      id: 'lp-2x2',
                      title: 'Transportation problems: two sources and two destinations',
                      status: 'planned',
                    },
                    {
                      id: 'lp-2x3',
                      title: 'Transportation problems: two sources and three destinations',
                      status: 'planned',
                    },
                  ],
                  periodsAllocated: 110,
                  periodScopeNote: '110 periods shared across SC 1.1(a)–(d)',
                  suggestedResources: [
                    'Mathematical software (Maple, GeoGebra, MATLAB, Mathematica)',
                    'Spreadsheet optimisation tables',
                  ],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Verify objective cost expressions and linear constraint substitutions.',
                      preset: { toolId: 'cas-math', expression: '12*x + 15*y' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.1(b), pp. 8–9.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 3 · SC 1.1(b)', 'pp. 8–9'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Transportation tableau lessons (2×2 and 2×3) and interactive simplex/transportation solver are not yet built.',
                      'Worked examples and practice exercises are pending.',
                    ],
                  },
                },
                {
                  id: 'math-v-coordinate-geometry',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(c)',
                  officialTopicName: 'Coordinate Geometry (Lines, Locus & Circles)',
                  learningObjectives: [
                    'Find the angle between two straight lines and the perpendicular distance from a point to a line.',
                    'Derive the locus of a moving point, apply the ratio theorem, and determine equations and tangents of a circle.',
                  ],
                  subtopics: [
                    { id: 'cg-angle-lines', title: 'Angle between two lines', status: 'planned' },
                    {
                      id: 'cg-perp-distance',
                      title: 'Perpendicular distance from a point to a line',
                      status: 'planned',
                    },
                    { id: 'cg-locus', title: 'Locus of a moving point', status: 'planned' },
                    { id: 'cg-ratio', title: 'Ratio theorem', status: 'planned' },
                    { id: 'cg-circle', title: 'Equations of a circle', status: 'planned' },
                  ],
                  periodsAllocated: 110,
                  periodScopeNote: '110 periods shared across SC 1.1(a)–(d)',
                  suggestedResources: ['GeoGebra', 'MATLAB', 'Rulers & graph paper'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus Plotter',
                      reason: 'Plot intersecting straight lines and circle upper/lower branches.',
                      preset: { toolId: 'plot-2d', expression: 'sqrt(25 - x^2)' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.1(c), pp. 9–10.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  crossSubjectLinks: [
                    {
                      subjectId: 'mathematics',
                      form: 'Form VI',
                      topicId: 'math-vi-conics-polar',
                      label: 'Form VI Conics & Polar Coordinates',
                      relation: 'Extends circle equations into parabola, ellipse, hyperbola, and polar forms.',
                    },
                  ],
                  officialSourceReference: mathSource('Table 3 · SC 1.1(c)', 'pp. 9–10'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Dedicated Form V lessons for angle between lines, perpendicular distance, locus, ratio theorem, and circles are not yet authored.',
                      'Practice exercises are pending.',
                    ],
                  },
                },
                {
                  id: 'math-v-trigonometry',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(d)',
                  officialTopicName: 'Trigonometry',
                  learningObjectives: [
                    'Apply trigonometric ratios, small-angle approximations, compound-angle formulae, and factor formulae.',
                    'Solve trigonometric equations and graph trigonometric and inverse trigonometric functions with domain and range.',
                  ],
                  subtopics: [
                    { id: 'trig-ratios', title: 'Trigonometric ratios & identities', status: 'planned' },
                    { id: 'trig-small', title: 'Small-angle approximations', status: 'planned' },
                    {
                      id: 'trig-compound',
                      title: 'Compound angles & factor formulae',
                      status: 'planned',
                    },
                    { id: 'trig-equations', title: 'Trigonometric equations', status: 'planned' },
                    {
                      id: 'trig-inverse-graphs',
                      title: 'Inverse trigonometric functions, graphs, domain & range',
                      status: 'planned',
                    },
                  ],
                  periodsAllocated: 110,
                  periodScopeNote: '110 periods shared across SC 1.1(a)–(d)',
                  suggestedResources: ['GeoGebra', 'Scientific calculators', 'Animated unit-circle visualisations'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus Plotter',
                      reason: 'Plot sin, cos, tan, compound waves, and inverse graphs.',
                      preset: { toolId: 'plot-2d', expression: 'sin(x) + 0.5*cos(2*x)' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.1(d), pp. 10–11.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  crossSubjectLinks: [
                    {
                      subjectId: 'physics',
                      form: 'Form V',
                      topicId: 'phy-v-waves',
                      label: 'Physics Form V: Vibrations and Waves',
                      relation: 'Uses harmonic superposition and factor formulae directly.',
                    },
                  ],
                  officialSourceReference: mathSource('Table 3 · SC 1.1(d)', 'pp. 10–11'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Lessons, derivations for factor formulae, and inverse trigonometry exercises are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'math-v-sc1-2',
              code: '1.2',
              title: 'Demonstrate basic understanding of calculus',
              periodsAllocated: 90,
              topics: [
                {
                  id: 'math-v-differentiation',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.2',
                  specificCompetence: 'Demonstrate basic understanding of calculus',
                  activityCode: '1.2(a)',
                  officialTopicName: 'Differentiation',
                  learningObjectives: [
                    'Differentiate functions from first principles and using power, chain, product, and quotient rules.',
                    'Compute partial derivatives of multivariable functions.',
                  ],
                  subtopics: [
                    { id: 'diff-first-principles', title: 'Differentiation from first principles', status: 'authored' },
                    { id: 'diff-rules', title: 'Power, chain, product & quotient rules', status: 'planned' },
                    { id: 'diff-partial', title: 'Partial derivatives', status: 'planned' },
                  ],
                  periodsAllocated: 90,
                  periodScopeNote: '90 periods shared across SC 1.2(a)–(d)',
                  suggestedResources: ['Maple', 'GeoGebra', 'MATLAB', '2D/3D Calculus plotters'],
                  relatedLessons: [
                    {
                      id: 'lesson-math-diff-intro',
                      title: 'Tangents, First Principles & Critical Points',
                      summary:
                        'Interactive lesson covering first-principle limits and derivative tangent slopes with live 2D curve inspection.',
                      linkedCourseId: 'tz-math-calculus',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'calculus',
                      equations: ["f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}"],
                      keyTakeaways: [
                        "f'(x) measures instantaneous rate of change and tangent slope.",
                      ],
                    },
                  ],
                  workedExamples: [
                    {
                      id: 'we-math-diff-stationary',
                      title: 'Stationary Points of a Cubic Function',
                      problem: 'Find the stationary points of $f(x) = x^3 - 3x + 1$.',
                      solution:
                        "$f'(x) = 3x^2 - 3 = 0 \\implies x = \\pm 1$, giving local maximum $(-1, 3)$ and local minimum $(1, -1)$.",
                    },
                  ],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus',
                      reason: 'Inspect tangent slopes f\'(x) dynamically along any curve.',
                      preset: { toolId: 'plot-2d', expression: 'x^3 - 3*x + 1' },
                    },
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Differentiate symbolic expressions algebraically.',
                      preset: { toolId: 'cas-math', expression: 'x^3 - 3*x + 1' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.2(a), pp. 11–12.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 3 · SC 1.2(a)', 'pp. 11–12'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'partial',
                    exercises: 'planned',
                    missingNotes: [
                      'Dedicated lessons for chain/product/quotient rules and partial derivatives are still planned.',
                      'Practice exercise set is not yet authored.',
                    ],
                  },
                },
                {
                  id: 'math-v-diff-applications',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.2',
                  specificCompetence: 'Demonstrate basic understanding of calculus',
                  activityCode: '1.2(b)',
                  officialTopicName: 'Applications of Differentiation',
                  learningObjectives: [
                    'Determine the nature of stationary points (maxima, minima, inflexion).',
                    'Solve problems involving rates of change, small changes, and Taylor/Maclaurin series expansions.',
                  ],
                  subtopics: [
                    { id: 'appdiff-stationary', title: 'Nature of stationary points', status: 'authored' },
                    { id: 'appdiff-rates', title: 'Rates of change', status: 'planned' },
                    { id: 'appdiff-small', title: 'Small changes', status: 'planned' },
                    { id: 'appdiff-series', title: 'Series expansions', status: 'planned' },
                  ],
                  periodsAllocated: 90,
                  periodScopeNote: '90 periods shared across SC 1.2(a)–(d)',
                  suggestedResources: ['Graphing calculators', 'GeoGebra', 'Maple'],
                  relatedLessons: [
                    {
                      id: 'lesson-math-appdiff',
                      title: 'Maxima, Minima & Turning Points',
                      summary:
                        'Locating critical turning points where f\'(x) = 0 and inspecting curvature.',
                      linkedCourseId: 'tz-math-calculus',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'calculus',
                    },
                  ],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus',
                      reason: 'Verify stationary turning points visually on the graph.',
                      preset: { toolId: 'plot-2d', expression: 'x^3 - 3*x + 1' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.2(b), pp. 12–13.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 3 · SC 1.2(b)', 'pp. 12–13'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Rates of change, small changes, and Taylor/Maclaurin series lessons and exercises are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'math-v-integration',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.2',
                  specificCompetence: 'Demonstrate basic understanding of calculus',
                  activityCode: '1.2(c)',
                  officialTopicName: 'Integration',
                  learningObjectives: [
                    'Evaluate indefinite and definite integrals by substitution, integration by parts, and partial fractions.',
                  ],
                  subtopics: [
                    { id: 'int-parts', title: 'Integration by parts', status: 'planned' },
                    { id: 'int-substitution', title: 'Integration by substitution', status: 'planned' },
                    { id: 'int-partial-fractions', title: 'Integration by partial fractions', status: 'planned' },
                  ],
                  periodsAllocated: 90,
                  periodScopeNote: '90 periods shared across SC 1.2(a)–(d)',
                  suggestedResources: ['Maple', 'MATLAB', '2D Calculus Simpson integrator'],
                  relatedLessons: [
                    {
                      id: 'lesson-math-int-core',
                      title: 'Definite Integrals & Fundamental Theorem',
                      summary:
                        'Introduction to integration as accumulated signed area bounded on [a, b].',
                      linkedCourseId: 'tz-math-calculus',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'calculus',
                      equations: ['\\int_a^b f(x)\\,dx = F(b) - F(a)'],
                    },
                  ],
                  workedExamples: [
                    {
                      id: 'we-math-int-cubic',
                      title: 'Definite Integral on [0, 2]',
                      problem: 'Evaluate $\\int_0^2 (x^3 - 3x + 1)\\,dx$.',
                      solution:
                        '$[\\frac{x^4}{4} - \\frac{3x^2}{2} + x]_0^2 = 4 - 6 + 2 = 0$.',
                    },
                  ],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus',
                      reason: 'Shade signed area and verify Simpson numerical integrals.',
                      preset: { toolId: 'plot-2d', expression: 'x^3 - 3*x + 1' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.2(c), pp. 13–14.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 3 · SC 1.2(c)', 'pp. 13–14'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'partial',
                    exercises: 'planned',
                    missingNotes: [
                      'Step-by-step lessons on integration by parts, u-substitution, and partial fractions are not yet authored.',
                      'Practice exercises are pending.',
                    ],
                  },
                },
                {
                  id: 'math-v-int-applications',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.2',
                  specificCompetence: 'Demonstrate basic understanding of calculus',
                  activityCode: '1.2(d)',
                  officialTopicName: 'Applications of Integration',
                  learningObjectives: [
                    'Calculate areas enclosed by curves, volumes of solids of revolution, and arc lengths.',
                  ],
                  subtopics: [
                    { id: 'appint-area', title: 'Area enclosed by a curve', status: 'authored' },
                    { id: 'appint-volume', title: 'Volume of a solid of revolution', status: 'planned' },
                    { id: 'appint-arc', title: 'Length of an arc', status: 'planned' },
                  ],
                  periodsAllocated: 90,
                  periodScopeNote: '90 periods shared across SC 1.2(a)–(d)',
                  suggestedResources: ['GeoGebra', '3D Surface Plotter', '2D Calculus tool'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus',
                      reason: 'Compute area enclosed by curves over [a, b].',
                      preset: { toolId: 'plot-2d', expression: 'x^2' },
                    },
                    {
                      toolId: 'surface-3d',
                      label: '3D Solids & Vectors',
                      reason: 'Revolve y = f(x) around the x-axis and verify V = π∫y² dx.',
                      preset: {
                        toolId: 'surface-3d',
                        vector3dMode: 'revolution',
                        surfaceFormula: '0.5 * x + 0.4',
                      },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.2(d), pp. 14–15.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 3 · SC 1.2(d)', 'pp. 14–15'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Lessons and worked examples for solids of revolution and arc length are not yet authored.',
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'math-v-mc2',
          code: '2.0',
          title: 'Demonstrate mastery of set theory and logic',
          specificCompetences: [
            {
              id: 'math-v-sc2-1',
              code: '2.1',
              title: 'Demonstrate an advanced understanding of set theory and logic',
              periodsAllocated: 56,
              topics: [
                {
                  id: 'math-v-set-theory',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Demonstrate mastery of set theory and logic',
                  specificCompetenceCode: '2.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of set theory and logic',
                  activityCode: '2.1(a)–(b)',
                  officialTopicName: 'Set Theory',
                  learningObjectives: [
                    'Perform set operations, simplify set expressions using laws of set algebra, and solve cardinality problems.',
                    'Organise, create, and categorise real-world collections using sets and Venn diagrams.',
                  ],
                  subtopics: [
                    { id: 'set-operations', title: 'Set operations & Venn diagrams', status: 'planned' },
                    { id: 'set-algebra', title: 'Laws & simplification of set expressions', status: 'planned' },
                    { id: 'set-cardinality', title: 'Cardinality of finite sets', status: 'planned' },
                  ],
                  periodsAllocated: 56,
                  periodScopeNote: '56 periods shared across SC 2.1(a)–(d)',
                  suggestedResources: ['Venn diagram kits', 'Mathematical software'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'set-logic',
                      label: 'Sets, Venn & Truth Tables',
                      reason: 'Shade 2-set and 3-set Venn regions and solve n(A∪B∪C) inclusion-exclusion problems.',
                      preset: { toolId: 'set-logic', setLogicMode: 'venn' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 2.1(a)–(b), pp. 15–16.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 3 · SC 2.1(a)–(b)', 'pp. 15–16'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Set theory lessons, worked examples, and interactive Venn diagram tool are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'math-v-logic',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Demonstrate mastery of set theory and logic',
                  specificCompetenceCode: '2.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of set theory and logic',
                  activityCode: '2.1(c)–(d)',
                  officialTopicName: 'Logic & Electrical Switching Networks',
                  learningObjectives: [
                    'Evaluate propositions and logical connectives using truth tables and laws of logic.',
                    'Test validity of arguments and translate logical statements into electrical switching networks.',
                  ],
                  subtopics: [
                    { id: 'logic-connectives', title: 'Logical connectives & propositions', status: 'planned' },
                    { id: 'logic-arguments', title: 'Arguments & validity proofs', status: 'planned' },
                    { id: 'logic-circuits', title: 'Electrical switching networks', status: 'planned' },
                  ],
                  periodsAllocated: 56,
                  periodScopeNote: '56 periods shared across SC 2.1(a)–(d)',
                  suggestedResources: ['Truth table handouts', 'Switching circuit kits'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'set-logic',
                      label: 'Sets, Venn & Truth Tables',
                      reason: 'Generate truth tables, verify tautologies/De Morgan laws, and map to switching circuits.',
                      preset: { toolId: 'set-logic', setLogicMode: 'truth-table' },
                    },
                    {
                      toolId: 'logic-gates',
                      label: 'Logic Gates & Adders',
                      reason: 'Test physical switching-equivalent logic gates.',
                      preset: { toolId: 'logic-gates', logicGatePreset: 'gates' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 2.1(c)–(d), pp. 16–17.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  crossSubjectLinks: [
                    {
                      subjectId: 'computer-science',
                      form: 'Form V',
                      topicId: 'cs-v-boolean-gates',
                      label: 'Computer Science Form V: Boolean Algebra & Logic Gates',
                      relation: 'Applies identical Boolean connectives and truth tables to hardware gates.',
                    },
                  ],
                  officialSourceReference: mathSource('Table 3 · SC 2.1(c)–(d)', 'pp. 16–17'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Logic lessons, truth-table generator, and switching network exercises are not yet built.',
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'math-v-mc3',
          code: '3.0',
          title: 'Demonstrate mastery of advanced algebra',
          specificCompetences: [
            {
              id: 'math-v-sc3-1',
              code: '3.1',
              title: 'Demonstrate an advanced understanding of algebra',
              periodsAllocated: 94,
              topics: [
                {
                  id: 'math-v-algebra',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '3.0',
                  mainCompetence: 'Demonstrate mastery of advanced algebra',
                  specificCompetenceCode: '3.1',
                  specificCompetence: 'Demonstrate an advanced understanding of algebra',
                  activityCode: '3.1',
                  officialTopicName: 'Advanced Algebra',
                  learningObjectives: [
                    'Sum finite series of natural numbers, squares, and cubes.',
                    'Solve problems with roots of equations, quadratic/rational inequalities, 3×3 matrices, partial fractions, mathematical induction, and the binomial theorem.',
                  ],
                  subtopics: [
                    { id: 'alg-series', title: 'Series of squares & cubes of natural numbers', status: 'planned' },
                    { id: 'alg-roots', title: 'Roots of polynomial equations', status: 'planned' },
                    { id: 'alg-inequalities', title: 'Quadratic & rational inequalities', status: 'planned' },
                    { id: 'alg-matrices', title: '3×3 Matrices, determinants & inverses', status: 'authored' },
                    { id: 'alg-partial', title: 'Partial fractions', status: 'planned' },
                    { id: 'alg-induction', title: 'Mathematical induction', status: 'planned' },
                    { id: 'alg-binomial', title: 'Binomial theorem', status: 'planned' },
                  ],
                  periodsAllocated: 94,
                  suggestedResources: ['Scientific calculators', 'CAS Matrix evaluator', 'Maple'],
                  relatedLessons: [
                    {
                      id: 'lesson-math-matrices-bridge',
                      title: 'Determinants & Linear Transformations (Matrix Intro)',
                      summary:
                        'Introductory determinant geometry paired with the CAS matrix engine.',
                      linkedCourseId: 'tz-math-matrices',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'vectors',
                      equations: ['\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc'],
                    },
                  ],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Evaluate determinants, inverses, and algebraic expansions.',
                      preset: { toolId: 'cas-math', expression: 'det([[2, 1, 0], [0, 3, 1], [1, 0, 2]])' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 3.1, pp. 17–19.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 3 · SC 3.1', 'pp. 17–19'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Lessons for series summation, inequalities, partial fractions, induction, binomial theorem, and full 3×3 systems are not yet authored.',
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'math-v-mc4',
          code: '4.0',
          title: 'Conduct a project in Mathematics',
          specificCompetences: [
            {
              id: 'math-v-sc4-1',
              code: '4.1',
              title: 'Carry out a project in Mathematics',
              periodsAllocated: null,
              assessmentNote: 'Begun in Form V and completed in Form VI (54 periods in Form VI).',
              topics: [
                {
                  id: 'math-v-project',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '4.0',
                  mainCompetence: 'Conduct a project in Mathematics',
                  specificCompetenceCode: '4.1',
                  specificCompetence: 'Carry out a project in Mathematics',
                  activityCode: '4.1',
                  officialTopicName: 'Mathematics Research Project (Initiation)',
                  learningObjectives: [
                    'Identify a real-world problem in the community solvable with mathematical modelling and begin investigation.',
                  ],
                  subtopics: [
                    { id: 'proj-v-topic', title: 'Problem formulation & literature search', status: 'planned' },
                    { id: 'proj-v-data', title: 'Initial mathematical modelling & data plan', status: 'planned' },
                  ],
                  periodsAllocated: null,
                  periodScopeNote: 'Continuous Form V phase; 54 periods allocated for Form VI completion',
                  suggestedResources: ['MATLAB', 'Maple', 'Field data collection tools'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus',
                      reason: 'Fit and visualise mathematical project curves.',
                      preset: { toolId: 'plot-2d', expression: '2*x + 1' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 4.1, p. 19.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 3 · SC 4.1', 'p. 19'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Project rubric templates and guided modelling worksheets are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'math-v-sc-ext-broad',
              code: 'EXT',
              title: 'Extended Pure Mathematics & Proof Foundations',
              periodsAllocated: null,
              topics: [
                {
                  id: 'math-ext-number-theory',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '4.0',
                  mainCompetence: 'Conduct a project in Mathematics',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Pure Mathematics & Proof Foundations',
                  activityCode: 'EXT-NT',
                  officialTopicName: 'Number Theory, Modular Arithmetic & Proof Methods',
                  learningObjectives: [
                    'Compute GCDs via the Euclidean Algorithm and solve linear congruences.',
                    'Construct rigorous proofs using mathematical induction, contradiction, and Fermat’s Little Theorem.',
                  ],
                  subtopics: [
                    { id: 'nt-divisibility', title: 'Divisibility, primes & Euclidean algorithm', status: 'authored' },
                    { id: 'nt-modular', title: 'Modular arithmetic & congruences', status: 'authored' },
                    { id: 'nt-proofs', title: 'Induction, contradiction & contrapositive proofs', status: 'authored' },
                    { id: 'nt-fermat', title: 'Fermat’s Little Theorem & public-key link', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['CAS & Symbolic Math', 'Sets & Logic Studio'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Verify modular remainders and integer prime factorisations.',
                      preset: { toolId: 'cas-math', expression: 'mod(7^10, 11)' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended Mathematics Track',
                      detail: 'Foundational proof theory and integer arithmetic.',
                    },
                  ],
                  officialSourceReference: mathSource('Extension · Number Theory', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
                {
                  id: 'math-ext-sequences-series',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '4.0',
                  mainCompetence: 'Conduct a project in Mathematics',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Pure Mathematics & Proof Foundations',
                  activityCode: 'EXT-SEQ',
                  officialTopicName: 'Sequences, Infinite Series & Taylor Polynomials',
                  learningObjectives: [
                    'Test infinite series for convergence using Ratio, Comparison, and Geometric tests.',
                    'Build Maclaurin and Taylor series approximations for sin(x), cos(x), e^x, and ln(1+x).',
                  ],
                  subtopics: [
                    { id: 'seq-apgp', title: 'Arithmetic, geometric & telescoping sums', status: 'authored' },
                    { id: 'seq-tests', title: 'Convergence tests (Ratio, Comparison, Alternating)', status: 'authored' },
                    { id: 'seq-taylor', title: 'Maclaurin & Taylor power series expansions', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['2D Plotter', 'CAS & Symbolic Math'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus Plotter',
                      reason: 'Compare e^x or sin(x) against its Taylor polynomial approximations.',
                      preset: { toolId: 'plot-2d', expression: 'x - x^3/6 + x^5/120' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended Mathematics Track',
                      detail: 'Infinite series, convergence radii, and polynomial approximations.',
                    },
                  ],
                  officialSourceReference: mathSource('Extension · Infinite Series', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
                {
                  id: 'math-ext-linear-algebra',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form V',
                  mainCompetenceCode: '4.0',
                  mainCompetence: 'Conduct a project in Mathematics',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Pure Mathematics & Proof Foundations',
                  activityCode: 'EXT-LA',
                  officialTopicName: 'Linear Algebra: Vector Spaces, Rank & Eigenvalues',
                  learningObjectives: [
                    'Understand linear transformations, span, basis, rank, and null space.',
                    'Compute eigenvalues and eigenvectors of 2x2 and 3x3 matrices to diagonalize systems.',
                  ],
                  subtopics: [
                    { id: 'la-spaces', title: 'Vector spaces, linear independence & basis', status: 'authored' },
                    { id: 'la-transforms', title: 'Matrices as geometric linear transformations', status: 'authored' },
                    { id: 'la-eigen', title: 'Characteristic polynomial, eigenvalues & eigenvectors', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['CAS & Matrices Studio', '3D Vectors Studio'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Matrices (3×3)',
                      reason: 'Evaluate determinants and matrix products interactively.',
                      preset: { toolId: 'cas-math', expression: 'det([[4, 1], [2, 3]])' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended Mathematics Track',
                      detail: 'Bridges matrices and vectors into machine learning and quantum mechanics.',
                    },
                  ],
                  officialSourceReference: mathSource('Extension · Linear Algebra', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      form: 'Form VI',
      level: 'A-Level',
      totalPeriodsPerYear: 350,
      status: 'active',
      mainCompetences: [
        {
          id: 'math-vi-mc1',
          code: '1.0',
          title: 'Demonstrate mastery of some advanced concepts in Mathematics',
          specificCompetences: [
            {
              id: 'math-vi-sc1-1',
              code: '1.1',
              title:
                'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
              periodsAllocated: 170,
              topics: [
                {
                  id: 'math-vi-hyperbolic',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(a)',
                  officialTopicName: 'Hyperbolic Functions',
                  learningObjectives: [
                    'Define hyperbolic functions, derive their logarithmic forms and series expansions, and differentiate and integrate them.',
                  ],
                  subtopics: [
                    { id: 'hyp-def', title: 'Definitions & logarithmic forms', status: 'planned' },
                    { id: 'hyp-series', title: 'Series of cosh x and sinh x', status: 'planned' },
                    { id: 'hyp-calc', title: 'Derivatives & integrals of hyperbolic functions', status: 'planned' },
                  ],
                  periodsAllocated: 170,
                  periodScopeNote: '170 periods shared across SC 1.1(a)–(j)',
                  suggestedResources: ['2D Curve plotter', 'Maple', 'GeoGebra'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus',
                      reason: 'Plot cosh(x), sinh(x), and tanh(x) curves and tangents.',
                      preset: { toolId: 'plot-2d', expression: 'cosh(x)' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(a), p. 20.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 4 · SC 1.1(a)', 'p. 20'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Hyperbolic identities, inverse logarithmic derivations, and practice sets are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'math-vi-probability',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(b)',
                  officialTopicName: 'Probability Theory',
                  learningObjectives: [
                    'Apply counting principles (permutations and combinations), independent/dependent event rules, and discrete/continuous probability distributions.',
                  ],
                  subtopics: [
                    { id: 'prob-counting', title: 'Counting principles (nPr, nCr)', status: 'authored' },
                    { id: 'prob-events', title: 'Independent & dependent events', status: 'planned' },
                    { id: 'prob-dist', title: 'Probability distributions (Binomial, Poisson, Normal)', status: 'authored' },
                  ],
                  periodsAllocated: 170,
                  periodScopeNote: '170 periods shared across SC 1.1(a)–(j)',
                  suggestedResources: ['Probability curve plotter', 'Scientific calculators'],
                  relatedLessons: [
                    {
                      id: 'lesson-math-prob-authored',
                      title: 'Combinatorics & Normal Density Curves',
                      summary:
                        'Discrete counting principles paired with binomial and normal PDF exploration.',
                      linkedCourseId: 'tz-math-probability',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'probability',
                      equations: [
                        'P(X = k) = \\binom{n}{k} p^k (1 - p)^{n-k}',
                        'f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}',
                      ],
                    },
                  ],
                  workedExamples: [
                    {
                      id: 'we-math-prob-normal',
                      title: 'Peak Height of Standard Normal PDF',
                      problem:
                        'What is the peak height of the standard normal PDF ($\\mu = 0, \\sigma = 1$)?',
                      solution:
                        'At $x = 0$, $f(0) = \\frac{1}{\\sqrt{2\\pi}} \\approx 0.3989$.',
                    },
                  ],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus',
                      reason: 'Visualise standard normal density and evaluate definite integral area.',
                      preset: { toolId: 'plot-2d', expression: 'exp(-0.5 * x^2) / sqrt(2 * pi)' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(b), pp. 20–21.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 4 · SC 1.1(b)', 'pp. 20–21'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'partial',
                    exercises: 'planned',
                    missingNotes: [
                      'Full lessons on conditional probability, Bayes theorem, and Poisson approximation are not yet authored.',
                      'Graded exercises are pending.',
                    ],
                  },
                },
                {
                  id: 'math-vi-random-variables',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(c)',
                  officialTopicName: 'Random Variables',
                  learningObjectives: [
                    'Compute probabilities, mathematical expectation E(X), variance Var(X), and standard deviation for discrete and continuous random variables.',
                  ],
                  subtopics: [
                    { id: 'rv-prob', title: 'Probability mass & density functions', status: 'planned' },
                    { id: 'rv-expectation', title: 'Expectation E(X)', status: 'planned' },
                    { id: 'rv-variance', title: 'Variance & standard deviation', status: 'planned' },
                  ],
                  periodsAllocated: 170,
                  periodScopeNote: '170 periods shared across SC 1.1(a)–(j)',
                  suggestedResources: ['Calculators', '2D Integration plotter'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus',
                      reason: 'Verify PDF area = 1 over support.',
                      preset: { toolId: 'plot-2d', expression: 'exp(-0.5 * x^2) / sqrt(2 * pi)' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(c), p. 21.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 4 · SC 1.1(c)', 'p. 21'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Random variables lessons (PMF, PDF, CDF, E[X], Var[X]) and problem sets are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'math-vi-differential-equations',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(d)',
                  officialTopicName: 'First & Second Order Differential Equations',
                  learningObjectives: [
                    'Classify differential equations by order, degree, linearity, homogeneity, separability, and exactness.',
                    'Formulate and solve first-order and second-order linear differential equations.',
                  ],
                  subtopics: [
                    { id: 'de-order', title: 'Linearity, degree & order', status: 'planned' },
                    { id: 'de-first', title: 'Separable, homogeneous, exact & integrating factor DEs', status: 'planned' },
                    { id: 'de-second', title: 'Second-order constant-coefficient DEs', status: 'planned' },
                  ],
                  periodsAllocated: 170,
                  periodScopeNote: '170 periods shared across SC 1.1(a)–(j)',
                  suggestedResources: ['Maple', 'MATLAB', 'CAS engine'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus',
                      reason: 'Plot solution curves of differential equations.',
                      preset: { toolId: 'plot-2d', expression: 'exp(-0.5*x)*cos(2*x)' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(d), pp. 21–22.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 4 · SC 1.1(d)', 'pp. 21–22'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Differential equations lessons, worked examples, and ODE exercises are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'math-vi-de-applications',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(e)',
                  officialTopicName: 'Applications of Differential Equations',
                  learningObjectives: [
                    'Model population growth/decay, Newton’s law of cooling, falling bodies, electrical circuits, and vibrating springs.',
                  ],
                  subtopics: [
                    { id: 'appde-growth', title: 'Growth, decay & cooling of bodies', status: 'planned' },
                    { id: 'appde-mechanics', title: 'Falling bodies & vibrating springs', status: 'planned' },
                    { id: 'appde-circuits', title: 'RL / RC electrical circuits', status: 'planned' },
                  ],
                  periodsAllocated: 170,
                  periodScopeNote: '170 periods shared across SC 1.1(a)–(j)',
                  suggestedResources: ['Physics lab models', '2D Function Plotter'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Evaluate transient RC exponential decay values.',
                      preset: { toolId: 'cas-math', expression: '12 * (1 - exp(-2 / (1000 * 0.001)))' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(e), pp. 22–23.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  crossSubjectLinks: [
                    {
                      subjectId: 'physics',
                      form: 'Form VI',
                      topicId: 'phy-vi-current-electricity',
                      label: 'Physics Form VI: Current Electricity (RC/RL)',
                      relation: 'Applies first-order differential equations to capacitor charging.',
                    },
                  ],
                  officialSourceReference: mathSource('Table 4 · SC 1.1(e)', 'pp. 22–23'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Applied ODE modelling lessons (cooling, circuits, springs) are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'math-vi-numerical-methods',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(f)',
                  officialTopicName: 'Numerical Methods',
                  learningObjectives: [
                    'Analyse absolute and relative errors and approximate roots using Secant and Newton–Raphson methods.',
                    'Approximate definite integrals via Trapezoidal and Simpson’s rules.',
                  ],
                  subtopics: [
                    { id: 'num-errors', title: 'Absolute & relative errors', status: 'planned' },
                    { id: 'num-roots', title: 'Secant & Newton–Raphson root-finding', status: 'planned' },
                    { id: 'num-integration', title: 'Trapezoidal & Simpson’s rules', status: 'planned' },
                  ],
                  periodsAllocated: 170,
                  periodScopeNote: '170 periods shared across SC 1.1(a)–(j)',
                  suggestedResources: ['Scientific calculators', 'Python Code Lab', '2D Calculus tool'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus',
                      reason: 'Inspect Simpson definite integral numerical output.',
                      preset: { toolId: 'plot-2d', expression: 'exp(-x^2)' },
                    },
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Implement Newton–Raphson iteration in Python.',
                      preset: {
                        toolId: 'code-lab',
                        codeLanguage: 'python',
                        codeSnippet: `x = 1.5\nfor step in range(5):\n    x = x - (x**3 - x - 2) / (3*x**2 - 1)\n    print("Step", step + 1, ":", round(x, 6))`,
                      },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(f), pp. 23–24.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 4 · SC 1.1(f)', 'pp. 23–24'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Numerical methods derivations and step-table worked examples are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'math-vi-conics-polar',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(g)',
                  officialTopicName: 'Coordinate Geometry (Conics & Polar Coordinates)',
                  learningObjectives: [
                    'Derive standard equations, foci, directrices, tangents, and normals for parabola, ellipse, and hyperbola.',
                    'Convert between Cartesian and polar coordinates and sketch polar curves.',
                  ],
                  subtopics: [
                    { id: 'conic-parabola', title: 'Parabola', status: 'authored' },
                    { id: 'conic-ellipse', title: 'Ellipse', status: 'authored' },
                    { id: 'conic-hyperbola', title: 'Hyperbola', status: 'authored' },
                    { id: 'conic-polar', title: 'Polar coordinates', status: 'planned' },
                  ],
                  periodsAllocated: 170,
                  periodScopeNote: '170 periods shared across SC 1.1(a)–(j)',
                  suggestedResources: ['GeoGebra', '2D Curve Plotter'],
                  relatedLessons: [
                    {
                      id: 'lesson-math-conics-authored',
                      title: 'Standard Conic Equations & Tangents',
                      summary:
                        'Eccentricity classification and tangent slopes for parabolas, ellipses, and hyperbolas.',
                      linkedCourseId: 'tz-math-conics',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'conics',
                      equations: [
                        '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\quad y^2 = 4ax',
                        '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1',
                      ],
                    },
                  ],
                  workedExamples: [
                    {
                      id: 'we-math-conic-parabola',
                      title: 'Tangent Slope of a Parabola',
                      problem: 'Find the slope of the parabola $y = 0.25x^2 - 2$ at $x = 4$.',
                      solution: '$\\frac{dy}{dx} = 0.5x$, so at $x = 4$ the tangent slope is $2$.',
                    },
                  ],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus',
                      reason: 'Plot conic branches and check tangent slopes.',
                      preset: { toolId: 'plot-2d', expression: '0.25*x^2 - 2' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(g), pp. 24–25.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 4 · SC 1.1(g)', 'pp. 24–25'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'partial',
                    exercises: 'planned',
                    missingNotes: [
                      'Polar coordinates lesson and parametric conic exercises are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'math-vi-vectors',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(h)',
                  officialTopicName: 'Vectors',
                  learningObjectives: [
                    'Apply vector ratio theorems, dot products, cross products, vector differentiation, and vector integration.',
                  ],
                  subtopics: [
                    { id: 'vec-ratio', title: 'Ratio theorems in vector form', status: 'planned' },
                    { id: 'vec-dot-cross', title: 'Dot & cross products', status: 'authored' },
                    { id: 'vec-calculus', title: 'Vector differentiation & integration', status: 'planned' },
                  ],
                  periodsAllocated: 170,
                  periodScopeNote: '170 periods shared across SC 1.1(a)–(j)',
                  suggestedResources: ['3D Surface & Vector visualisers', 'Maple', 'GeoGebra'],
                  relatedLessons: [
                    {
                      id: 'lesson-math-vectors-authored',
                      title: '3D Determinants, Vectors & Scalar Surfaces',
                      summary:
                        'Cross product geometry, determinant scaling, and 3D scalar fields.',
                      linkedCourseId: 'tz-math-matrices',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'vectors',
                    },
                  ],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'surface-3d',
                      label: '3D Solids & Vectors',
                      reason: 'Inspect 3D vectors a, b, dot product a·b, angle θ, and cross product a × b.',
                      preset: { toolId: 'surface-3d', vector3dMode: 'vectors' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(h), p. 25.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 4 · SC 1.1(h)', 'p. 25'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Dedicated lessons for vector ratio theorems and vector calculus are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'math-vi-vector-applications',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(i)',
                  officialTopicName: 'Applications of Vectors',
                  learningObjectives: [
                    'Compute displacement, velocity, acceleration, work done by forces, and projection of vectors.',
                  ],
                  subtopics: [
                    { id: 'appvec-kinematics', title: 'Displacement, velocity & acceleration vectors', status: 'planned' },
                    { id: 'appvec-work', title: 'Work done by forces (F · d)', status: 'planned' },
                    { id: 'appvec-projection', title: 'Projection of vectors', status: 'planned' },
                  ],
                  periodsAllocated: 170,
                  periodScopeNote: '170 periods shared across SC 1.1(a)–(j)',
                  suggestedResources: ['2D Physics rigid-body lab', 'Calculators'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'physics-2d',
                      label: '2D Rigid-Body Lab',
                      reason: 'Observe 2D velocity and displacement vectors in motion.',
                      preset: { toolId: 'physics-2d', physicsPreset: 'projectile' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(i), pp. 25–26.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  crossSubjectLinks: [
                    {
                      subjectId: 'physics',
                      form: 'Form V',
                      topicId: 'phy-v-mechanics',
                      label: 'Physics Form V: Mechanics & 2D Motion',
                      relation: 'Applies vector kinematics and work done directly to mechanical systems.',
                    },
                  ],
                  officialSourceReference: mathSource('Table 4 · SC 1.1(i)', 'pp. 25–26'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Applied vector kinematics and work-done lessons are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'math-vi-complex-numbers',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of knowledge and skills in Mathematics',
                  activityCode: '1.1(j)',
                  officialTopicName: 'Complex Numbers',
                  learningObjectives: [
                    'Represent complex numbers on an Argand diagram and compute modulus, argument, and polar form.',
                    'Apply De Moivre’s theorem and Euler’s formula to powers, roots, and trigonometric identities.',
                  ],
                  subtopics: [
                    { id: 'cplx-argand', title: 'Modulus, argument & Argand diagram', status: 'planned' },
                    { id: 'cplx-polar', title: 'Polar form & De Moivre’s theorem', status: 'planned' },
                    { id: 'cplx-euler', title: 'Euler’s formula', status: 'planned' },
                  ],
                  periodsAllocated: 170,
                  periodScopeNote: '170 periods shared across SC 1.1(a)–(j)',
                  suggestedResources: ['Maple', 'GeoGebra', 'CAS engine'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Evaluate complex arithmetic expressions.',
                      preset: { toolId: 'cas-math', expression: '(3 + 4i) * (1 - 2i)' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(j), p. 26.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 4 · SC 1.1(j)', 'p. 26'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Complex numbers, Argand diagram, De Moivre, and Euler lessons are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'math-vi-sc1-2',
              code: '1.2',
              title: 'Demonstrate an advanced understanding of statistics',
              periodsAllocated: 126,
              topics: [
                {
                  id: 'math-vi-statistics',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of some advanced concepts in Mathematics',
                  specificCompetenceCode: '1.2',
                  specificCompetence:
                    'Demonstrate an advanced understanding of statistics',
                  activityCode: '1.2',
                  officialTopicName: 'Advanced Statistics (Central Tendency & Dispersion)',
                  learningObjectives: [
                    'Compute mean, variance, and standard deviation of grouped data using the coding method.',
                    'Determine quartiles and percentiles for grouped distributions.',
                  ],
                  subtopics: [
                    { id: 'stat-coding', title: 'Mean, variance & standard deviation by coding method', status: 'planned' },
                    { id: 'stat-quantiles', title: 'Quartiles & percentiles of grouped data', status: 'planned' },
                  ],
                  periodsAllocated: 126,
                  suggestedResources: ['Collected data', 'Graph paper', 'Scientific calculators', 'Python Code Lab'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Compute grouped mean and standard deviation scripts in Python.',
                      preset: {
                        toolId: 'code-lab',
                        codeLanguage: 'python',
                        codeSnippet: `vals = [12, 15, 18, 20, 25]\nmean = sum(vals) / len(vals)\nvar = sum((v - mean)**2 for v in vals) / len(vals)\nprint("Mean:", mean, "StdDev:", round(var**0.5, 4))`,
                      },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.2, pp. 27–28.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 4 · SC 1.2', 'pp. 27–28'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Statistics coding-method lessons and grouped quartile/percentile examples are not yet authored.',
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'math-vi-mc2',
          code: '2.0',
          title: 'Conduct a project in Mathematics',
          specificCompetences: [
            {
              id: 'math-vi-sc2-1',
              code: '2.1',
              title: 'Carry out a project in Mathematics',
              periodsAllocated: 54,
              topics: [
                {
                  id: 'math-vi-project',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Conduct a project in Mathematics',
                  specificCompetenceCode: '2.1',
                  specificCompetence: 'Carry out a project in Mathematics',
                  activityCode: '2.1',
                  officialTopicName: 'Mathematics Research Project (Completion & Report)',
                  learningObjectives: [
                    'Complete the mathematical research project started in Form V, validate findings, and submit the final report (7% CA weight).',
                  ],
                  subtopics: [
                    { id: 'proj-vi-analysis', title: 'Model validation & final conclusions', status: 'planned' },
                    { id: 'proj-vi-report', title: 'Final technical report submission', status: 'planned' },
                  ],
                  periodsAllocated: 54,
                  suggestedResources: ['MATLAB', 'Maple', 'Field reports'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [],
                  references: [
                    {
                      title: 'TIE Mathematics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 2.1, p. 28.',
                      url: MATH_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: mathSource('Table 4 · SC 2.1', 'p. 28'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Final report checklist and assessment rubric walkthrough are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'math-vi-sc-ext-broad',
              code: 'EXT',
              title: 'Extended Analysis, Transforms & Applied Decision Maths',
              periodsAllocated: null,
              topics: [
                {
                  id: 'math-ext-multivariable',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Conduct a project in Mathematics',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Analysis, Transforms & Applied Decision Maths',
                  activityCode: 'EXT-MVC',
                  officialTopicName: 'Multivariable Calculus: Partial Derivatives & Gradients',
                  learningObjectives: [
                    'Compute partial derivatives, tangent planes, and gradient vectors ∇f for 3D surfaces.',
                    'Classify multivariable critical points and optimise under constraints using Lagrange multipliers.',
                  ],
                  subtopics: [
                    { id: 'mvc-partial', title: 'Functions of several variables & partial derivatives', status: 'authored' },
                    { id: 'mvc-grad', title: 'Gradient vector, directional derivative & chain rule', status: 'authored' },
                    { id: 'mvc-opt', title: 'Multivariable maxima, saddle points & Lagrange multipliers', status: 'authored' },
                    { id: 'mvc-double', title: 'Double integrals over rectangular regions', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['3D Solids & Vectors', 'CAS & Symbolic Math'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'surface-3d',
                      label: '3D Solids & Vectors',
                      reason: 'Inspect 3D surfaces and geometric slopes.',
                      preset: { toolId: 'surface-3d', vector3dMode: 'vectors' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended Mathematics Track',
                      detail: 'Higher-dimensional calculus for physics fields and ML gradient descent.',
                    },
                  ],
                  officialSourceReference: mathSource('Extension · Multivariable Calculus', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
                {
                  id: 'math-ext-fourier-laplace',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Conduct a project in Mathematics',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Analysis, Transforms & Applied Decision Maths',
                  activityCode: 'EXT-FL',
                  officialTopicName: 'Laplace Transforms & Fourier Series Signals',
                  learningObjectives: [
                    'Convert linear ODEs into simple algebraic s-domain equations using Laplace transforms.',
                    'Decompose periodic square and sawtooth waveforms into harmonic Fourier sine/cosine sums.',
                  ],
                  subtopics: [
                    { id: 'fl-laplace', title: 'Laplace transform table & s-domain algebra', status: 'authored' },
                    { id: 'fl-odes', title: 'Solving initial-value ODEs with Laplace & inverse transforms', status: 'authored' },
                    { id: 'fl-fourier', title: 'Fourier trigonometric series & frequency spectra', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['2D Function Plotter', 'CAS & Symbolic Math'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'plot-2d',
                      label: '2D Function & Calculus Plotter',
                      reason: 'Plot partial Fourier sums converging toward a square wave.',
                      preset: { toolId: 'plot-2d', expression: 'sin(x) + sin(3*x)/3 + sin(5*x)/5' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended Mathematics Track',
                      detail: 'Integral transforms for circuits, acoustics, and signal processing.',
                    },
                  ],
                  officialSourceReference: mathSource('Extension · Integral Transforms', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
                {
                  id: 'math-ext-game-financial',
                  subject: 'Mathematics',
                  subjectId: 'mathematics',
                  form: 'Form VI',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Conduct a project in Mathematics',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Analysis, Transforms & Applied Decision Maths',
                  activityCode: 'EXT-FIN',
                  officialTopicName: 'Financial Mathematics, Annuities & Game Theory',
                  learningObjectives: [
                    'Model discrete and continuous compounding, loan amortization, annuities, and Net Present Value (NPV).',
                    'Solve two-player payoff matrices for dominant strategies and Nash equilibria.',
                  ],
                  subtopics: [
                    { id: 'fin-compound', title: 'Discrete vs continuous compounding & effective APR', status: 'authored' },
                    { id: 'fin-annuity', title: 'Annuities, loan amortization & NPV decisions', status: 'authored' },
                    { id: 'game-nash', title: 'Payoff matrices, Prisoner’s Dilemma & Nash equilibrium', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['CAS & Symbolic Math'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Calculate compound interest, annuity factors, and NPV values.',
                      preset: { toolId: 'cas-math', expression: '1000000 * (1 + 0.08/12)^60' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended Mathematics Track',
                      detail: 'Applied quantitative finance and strategic decision analysis.',
                    },
                  ],
                  officialSourceReference: mathSource('Extension · Financial & Decision Maths', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    {
      form: 'Form I',
      level: 'O-Level',
      totalPeriodsPerYear: null,
      status: 'planned',
      statusNote: 'Schema ready for TIE Form I–IV Ordinary Secondary Mathematics integration.',
      mainCompetences: [],
    },
    {
      form: 'Form II',
      level: 'O-Level',
      totalPeriodsPerYear: null,
      status: 'planned',
      statusNote: 'Schema ready for TIE Form I–IV Ordinary Secondary Mathematics integration.',
      mainCompetences: [],
    },
    {
      form: 'Form III',
      level: 'O-Level',
      totalPeriodsPerYear: null,
      status: 'planned',
      statusNote: 'Schema ready for TIE Form I–IV Ordinary Secondary Mathematics integration.',
      mainCompetences: [],
    },
    {
      form: 'Form IV',
      level: 'O-Level',
      totalPeriodsPerYear: null,
      status: 'planned',
      statusNote: 'Schema ready for TIE Form I–IV Ordinary Secondary Mathematics integration.',
      mainCompetences: [],
    },
  ],
};
