import type { CurriculumSubject, OfficialSourceReference } from './types';

export const PHYSICS_SYLLABUS_URL =
  'https://www.tie.go.tz/uploads/documents/sw-1727271434-Physics%20Syllabus%20for%20Advanced%20final.pdf';

const physicsSource = (
  section: string,
  pages: string
): OfficialSourceReference => ({
  documentTitle: 'Physics Syllabus for Advanced Secondary Education Form V–VI',
  editionYear: 2023,
  isbn: '978-9987-09-840-8',
  section,
  pages,
  url: PHYSICS_SYLLABUS_URL,
});

export const PHYSICS_CURRICULUM: CurriculumSubject = {
  id: 'physics',
  name: 'Physics',
  tagline:
    'Official TIE Advanced Physics Form V–VI: measurements, mechanics, thermal physics, waves, electrostatics, current electricity, electromagnetism, electronics, atomic physics, energy, medical physics, experiments & research projects.',
  sourceDocument: {
    title: 'Physics Syllabus for Advanced Secondary Education Form V–VI',
    publisher: 'Tanzania Institute of Education (TIE)',
    year: 2023,
    isbn: '978-9987-09-840-8',
    url: PHYSICS_SYLLABUS_URL,
    periodsPerWeek: 10,
    caWeightPct: 30,
    examWeightPct: 70,
  },
  forms: [
    {
      form: 'Form V',
      level: 'A-Level',
      totalPeriodsPerYear: 390,
      status: 'active',
      mainCompetences: [
        {
          id: 'phy-v-mc1',
          code: '1.0',
          title: 'Demonstrate mastery of concepts, theories and principles in Physics',
          specificCompetences: [
            {
              id: 'phy-v-sc1-1',
              code: '1.1',
              title:
                'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
              periodsAllocated: 105,
              topics: [
                {
                  id: 'phy-v-measurement',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
                  activityCode: '1.1(a)',
                  officialTopicName: 'Fundamental Principles of Measurement',
                  learningObjectives: [
                    'Apply dimensional analysis to check physical equations and derive unit relations.',
                    'Distinguish precision and accuracy and propagate measurement uncertainties.',
                  ],
                  subtopics: [
                    { id: 'meas-dim', title: 'Dimensional analysis', status: 'planned' },
                    { id: 'meas-prec', title: 'Precision & accuracy', status: 'planned' },
                    { id: 'meas-uncert', title: 'Uncertainties & error propagation', status: 'planned' },
                  ],
                  periodsAllocated: 105,
                  periodScopeNote: '105 periods shared across SC 1.1(a)–(e)',
                  suggestedResources: [
                    'Vernier calipers & micrometer screw gauge',
                    'Oscilloscope, ammeters, voltmeters',
                    'Unit converter in CAS Studio',
                  ],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'vernier-lab',
                      label: 'Vernier, Micrometer & Errors',
                      reason: 'Compute fractional and percentage error propagation for Form V practical formulas.',
                      preset: { toolId: 'vernier-lab', physicsLabTab: 'errors' },
                    },
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Verify unit conversions and propagation formulae.',
                      preset: { toolId: 'cas-math', expression: '9.81 * (0.05 / 2.5)' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.1(a), p. 8.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 3 · SC 1.1(a)', 'p. 8'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Dimensional analysis and uncertainty propagation lessons are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'phy-v-mechanics',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
                  activityCode: '1.1(b)',
                  officialTopicName: 'Mechanics and Two-Dimensional Motion',
                  learningObjectives: [
                    'Analyse projectile motion, uniform circular motion, and rotational dynamics of rigid bodies.',
                    'Apply Newton’s law of universal gravitation and Kepler’s laws, and describe fluid mechanics principles.',
                  ],
                  subtopics: [
                    { id: 'mech-projectile', title: 'Projectile motion', status: 'authored' },
                    { id: 'mech-circular', title: 'Circular motion', status: 'planned' },
                    { id: 'mech-rotation', title: 'Rotation of rigid bodies', status: 'planned' },
                    { id: 'mech-gravitation', title: 'Universal gravitation & orbital dynamics', status: 'authored' },
                    { id: 'mech-fluid', title: 'Fluid mechanics', status: 'planned' },
                  ],
                  periodsAllocated: 105,
                  periodScopeNote: '105 periods shared across SC 1.1(a)–(e)',
                  suggestedResources: [
                    'Interactive digital simulation (Matter.js 2D Rigid-Body Lab)',
                    '3D Orbital & Pendulum Simulator',
                    'Conical pendulum & rotational inertia kits',
                  ],
                  relatedLessons: [
                    {
                      id: 'lesson-phy-projectile-authored',
                      title: 'Two-Dimensional Projectile Motion & Collisions',
                      summary:
                        'Kinematic decomposition into horizontal uniform velocity and vertical gravitational acceleration.',
                      linkedCourseId: 'tz-phy-mechanics',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'projectile',
                      equations: [
                        'x(t) = v_0 \\cos\\theta \\cdot t, \\quad y(t) = v_0 \\sin\\theta \\cdot t - \\frac{1}{2}gt^2',
                        'R = \\frac{v_0^2 \\sin(2\\theta)}{g}',
                      ],
                    },
                    {
                      id: 'lesson-phy-gravitation-authored',
                      title: 'Keplerian Orbits & Coupled Harmonic Oscillations',
                      summary:
                        'Central gravitational force, Kepler’s third law, and escape velocity.',
                      linkedCourseId: 'tz-phy-gravitation',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'orbit',
                      equations: [
                        'F = \\frac{GMm}{r^2}, \\quad T^2 = \\frac{4\\pi^2}{GM} r^3',
                      ],
                    },
                  ],
                  workedExamples: [
                    {
                      id: 'we-phy-proj-range',
                      title: 'Horizontal Range at 45°',
                      problem:
                        'A ball is launched at $v_0 = 20\\,\\text{m/s}$ at $\\theta = 45^\\circ$ ($g = 9.81\\,\\text{m/s}^2$). Calculate horizontal range $R$.',
                      solution:
                        '$R = \\frac{20^2 \\sin(90^\\circ)}{9.81} = \\frac{400}{9.81} \\approx 40.77\\,\\text{m}$.',
                    },
                    {
                      id: 'we-phy-orbital-speed',
                      title: 'Orbital Speed vs Radius',
                      problem: 'Show why orbital speed decreases as altitude increases.',
                      solution:
                        'Equating $\\frac{mv^2}{r} = \\frac{GMm}{r^2}$ gives $v = \\sqrt{\\frac{GM}{r}}$, so larger $r$ reduces $v$.',
                    },
                  ],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'physics-2d',
                      label: '2D Rigid-Body Lab',
                      reason: 'Run projectile launches, collisions, and inclined-plane experiments.',
                      preset: { toolId: 'physics-2d', physicsPreset: 'projectile' },
                    },
                    {
                      toolId: 'physics-3d',
                      label: 'Simple Pendulum & Orbits 3D',
                      reason: 'Simulate circular satellite orbits, orbital speed v = √(GM/r), and escape velocity in 3D.',
                      preset: { toolId: 'physics-3d', pendulum3dMode: 'orbit' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.1(b), pp. 8–9.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  crossSubjectLinks: [
                    {
                      subjectId: 'mathematics',
                      form: 'Form VI',
                      topicId: 'math-vi-vector-applications',
                      label: 'Mathematics Form VI: Applications of Vectors',
                      relation: 'Formalises displacement, velocity, acceleration, and work in vector calculus.',
                    },
                  ],
                  officialSourceReference: physicsSource('Table 3 · SC 1.1(b)', 'pp. 8–9'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'partial',
                    exercises: 'planned',
                    missingNotes: [
                      'Dedicated lessons for circular motion, rigid-body rotation (moment of inertia/torque), and fluid mechanics (Bernoulli/viscosity) are not yet authored.',
                      'Structured practice exercises are pending.',
                    ],
                  },
                },
                {
                  id: 'phy-v-thermal',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
                  activityCode: '1.1(c)',
                  officialTopicName: 'Thermal Properties of Materials',
                  learningObjectives: [
                    'Describe conduction, convection, and thermal radiation (Stefan–Boltzmann and Wien’s laws).',
                    'Apply kinetic theory of solids, liquids, and gases and the laws of thermodynamics.',
                  ],
                  subtopics: [
                    { id: 'therm-transfer', title: 'Heat transfer & thermal radiation', status: 'planned' },
                    { id: 'therm-kinetic', title: 'Kinetic theory of solids, liquids & gases', status: 'planned' },
                    { id: 'therm-laws', title: 'First & Second laws of thermodynamics', status: 'planned' },
                  ],
                  periodsAllocated: 105,
                  periodScopeNote: '105 periods shared across SC 1.1(a)–(e)',
                  suggestedResources: ['Calorimeter, thermometers, thermal conductivity apparatus'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Evaluate ideal gas law, adiabatic processes, and thermal radiation rates.',
                      preset: { toolId: 'cas-math', expression: '5.67e-8 * (600^4 - 300^4)' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.1(c), pp. 9–10.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 3 · SC 1.1(c)', 'pp. 9–10'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Thermal physics, kinetic theory, and thermodynamics lessons and interactive simulations are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'phy-v-waves',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
                  activityCode: '1.1(d)',
                  officialTopicName: 'Vibrations and Waves',
                  learningObjectives: [
                    'Model simple harmonic motion (SHM) displacement, velocity, acceleration, and energy.',
                    'Explain wave propagation phenomena: superposition, standing waves, interference, diffraction, and polarization.',
                  ],
                  subtopics: [
                    { id: 'wav-shm', title: 'Simple harmonic motion (SHM)', status: 'planned' },
                    { id: 'wav-interference', title: 'Wave superposition & interference', status: 'authored' },
                    { id: 'wav-diffraction', title: 'Diffraction', status: 'planned' },
                    { id: 'wav-polarization', title: 'Polarization', status: 'planned' },
                  ],
                  periodsAllocated: 105,
                  periodScopeNote: '105 periods shared across SC 1.1(a)–(e)',
                  suggestedResources: ['Ripple tank', 'Laser & double-slit apparatus', 'Wave & Optics Bench'],
                  relatedLessons: [
                    {
                      id: 'lesson-phy-waves-authored',
                      title: 'Superposition & Young’s Double-Slit Interference',
                      summary:
                        'Coherent wavefront superposition, standing wave modes, and double-slit fringe spacing.',
                      linkedCourseId: 'tz-phy-waves',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'waves',
                      equations: [
                        'y(x, t) = A \\sin(kx - \\omega t)',
                        '\\Delta y = \\frac{\\lambda D}{d}, \\quad d\\sin\\theta = m\\lambda',
                      ],
                    },
                  ],
                  workedExamples: [
                    {
                      id: 'we-phy-double-slit',
                      title: 'Double-Slit Fringe Separation',
                      problem:
                        'Light of $\\lambda = 600\\,\\text{nm}$ illuminates slits $d = 0.3\\,\\text{mm}$ apart at $D = 1.5\\,\\text{m}$. Find $\\Delta y$.',
                      solution:
                        '$\\Delta y = \\frac{600\\times 10^{-9} \\times 1.5}{0.3\\times 10^{-3}} = 3.0\\,\\text{mm}$.',
                    },
                  ],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'wave-optics',
                      label: 'Wave & Optics Bench',
                      reason: 'Adjust wavelength λ and slit separation d in real time.',
                      preset: { toolId: 'wave-optics', wavePreset: 'double-slit' },
                    },
                    {
                      toolId: 'physics-3d',
                      label: 'Simple Pendulum & Orbits 3D',
                      reason: 'Investigate simple pendulum SHM period T = 2π√(L/g) and log (L, T²) readings.',
                      preset: { toolId: 'physics-3d', pendulum3dMode: 'pendulum' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.1(d), pp. 10–11.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  crossSubjectLinks: [
                    {
                      subjectId: 'mathematics',
                      form: 'Form V',
                      topicId: 'math-v-trigonometry',
                      label: 'Mathematics Form V: Trigonometry',
                      relation: 'Applies factor formulae and sinusoidal identities to wave superposition.',
                    },
                  ],
                  officialSourceReference: physicsSource('Table 3 · SC 1.1(d)', 'pp. 10–11'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'partial',
                    exercises: 'planned',
                    missingNotes: [
                      'Dedicated lessons for SHM derivations, diffraction gratings, and polarization (Brewster/Malus laws) are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'phy-v-electrostatics',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
                  activityCode: '1.1(e)',
                  officialTopicName: 'Electrostatics',
                  learningObjectives: [
                    'Apply Coulomb’s law and Gauss’s law to determine electric field intensity and electric potential.',
                    'Analyse parallel-plate capacitors, dielectrics, and stored electrostatic energy.',
                  ],
                  subtopics: [
                    { id: 'elec-field', title: 'Electric field & Coulomb/Gauss laws', status: 'planned' },
                    { id: 'elec-potential', title: 'Electric potential & equipotentials', status: 'planned' },
                    { id: 'elec-capacitance', title: 'Capacitance & energy storage', status: 'planned' },
                  ],
                  periodsAllocated: 105,
                  periodScopeNote: '105 periods shared across SC 1.1(a)–(e)',
                  suggestedResources: ['Van de Graaff generator', 'Electroscope', 'Capacitors'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Evaluate electric field magnitudes, potential, and capacitor energy.',
                      preset: { toolId: 'cas-math', expression: '0.5 * 0.001 * 12^2' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.1(e), pp. 11–12.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 3 · SC 1.1(e)', 'pp. 11–12'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Electrostatics (field, potential, capacitance) lessons and worked problems are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'phy-v-sc1-2',
              code: '1.2',
              title: 'Use various instruments to carry out measurements in Physics',
              periodsAllocated: 55,
              topics: [
                {
                  id: 'phy-v-instruments',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.2',
                  specificCompetence:
                    'Use various instruments to carry out measurements in Physics',
                  activityCode: '1.2(a)–(b)',
                  officialTopicName: 'Form V Measurement Instruments, Precision & Accuracy',
                  learningObjectives: [
                    'Select and operate measuring instruments in mechanics, vibrations & waves, thermal properties, and electrostatics.',
                    'Quantify instrument least count, zero error, precision, and accuracy.',
                  ],
                  subtopics: [
                    { id: 'inst-v-select', title: 'Instruments in mechanics, waves, thermal & electrostatics', status: 'planned' },
                    { id: 'inst-v-precision', title: 'Precision & accuracy in measurements', status: 'planned' },
                  ],
                  periodsAllocated: 55,
                  suggestedResources: ['Vernier calipers', 'Micrometer', 'Thermometers', 'Oscilloscopes'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'vernier-lab',
                      label: 'Vernier, Micrometer & Errors',
                      reason: 'Read Vernier caliper and micrometer screw gauge scales with zero-error correction.',
                      preset: { toolId: 'vernier-lab', physicsLabTab: 'vernier' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.2(a)–(b), pp. 12–13.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 3 · SC 1.2(a)–(b)', 'pp. 12–13'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Interactive Vernier/micrometer reading labs and instrument error drills are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'phy-v-sc1-3',
              code: '1.3',
              title:
                'Analyse the efficacy of different techniques and instruments used to carry out measurements in Physics',
              periodsAllocated: 38,
              topics: [
                {
                  id: 'phy-v-efficacy',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.3',
                  specificCompetence:
                    'Analyse the efficacy of different techniques and instruments used to carry out measurements in Physics',
                  activityCode: '1.3',
                  officialTopicName: 'Efficacy of Measurement Techniques & Instruments (Form V)',
                  learningObjectives: [
                    'Compare sensitivity, range, systematic error, and suitability across competing experimental methods.',
                  ],
                  subtopics: [
                    { id: 'eff-v-compare', title: 'Sensitivity, systematic vs random error comparison', status: 'planned' },
                  ],
                  periodsAllocated: 38,
                  suggestedResources: ['Reference practical manuals', 'Laboratory apparatus'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'vernier-lab',
                      label: 'Vernier, Micrometer & Errors',
                      reason: 'Compare 0.1 mm Vernier vs 0.01 mm micrometer precision and systematic zero errors.',
                      preset: { toolId: 'vernier-lab', physicsLabTab: 'micrometer' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.3, p. 14.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 3 · SC 1.3', 'p. 14'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Comparative technique analysis guides are not yet authored.',
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'phy-v-mc2',
          code: '2.0',
          title: 'Conduct experiments in Physics',
          specificCompetences: [
            {
              id: 'phy-v-sc2-1',
              code: '2.1',
              title: 'Carry out experiments in Physics',
              periodsAllocated: 120,
              topics: [
                {
                  id: 'phy-v-experiments',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form V',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Conduct experiments in Physics',
                  specificCompetenceCode: '2.1',
                  specificCompetence: 'Carry out experiments in Physics',
                  activityCode: '2.1(a)–(c)',
                  officialTopicName: 'Form V Physics Experiments & ICT Data Analysis',
                  learningObjectives: [
                    'Design and carry out experiments in mechanics, thermal physics, waves, and electrostatics.',
                    'Analyse experimental datasets using ICT tools (MS Excel, PSPP, R, MATLAB, Python, Origin) and disseminate scientific reports.',
                  ],
                  subtopics: [
                    { id: 'exp-v-design', title: 'Experiment design & practical execution', status: 'planned' },
                    { id: 'exp-v-ict', title: 'ICT data analysis (Excel, Python, R, MATLAB)', status: 'planned' },
                    { id: 'exp-v-report', title: 'Scientific report writing & dissemination', status: 'planned' },
                  ],
                  periodsAllocated: 120,
                  suggestedResources: ['Virtual labs', 'Python Code Lab', 'Lab notebooks'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'physics-3d',
                      label: 'Simple Pendulum & Orbits 3D',
                      reason: 'Record (L, T²) readings in 3D and verify g = 4π² / slope.',
                      preset: { toolId: 'physics-3d', pendulum3dMode: 'pendulum' },
                    },
                    {
                      toolId: 'physics-2d',
                      label: 'Mechanics & Projectiles 2D',
                      reason: 'Test mechanical hypotheses and elastic collision restitution.',
                      preset: { toolId: 'physics-2d', physicsPreset: 'cradle' },
                    },
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Run Python linear regression on Form V experimental readings.',
                      preset: {
                        toolId: 'code-lab',
                        codeLanguage: 'python',
                        codeSnippet: `# Least-squares slope for T^2 vs L pendulum experiment\nL = [0.4, 0.6, 0.8, 1.0]\nT2 = [1.61, 2.42, 3.22, 4.03]\nn = len(L)\nslope = (n*sum(x*y for x,y in zip(L,T2)) - sum(L)*sum(T2)) / (n*sum(x*x for x in L) - sum(L)**2)\ng_est = 4 * (3.14159265**2) / slope\nprint("Slope:", round(slope, 3), "Estimated g:", round(g_est, 2))`,
                      },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 2.1(a)–(c), pp. 14–15.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 3 · SC 2.1(a)–(c)', 'pp. 14–15'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Practical experiment procedures, uncertainty tables, and ICT regression guides are not yet authored.',
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'phy-v-mc3',
          code: '3.0',
          title: 'Conduct a project in Physics',
          specificCompetences: [
            {
              id: 'phy-v-sc3-1',
              code: '3.1',
              title: 'Conduct a project in Physics',
              periodsAllocated: 72,
              topics: [
                {
                  id: 'phy-v-project',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form V',
                  mainCompetenceCode: '3.0',
                  mainCompetence: 'Conduct a project in Physics',
                  specificCompetenceCode: '3.1',
                  specificCompetence: 'Conduct a project in Physics',
                  activityCode: '3.1',
                  officialTopicName: 'Form V Physics Research Project & Prototype Design',
                  learningObjectives: [
                    'Identify a scientific or community problem and design/build an experimental prototype.',
                  ],
                  subtopics: [
                    { id: 'pproj-v-design', title: 'Problem identification & prototype design', status: 'planned' },
                  ],
                  periodsAllocated: 72,
                  suggestedResources: ['Workshop materials', 'Measurement sensors'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 3.1, p. 16.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 3 · SC 3.1', 'p. 16'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Form V Physics project handbook and prototype milestone templates are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'phy-v-sc-ext-broad',
              code: 'EXT',
              title: 'Extended Optics, Relativity & Astrophysics',
              periodsAllocated: null,
              topics: [
                {
                  id: 'phy-ext-optics-instruments',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form V',
                  mainCompetenceCode: '3.0',
                  mainCompetence: 'Conduct a project in Physics',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Optics, Relativity & Astrophysics',
                  activityCode: 'EXT-OPT',
                  officialTopicName: 'Geometrical Optics, Lenses & Optical Instruments',
                  learningObjectives: [
                    'Apply Snell’s law, critical angles, and total internal reflection in prisms and optical fibres.',
                    'Use the thin lens formula and magnification to design microscopes and astronomical telescopes.',
                  ],
                  subtopics: [
                    { id: 'opt-refraction', title: 'Snell’s Law, critical angle & fibre optics', status: 'authored' },
                    { id: 'opt-lenses', title: 'Thin lens equation, sign convention & lens power', status: 'authored' },
                    { id: 'opt-instruments', title: 'Compound microscope & astronomical telescope', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['Wave & Double-Slit Bench', 'CAS & Symbolic Math'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'wave-optics',
                      label: 'Wave & Double-Slit Bench',
                      reason: 'Compare geometrical ray focusing with wave diffraction limits.',
                      preset: { toolId: 'wave-optics', wavePreset: 'double-slit' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended Physics Track',
                      detail: 'Ray optics, imaging systems, and fibre-optic communications.',
                    },
                  ],
                  officialSourceReference: physicsSource('Extension · Optics', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
                {
                  id: 'phy-ext-relativity',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form V',
                  mainCompetenceCode: '3.0',
                  mainCompetence: 'Conduct a project in Physics',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Optics, Relativity & Astrophysics',
                  activityCode: 'EXT-REL',
                  officialTopicName: 'Special Relativity: Time Dilation & Mass–Energy',
                  learningObjectives: [
                    'Explain Einstein’s two postulates and compute the Lorentz factor γ for high-speed frames.',
                    'Calculate relativistic time dilation, length contraction, and mass–energy equivalence E = mc².',
                  ],
                  subtopics: [
                    { id: 'rel-postulates', title: 'Inertial frames & speed of light invariance', status: 'authored' },
                    { id: 'rel-dilation', title: 'Time dilation, muon decay & length contraction', status: 'authored' },
                    { id: 'rel-energy', title: 'Relativistic momentum & E = γmc²', status: 'authored' },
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
                      reason: 'Compute Lorentz factor γ = 1 / √(1 - v²/c²) accurately.',
                      preset: { toolId: 'cas-math', expression: '1 / sqrt(1 - 0.8^2)' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended Physics Track',
                      detail: 'Modern relativistic kinematics bridging classical mechanics and nuclear energy.',
                    },
                  ],
                  officialSourceReference: physicsSource('Extension · Relativity', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
                {
                  id: 'phy-ext-astrophysics',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form V',
                  mainCompetenceCode: '3.0',
                  mainCompetence: 'Conduct a project in Physics',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Optics, Relativity & Astrophysics',
                  activityCode: 'EXT-AST',
                  officialTopicName: 'Astrophysics, Stellar Evolution & Cosmology',
                  learningObjectives: [
                    'Measure astronomical distances using parallax and luminosity–temperature laws (HR diagram).',
                    'Trace stellar evolution to white dwarfs, neutron stars, and black holes, and apply Hubble’s Law.',
                  ],
                  subtopics: [
                    { id: 'ast-parallax', title: 'Parallax, parsecs, luminosity & HR diagram', status: 'authored' },
                    { id: 'ast-stars', title: 'Main sequence, red giants, supernovae & black holes', status: 'authored' },
                    { id: 'ast-cosmo', title: 'Cosmological redshift, Hubble’s Law & Big Bang', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['Simple Pendulum & Orbits 3D', 'CAS & Symbolic Math'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'physics-3d',
                      label: 'Simple Pendulum & Orbits 3D',
                      reason: 'Explore orbital mechanics and escape speed around massive bodies.',
                      preset: { toolId: 'physics-3d', pendulum3dMode: 'orbit' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended Physics Track',
                      detail: 'Applies gravitation, radiation laws, and Doppler shifts to stars and galaxies.',
                    },
                  ],
                  officialSourceReference: physicsSource('Extension · Astrophysics', 'Broad Track'),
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
      totalPeriodsPerYear: 390,
      status: 'active',
      mainCompetences: [
        {
          id: 'phy-vi-mc1',
          code: '1.0',
          title: 'Demonstrate mastery of concepts, theories and principles in Physics',
          specificCompetences: [
            {
              id: 'phy-vi-sc1-1',
              code: '1.1',
              title:
                'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
              periodsAllocated: 180,
              topics: [
                {
                  id: 'phy-vi-current-electricity',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
                  activityCode: '1.1(a)',
                  officialTopicName: 'Current Electricity',
                  learningObjectives: [
                    'Analyse DC and AC circuits using Kirchhoff’s rules, Wheatstone bridge, and potentiometer.',
                    'Model RC exponential transients and alternating-current impedance.',
                  ],
                  subtopics: [
                    { id: 'ce-dc-ac', title: 'DC & AC circuit networks', status: 'authored' },
                    { id: 'ce-kirchhoff', title: 'Kirchhoff’s laws, Wheatstone bridge & potentiometer', status: 'authored' },
                    { id: 'ce-rc', title: 'RC exponential charging & discharging', status: 'authored' },
                  ],
                  periodsAllocated: 180,
                  periodScopeNote: '180 periods shared across SC 1.1(a)–(f)',
                  suggestedResources: ['Ammeters, voltmeters, resistors, capacitors', 'CAS Solver'],
                  relatedLessons: [
                    {
                      id: 'lesson-phy-circuits-authored',
                      title: 'Kirchhoff’s Laws & RC Transients',
                      summary:
                        'Multi-loop junction/loop equations and exponential capacitor charging time constant τ = RC.',
                      linkedCourseId: 'tz-phy-circuits',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'circuits',
                      equations: [
                        '\\sum I_{\\text{in}} = \\sum I_{\\text{out}}, \\quad \\sum V_{\\text{loop}} = 0',
                        'V_C(t) = V_0\\left(1 - e^{-t/(RC)}\\right)',
                      ],
                    },
                  ],
                  workedExamples: [
                    {
                      id: 'we-phy-rc-transient',
                      title: 'RC Charging Voltage at t = 2s',
                      problem:
                        'A $1000\\,\\Omega$ resistor charges a $1\\,\\text{mF}$ capacitor from a $12\\,\\text{V}$ supply. Find $V_C$ at $t = 2\\,\\text{s}$.',
                      solution: '$\\tau = RC = 1\\,\\text{s}$, so $V_C(2) = 12(1 - e^{-2}) \\approx 10.376\\,\\text{V}$.',
                    },
                  ],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'circuits-lab',
                      label: 'DC Circuits & Metre Bridge',
                      reason: 'Find the 100 cm Metre Bridge null balance point and analyse EMF/internal resistance.',
                      preset: { toolId: 'circuits-lab', circuitsMode: 'bridge' },
                    },
                    {
                      toolId: 'circuits-lab',
                      label: 'RC Transient Curve (DC Circuits)',
                      reason: 'Plot capacitor charging and discharging curves with τ = RC.',
                      preset: { toolId: 'circuits-lab', circuitsMode: 'rc' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(a), p. 17.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  crossSubjectLinks: [
                    {
                      subjectId: 'mathematics',
                      form: 'Form VI',
                      topicId: 'math-vi-de-applications',
                      label: 'Mathematics Form VI: Applications of Differential Equations',
                      relation: 'Derives the RC/RL transient equations analytically.',
                    },
                  ],
                  officialSourceReference: physicsSource('Table 4 · SC 1.1(a)', 'p. 17'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'partial',
                    exercises: 'planned',
                    missingNotes: [
                      'Dedicated lessons on AC phasors, Wheatstone bridge, and potentiometer balancing are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'phy-vi-electromagnetism',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
                  activityCode: '1.1(b)',
                  officialTopicName: 'Electromagnetism',
                  learningObjectives: [
                    'Calculate magnetic forces on moving charges and current-carrying conductors (Biot–Savart and Ampère’s laws).',
                    'Apply Faraday’s and Lenz’s laws of electromagnetic induction and describe electromagnetic waves.',
                  ],
                  subtopics: [
                    { id: 'em-force', title: 'Magnetic force & fields', status: 'planned' },
                    { id: 'em-induction', title: 'Electromagnetic induction (Faraday/Lenz)', status: 'planned' },
                    { id: 'em-waves', title: 'Electromagnetic waves', status: 'planned' },
                  ],
                  periodsAllocated: 180,
                  periodScopeNote: '180 periods shared across SC 1.1(a)–(f)',
                  suggestedResources: ['Coils, magnets, CRO, Helmholtz coils'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'wave-optics',
                      label: 'Wave & Optics Bench',
                      reason: 'Explore electromagnetic transverse wave propagation.',
                      preset: { toolId: 'wave-optics', wavePreset: 'standing' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(b), pp. 17–18.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 4 · SC 1.1(b)', 'pp. 17–18'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Electromagnetism (Lorentz force, Faraday induction, transformers, EM spectrum) lessons are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'phy-vi-electronics',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
                  activityCode: '1.1(c)',
                  officialTopicName: 'Electronics and Telecommunication',
                  learningObjectives: [
                    'Explain band theory of solids, p-n junction diodes, bipolar transistors, and operational amplifiers.',
                    'Construct digital logic gates and explain satellite and telecommunication links.',
                  ],
                  subtopics: [
                    { id: 'el-bands', title: 'Band theory & semiconductors', status: 'planned' },
                    { id: 'el-transistors', title: 'Diodes, transistors & op-amps', status: 'planned' },
                    { id: 'el-logic', title: 'Logic gates & digital electronics', status: 'planned' },
                    { id: 'el-telecom', title: 'Telecommunication & satellites', status: 'planned' },
                  ],
                  periodsAllocated: 180,
                  periodScopeNote: '180 periods shared across SC 1.1(a)–(f)',
                  suggestedResources: ['Breadboards, diodes, transistors, logic gate kits'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'logic-gates',
                      label: 'Logic Gates & Adders',
                      reason: 'Simulate AND, OR, NOT, NAND, NOR, XOR gates and digital adders.',
                      preset: { toolId: 'logic-gates', logicGatePreset: 'gates' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(c), pp. 18–19.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  crossSubjectLinks: [
                    {
                      subjectId: 'computer-science',
                      form: 'Form V',
                      topicId: 'cs-v-boolean-gates',
                      label: 'Computer Science Form V: Boolean Algebra & Logic Gates',
                      relation: 'Covers digital combinational logic gates from a hardware architecture perspective.',
                    },
                  ],
                  officialSourceReference: physicsSource('Table 4 · SC 1.1(c)', 'pp. 18–19'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Semiconductors, transistor biasing, logic circuits, and modulation/satellite lessons are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'phy-vi-atomic',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
                  activityCode: '1.1(d)',
                  officialTopicName: 'Atomic Physics',
                  learningObjectives: [
                    'Explain Bohr atomic energy transitions, X-ray production, and LASER stimulated emission.',
                    'Analyse nuclear binding energy, radioactive decay (alpha, beta, gamma), fission, and fusion.',
                  ],
                  subtopics: [
                    { id: 'atm-transitions', title: 'Atomic energy transitions & spectra', status: 'planned' },
                    { id: 'atm-laser-xray', title: 'LASER & X-rays', status: 'planned' },
                    { id: 'atm-nuclear', title: 'Nuclear physics & alpha/beta/gamma radiations', status: 'planned' },
                  ],
                  periodsAllocated: 180,
                  periodScopeNote: '180 periods shared across SC 1.1(a)–(f)',
                  suggestedResources: ['Discharge tubes', 'Simulations of Rutherford/Bohr/decay'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Compute half-life exponential decay and photon energies E = hf.',
                      preset: { toolId: 'cas-math', expression: '6.626e-34 * 3e8 / 589e-9' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(d), pp. 19–20.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 4 · SC 1.1(d)', 'pp. 19–20'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Atomic transitions, photoelectric effect, X-rays, LASER, and nuclear decay lessons are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'phy-vi-energy',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
                  activityCode: '1.1(e)',
                  officialTopicName: 'Energy and Energy Sources',
                  learningObjectives: [
                    'Evaluate conversion physics, efficiency, and environmental considerations of solar radiation, wind, hydropower, and thermal reactors.',
                  ],
                  subtopics: [
                    { id: 'eng-solar', title: 'Solar radiation & photovoltaics', status: 'planned' },
                    { id: 'eng-wind-hydro', title: 'Wind energy & hydropower', status: 'planned' },
                    { id: 'eng-thermal', title: 'Thermal reactors', status: 'planned' },
                  ],
                  periodsAllocated: 180,
                  periodScopeNote: '180 periods shared across SC 1.1(a)–(f)',
                  suggestedResources: ['Solar cell kits', 'Turbine models'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(e), pp. 20–21.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 4 · SC 1.1(e)', 'pp. 20–21'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Renewable and thermal energy systems lessons are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'phy-vi-medical',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate an advanced understanding of the concepts, theories and principles in Physics',
                  activityCode: '1.1(f)',
                  officialTopicName: 'Medical Physics',
                  learningObjectives: [
                    'Describe physical principles of action potentials in the nervous system and electrocardiography (ECG).',
                    'Explain diagnostic imaging (ultrasound, X-ray, CT, MRI) and radiotherapy.',
                  ],
                  subtopics: [
                    { id: 'med-nervous-ecg', title: 'Nervous system biophysics & ECG', status: 'planned' },
                    { id: 'med-imaging', title: 'Diagnostic imaging (ultrasound, X-ray, MRI)', status: 'planned' },
                    { id: 'med-radiotherapy', title: 'Radiotherapy principles', status: 'planned' },
                  ],
                  periodsAllocated: 180,
                  periodScopeNote: '180 periods shared across SC 1.1(a)–(f)',
                  suggestedResources: ['Medical imaging simulations', 'ECG waveform charts'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.1(f), pp. 21–22.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 4 · SC 1.1(f)', 'pp. 21–22'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Medical Physics lessons (ECG signals, ultrasound acoustics, CT/MRI, radiotherapy) are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'phy-vi-sc1-2',
              code: '1.2',
              title: 'Use various instruments to carry out measurements in Physics',
              periodsAllocated: 35,
              topics: [
                {
                  id: 'phy-vi-instruments',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.2',
                  specificCompetence:
                    'Use various instruments to carry out measurements in Physics',
                  activityCode: '1.2(a)–(b)',
                  officialTopicName: 'Form VI Measurement Instruments, Precision & Accuracy',
                  learningObjectives: [
                    'Operate instruments in current electricity, electromagnetism, electronics, atomic physics, and energy systems with documented precision.',
                  ],
                  subtopics: [
                    { id: 'inst-vi-op', title: 'Electrical, magnetic & electronic measuring instruments', status: 'planned' },
                    { id: 'inst-vi-prec', title: 'Precision & accuracy validation', status: 'planned' },
                  ],
                  periodsAllocated: 35,
                  suggestedResources: ['Digital multimeters', 'CRO', 'Galvanometers'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'circuits-lab',
                      label: 'DC Circuits & Metre Bridge',
                      reason: 'Inspect ammeter, voltmeter, and null-galvanometer readings.',
                      preset: { toolId: 'circuits-lab', circuitsMode: 'ohms' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.2(a)–(b), pp. 22–24.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 4 · SC 1.2(a)–(b)', 'pp. 22–24'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Form VI electrical and electronic instrument practical guides are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'phy-vi-sc1-3',
              code: '1.3',
              title:
                'Analyse the efficacy of different techniques and instruments used to carry out measurements in Physics',
              periodsAllocated: 40,
              topics: [
                {
                  id: 'phy-vi-efficacy',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence:
                    'Demonstrate mastery of concepts, theories and principles in Physics',
                  specificCompetenceCode: '1.3',
                  specificCompetence:
                    'Analyse the efficacy of different techniques and instruments used to carry out measurements in Physics',
                  activityCode: '1.3',
                  officialTopicName: 'Efficacy of Measurement Techniques & Instruments (Form VI)',
                  learningObjectives: [
                    'Evaluate loading errors, impedance matching, and accuracy trade-offs across Form VI measurement techniques.',
                  ],
                  subtopics: [
                    { id: 'eff-vi-eval', title: 'Null-deflection vs direct-reading instruments', status: 'planned' },
                  ],
                  periodsAllocated: 40,
                  suggestedResources: ['Potentiometer, Wheatstone bridge, digital multimeters'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'circuits-lab',
                      label: 'DC Circuits & Metre Bridge',
                      reason: 'Compare null-deflection Metre Bridge balancing against direct ammeter/voltmeter readings.',
                      preset: { toolId: 'circuits-lab', circuitsMode: 'bridge' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.3, pp. 24–25.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 4 · SC 1.3', 'pp. 24–25'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Efficacy comparison studies for Form VI methods are not yet authored.',
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'phy-vi-mc2',
          code: '2.0',
          title: 'Conduct experiments in Physics',
          specificCompetences: [
            {
              id: 'phy-vi-sc2-1',
              code: '2.1',
              title: 'Carry out experiments in Physics',
              periodsAllocated: 85,
              topics: [
                {
                  id: 'phy-vi-experiments',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Conduct experiments in Physics',
                  specificCompetenceCode: '2.1',
                  specificCompetence: 'Carry out experiments in Physics',
                  activityCode: '2.1',
                  officialTopicName: 'Form VI Physics Experiments & ICT Investigation Reports',
                  learningObjectives: [
                    'Design, execute, and present ICT-analysed experiments in electricity, electromagnetism, electronics, energy, medical physics, and atomic physics.',
                  ],
                  subtopics: [
                    { id: 'exp-vi-lab', title: 'Form VI practical investigations & virtual labs', status: 'planned' },
                    { id: 'exp-vi-ict', title: 'ICT presentation of experimental reports', status: 'planned' },
                  ],
                  periodsAllocated: 85,
                  suggestedResources: ['Virtual labs', 'Laboratory instruments', 'ICT spreadsheets/Python'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'circuits-lab',
                      label: 'DC Circuits & Metre Bridge',
                      reason: 'Run Form VI RC transient and Wheatstone null practicals.',
                      preset: { toolId: 'circuits-lab', circuitsMode: 'rc' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 2.1, p. 26.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 4 · SC 2.1', 'p. 26'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Form VI practical investigation guides and circuit/optics lab sheets are not yet authored.',
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'phy-vi-mc3',
          code: '3.0',
          title: 'Conduct a project in Physics',
          specificCompetences: [
            {
              id: 'phy-vi-sc3-1',
              code: '3.1',
              title: 'Conduct a project in Physics',
              periodsAllocated: 50,
              topics: [
                {
                  id: 'phy-vi-project',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '3.0',
                  mainCompetence: 'Conduct a project in Physics',
                  specificCompetenceCode: '3.1',
                  specificCompetence: 'Conduct a project in Physics',
                  activityCode: '3.1',
                  officialTopicName: 'Physics Research Project (Completion & Prototype Appraisal)',
                  learningObjectives: [
                    'Appraise and refine prototypes developed in Form V and submit the final research project report.',
                  ],
                  subtopics: [
                    { id: 'pproj-vi-refine', title: 'Prototype appraisal & improvement', status: 'planned' },
                    { id: 'pproj-vi-report', title: 'Final research project report submission', status: 'planned' },
                  ],
                  periodsAllocated: 50,
                  suggestedResources: ['Field reports', 'Journal papers', 'Prototype apparatus'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [],
                  references: [
                    {
                      title: 'TIE Physics Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 3.1, p. 27.',
                      url: PHYSICS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: physicsSource('Table 4 · SC 3.1', 'p. 27'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Prototype evaluation rubrics and final report templates are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'phy-vi-sc-ext-broad',
              code: 'EXT',
              title: 'Extended Quantum, Acoustics & Solid-State Physics',
              periodsAllocated: null,
              topics: [
                {
                  id: 'phy-ext-acoustics-doppler',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '3.0',
                  mainCompetence: 'Conduct a project in Physics',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Quantum, Acoustics & Solid-State Physics',
                  activityCode: 'EXT-SND',
                  officialTopicName: 'Acoustics, Resonance Pipes & the Doppler Effect',
                  learningObjectives: [
                    'Compute decibel sound intensity levels and resonant frequencies in open and closed air columns.',
                    'Calculate shifted observed frequencies for moving sound sources and moving observers.',
                  ],
                  subtopics: [
                    { id: 'snd-intensity', title: 'Sound intensity, inverse square law & decibels', status: 'authored' },
                    { id: 'snd-pipes', title: 'Standing waves in strings, open & closed pipes', status: 'authored' },
                    { id: 'snd-doppler', title: 'Beats & acoustic Doppler shift equations', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['Wave & Double-Slit Bench'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'wave-optics',
                      label: 'Wave & Double-Slit Bench',
                      reason: 'Visualise standing wave harmonic nodes and antinodes.',
                      preset: { toolId: 'wave-optics', wavePreset: 'standing' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended Physics Track',
                      detail: 'Sound engineering, musical harmonics, and radar/medical Doppler.',
                    },
                  ],
                  officialSourceReference: physicsSource('Extension · Acoustics', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
                {
                  id: 'phy-ext-quantum',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '3.0',
                  mainCompetence: 'Conduct a project in Physics',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Quantum, Acoustics & Solid-State Physics',
                  activityCode: 'EXT-QM',
                  officialTopicName: 'Quantum Mechanics, Wave–Particle Duality & Tunneling',
                  learningObjectives: [
                    'Calculate de Broglie matter wavelengths and apply Heisenberg’s uncertainty principle.',
                    'Interpret probability density |ψ|², discrete energy levels in a potential well, and quantum tunneling.',
                  ],
                  subtopics: [
                    { id: 'qm-duality', title: 'de Broglie waves & electron diffraction', status: 'authored' },
                    { id: 'qm-heisenberg', title: 'Heisenberg uncertainty principle (ΔxΔp ≥ ħ/2)', status: 'authored' },
                    { id: 'qm-well', title: 'Wavefunctions, particle-in-a-box & quantum tunneling', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['CAS & Symbolic Math', 'Wave & Double-Slit Bench'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'cas-math',
                      label: 'CAS & Symbolic Math',
                      reason: 'Compute de Broglie wavelengths and quantized well energies.',
                      preset: { toolId: 'cas-math', expression: '6.626e-34 / (9.11e-31 * 2e6)' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended Physics Track',
                      detail: 'Foundational quantum physics underlying lasers, flash memory, and MRI.',
                    },
                  ],
                  officialSourceReference: physicsSource('Extension · Quantum Mechanics', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
                {
                  id: 'phy-ext-materials-semiconductors',
                  subject: 'Physics',
                  subjectId: 'physics',
                  form: 'Form VI',
                  mainCompetenceCode: '3.0',
                  mainCompetence: 'Conduct a project in Physics',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Quantum, Acoustics & Solid-State Physics',
                  activityCode: 'EXT-MAT',
                  officialTopicName: 'Solid-State Physics, Energy Bands & Semiconductors',
                  learningObjectives: [
                    'Distinguish conductors, semiconductors, and insulators using energy band gaps.',
                    'Explain n-type/p-type doping, depletion regions, LEDs, solar photovoltaics, and superconductors.',
                  ],
                  subtopics: [
                    { id: 'mat-bands', title: 'Valence band, conduction band & band gap Eg', status: 'authored' },
                    { id: 'mat-doping', title: 'Intrinsic vs extrinsic silicon (n-type & p-type)', status: 'authored' },
                    { id: 'mat-devices', title: 'p-n junction physics, solar cells, LEDs & superconductors', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['DC Circuits & Metre Bridge'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'circuits-lab',
                      label: 'DC Circuits & Metre Bridge',
                      reason: 'Test resistive and diode-like circuit loads.',
                      preset: { toolId: 'circuits-lab', circuitsMode: 'ohms' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended Physics Track',
                      detail: 'Connects quantum energy bands to silicon chips, LEDs, and solar panels.',
                    },
                  ],
                  officialSourceReference: physicsSource('Extension · Solid-State Physics', 'Broad Track'),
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
      statusNote: 'Schema ready for TIE Form I–IV Ordinary Secondary Physics integration.',
      mainCompetences: [],
    },
    {
      form: 'Form II',
      level: 'O-Level',
      totalPeriodsPerYear: null,
      status: 'planned',
      statusNote: 'Schema ready for TIE Form I–IV Ordinary Secondary Physics integration.',
      mainCompetences: [],
    },
    {
      form: 'Form III',
      level: 'O-Level',
      totalPeriodsPerYear: null,
      status: 'planned',
      statusNote: 'Schema ready for TIE Form I–IV Ordinary Secondary Physics integration.',
      mainCompetences: [],
    },
    {
      form: 'Form IV',
      level: 'O-Level',
      totalPeriodsPerYear: null,
      status: 'planned',
      statusNote: 'Schema ready for TIE Form I–IV Ordinary Secondary Physics integration.',
      mainCompetences: [],
    },
  ],
};
