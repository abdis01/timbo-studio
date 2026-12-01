import type { CurriculumSubject, OfficialSourceReference } from './types';
import { PYTHON_COURSE } from '../data/pythonCourse';

export const CS_SYLLABUS_URL =
  'https://tie.go.tz/uploads/documents/sw-1727269944-COMP%20SCIENCE_FM_V_AND_VI_Syllabus%20_Typesetting_%20FINAL.pdf';

const csSource = (
  section: string,
  pages: string
): OfficialSourceReference => ({
  documentTitle:
    'Computer Science Syllabus for Advanced Secondary Education Form V–VI',
  editionYear: 2023,
  isbn: '978-9987-09-794-4',
  section,
  pages,
  url: CS_SYLLABUS_URL,
});

export const COMPUTER_SCIENCE_CURRICULUM: CurriculumSubject = {
  id: 'computer-science',
  name: 'Computer Science',
  tagline:
    'Official TIE Computer Science Form V–VI: Computer Architecture, Networks, OOP (C++/Java/Python), Operating Systems, Advanced Databases (Form V), and Web Development, Algorithms & Data Structures, Automated & Emerging Technologies, and Data Analysis (Form VI).',
  sourceDocument: {
    title: 'Computer Science Syllabus for Advanced Secondary Education Form V–VI',
    publisher: 'Tanzania Institute of Education (TIE)',
    year: 2023,
    isbn: '978-9987-09-794-4',
    url: CS_SYLLABUS_URL,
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
          id: 'cs-v-mc1',
          code: '1.0',
          title: 'Demonstrate mastery of the principles of Computer Science',
          specificCompetences: [
            {
              id: 'cs-v-sc1-1',
              code: '1.1',
              title: 'Demonstrate understanding of Computer architecture and organisation',
              periodsAllocated: 91,
              topics: [
                {
                  id: 'cs-v-arch-classification',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate understanding of Computer architecture and organisation',
                  activityCode: '1.1(a)',
                  officialTopicName: 'Classification of Computer Architectures & ISA Overview',
                  learningObjectives: [
                    'Classify computer architectures (Von Neumann, Non-Von Neumann, Harvard, Modified Harvard, Flynn’s Taxonomy).',
                    'Explain Instruction Set Architecture (ISA) and trade-offs across smartphones, supercomputers, and embedded systems.',
                  ],
                  subtopics: [
                    { id: 'arch-von-neumann', title: 'Von Neumann & Non-Von Neumann architectures', status: 'planned' },
                    { id: 'arch-harvard', title: 'Harvard & Modified Harvard architectures', status: 'planned' },
                    { id: 'arch-flynn', title: 'Flynn’s Taxonomy (SISD, SIMD, MISD, MIMD)', status: 'planned' },
                  ],
                  periodsAllocated: 91,
                  periodScopeNote: '91 periods shared across SC 1.1(a)–(g)',
                  suggestedResources: ['Logic gate/architecture simulators', 'Presentation slides'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.1(a), pp. 8–9.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 3 · SC 1.1(a)', 'pp. 8–9'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Architecture classification lessons and Von Neumann vs Harvard fetch-cycle diagrams are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'cs-v-boolean-gates',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate understanding of Computer architecture and organisation',
                  activityCode: '1.1(b)',
                  officialTopicName: 'Boolean Algebra & Logic Gates',
                  learningObjectives: [
                    'Apply Boolean identities and De Morgan’s laws to simplify digital logic expressions.',
                    'Construct truth tables and combinational gate circuits (AND, OR, NOT, NAND, NOR, XOR).',
                  ],
                  subtopics: [
                    { id: 'bool-laws', title: 'Boolean algebra laws & simplification', status: 'planned' },
                    { id: 'bool-gates', title: 'Logic gates & truth tables', status: 'planned' },
                  ],
                  periodsAllocated: 91,
                  periodScopeNote: '91 periods shared across SC 1.1(a)–(g)',
                  suggestedResources: ['Logic gate simulation software', 'Boolean truth table handouts'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'logic-gates',
                      label: 'Logic Gates & Adders',
                      reason: 'Test AND, OR, NOT, NAND, NOR, XOR, Half-Adder, and Full-Adder truth tables live.',
                      preset: { toolId: 'logic-gates', logicGatePreset: 'full-adder' },
                    },
                    {
                      toolId: 'set-logic',
                      label: 'Sets, Venn & Truth Tables',
                      reason: 'Verify Boolean equivalences and De Morgan laws via truth tables.',
                      preset: { toolId: 'set-logic', setLogicMode: 'truth-table' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.1(b), pp. 9–10.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  crossSubjectLinks: [
                    {
                      subjectId: 'mathematics',
                      form: 'Form V',
                      topicId: 'math-v-logic',
                      label: 'Mathematics Form V: Logic & Switching Networks',
                      relation: 'Shares propositional logic connectives and switching network formalisms.',
                    },
                    {
                      subjectId: 'physics',
                      form: 'Form VI',
                      topicId: 'phy-vi-electronics',
                      label: 'Physics Form VI: Electronics & Digital Logic',
                      relation: 'Connects Boolean logic gates to semiconductor diode/transistor circuits.',
                    },
                  ],
                  officialSourceReference: csSource('Table 3 · SC 1.1(b)', 'pp. 9–10'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Boolean algebra lessons, Karnaugh/algebraic simplification examples, and interactive logic gate simulator are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'cs-v-memory-isa-io-pipelining',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.1',
                  specificCompetence:
                    'Demonstrate understanding of Computer architecture and organisation',
                  activityCode: '1.1(c)–(g)',
                  officialTopicName:
                    'Memory Hierarchy, ISA/RTL, I/O Systems & Pipelining',
                  learningObjectives: [
                    'Analyse cache memory mapping, memory hierarchy performance, and I/O control (DMA, interrupts, privileged modes).',
                    'Represent instructions in Register Transfer Language (ARM/x86) and explain instruction pipelining and ILP.',
                  ],
                  subtopics: [
                    { id: 'arch-memory', title: 'Memory hierarchy, cache & mapping (1.1c)', status: 'planned' },
                    { id: 'arch-isa', title: 'ISA, RTL & ARM/x86 instruction formats (1.1d)', status: 'planned' },
                    { id: 'arch-io', title: 'I/O subsystems, DMA & interrupts (1.1e–f)', status: 'planned' },
                    { id: 'arch-pipeline', title: 'Pipelining, ILP & parallelism (1.1g)', status: 'planned' },
                  ],
                  periodsAllocated: 91,
                  periodScopeNote: '91 periods shared across SC 1.1(a)–(g)',
                  suggestedResources: ['CPU/Cache virtual simulators', 'Patterson & Hennessy texts'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.1(c)–(g), pp. 10–14.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 3 · SC 1.1(c)–(g)', 'pp. 10–14'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Lessons covering cache mapping, ISA/RTL assembly traces, DMA/interrupts, and pipeline hazards are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'cs-v-sc1-2',
              code: '1.2',
              title: 'Demonstrate mastery of Computer networks',
              periodsAllocated: 91,
              topics: [
                {
                  id: 'cs-v-network-layers',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.2',
                  specificCompetence: 'Demonstrate mastery of Computer networks',
                  activityCode: '1.2(a)–(f)',
                  officialTopicName: 'Network Models, Switching, IP Addressing & TCP/IP Layers',
                  learningObjectives: [
                    'Compare OSI 7-layer and TCP/IP models, transmission media, switched Ethernet/VLANs, and ARP.',
                    'Apply IPv4/IPv6 subnetting, routing/congestion control, TCP vs UDP transport, and application protocols (DNS, HTTP, sockets).',
                  ],
                  subtopics: [
                    { id: 'net-models', title: 'OSI & TCP/IP models, physical media & links (1.2a)', status: 'planned' },
                    { id: 'net-datalink', title: 'Data link layer: Switched LANs, ARP, Ethernet, VLANs (1.2b–c)', status: 'planned' },
                    { id: 'net-network', title: 'Network layer: IPv4/IPv6, subnetting, routing & QoS (1.2d)', status: 'planned' },
                    { id: 'net-transport-app', title: 'Transport (TCP/UDP) & Application (DNS/HTTP/Sockets) (1.2e–f)', status: 'planned' },
                  ],
                  periodsAllocated: 91,
                  periodScopeNote: '91 periods shared across SC 1.2(a)–(g)',
                  suggestedResources: ['Network topology simulators', 'Packet trace scenarios', 'Graph Theory tool'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'graph-theory',
                      label: 'Graph Theory & Shortest Paths',
                      reason: 'Model packet routing graphs and Dijkstra link-state shortest paths.',
                      preset: { toolId: 'graph-theory', graphAlgorithm: 'dijkstra' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.2(a)–(f), pp. 15–22.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 3 · SC 1.2(a)–(f)', 'pp. 15–22'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Lessons and subnetting/routing exercises for OSI & TCP/IP layers are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'cs-v-network-security',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.2',
                  specificCompetence: 'Demonstrate mastery of Computer networks',
                  activityCode: '1.2(g)',
                  officialTopicName: 'Network Security Principles, Firewalls & Audits',
                  learningObjectives: [
                    'Explain network threats, security principles, firewall filtering rules, and network security audit workflows.',
                  ],
                  subtopics: [
                    { id: 'sec-principles', title: 'Network security principles & threat vectors', status: 'planned' },
                    { id: 'sec-firewalls', title: 'Firewalls & network audits', status: 'planned' },
                  ],
                  periodsAllocated: 91,
                  periodScopeNote: '91 periods shared across SC 1.2(a)–(g)',
                  suggestedResources: ['SOC simulator scenarios', 'Firewall rule examples'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.2(g), pp. 22–23.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 3 · SC 1.2(g)', 'pp. 22–23'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Core TIE Network Security & Firewall audit lessons are not yet authored (only an Extension module on applied modular cryptography currently exists).',
                    ],
                  },
                },
                {
                  id: 'cs-ext-cybersecurity',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.2',
                  specificCompetence: 'Demonstrate mastery of Computer networks',
                  activityCode: 'EXT-CS-01',
                  officialTopicName: 'Cybersecurity & Applied Cryptography (Modular Key Exchange)',
                  learningObjectives: [
                    'Apply the CIA triad and implement modular exponentiation for Diffie–Hellman / RSA public-key exchange in Python.',
                  ],
                  subtopics: [
                    { id: 'ext-cia', title: 'CIA triad & cryptographic hashing', status: 'authored' },
                    { id: 'ext-modpow', title: 'Modular arithmetic & Diffie–Hellman / RSA', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  periodScopeNote: 'Platform enrichment module extending SC 1.2(g)',
                  suggestedResources: ['Python Code Lab'],
                  relatedLessons: [
                    {
                      id: 'lesson-cs-ext-crypto',
                      title: 'Modular Arithmetic & Public-Key Exchange',
                      summary:
                        'Interactive lesson demonstrating one-way modular exponentiation in Python.',
                      linkedCourseId: 'tz-cs-cybersecurity',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'cybersecurity',
                      equations: [
                        'E(m) \\equiv m^e \\pmod{n}, \\quad D(c) \\equiv c^d \\pmod{n}',
                        'A = g^a \\bmod p, \\quad S = B^a \\bmod p = g^{ab} \\bmod p',
                      ],
                    },
                  ],
                  workedExamples: [
                    {
                      id: 'we-cs-ext-dh',
                      title: 'Diffie–Hellman Key Agreement (p=23, g=5)',
                      problem:
                        'Given $p = 23, g = 5$, Alice picks $a = 6$ and Bob picks $b = 15$. Verify both derive the same shared secret.',
                      solution:
                        '$A = 5^6 \\bmod 23 = 8$, $B = 5^{15} \\bmod 23 = 19$. Both compute $S = 2$.',
                    },
                  ],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Run the live Diffie–Hellman modular exponentiation lab.',
                      preset: {
                        toolId: 'code-lab',
                        codeLanguage: 'python',
                        codeSnippet: `def mod_pow(base, exp, mod):\n    result = 1\n    for i in range(exp):\n        result = (result * base) % mod\n    return result\n\nA = mod_pow(5, 6, 23)\nB = mod_pow(5, 15, 23)\nprint("Public A, B:", A, B)\nprint("Shared Secret:", mod_pow(B, 6, 23), mod_pow(A, 15, 23))`,
                      },
                    },
                  ],
                  references: [
                    {
                      title: 'Platform Extension Note',
                      detail:
                        'Supplemental cryptography unit paired with TIE SC 1.2(g) Network Security.',
                    },
                  ],
                  officialSourceReference: csSource(
                    'Extension complementing Table 3 · SC 1.2(g)',
                    'pp. 22–23'
                  ),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'planned',
                    missingNotes: ['Practice problem set for modular ciphers is pending.'],
                  },
                },
              ],
            },
            {
              id: 'cs-v-sc1-4',
              code: '1.4',
              title:
                'Demonstrate mastery of the principles of Object Oriented Programming (using C++/Java/Python)',
              periodsAllocated: 52,
              topics: [
                {
                  id: 'cs-v-oop-paradigm',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.4',
                  specificCompetence:
                    'Demonstrate mastery of the principles of Object Oriented Programming (using C++/Java/Python)',
                  activityCode: '1.4(a)–(b)',
                  officialTopicName: 'OOP Concepts, Program Structure, Tokens & Control Flow',
                  learningObjectives: [
                    'Contrast procedural and object-oriented paradigms (encapsulation, inheritance, composition, polymorphism).',
                    'Write structured programs using variables, operators, conditional branching, and loops in C++/Java/Python.',
                  ],
                  subtopics: [
                    { id: 'oop-paradigm', title: 'OOP paradigm: encapsulation, inheritance, composition & polymorphism', status: 'planned' },
                    { id: 'oop-tokens', title: 'Tokens, data types, control structures & loops', status: 'authored' },
                    { id: 'oop-structure', title: 'General OOP program structure', status: 'planned' },
                  ],
                  periodsAllocated: 52,
                  periodScopeNote: '52 periods shared across SC 1.4(a)–(d)',
                  suggestedResources: ['Python & C++ Code Lab', 'Programming with Python interactive course'],
                  relatedLessons: [
                    {
                      id: 'lesson-cs-oop-python-flow',
                      title: 'Variables, Control Flow & Modular Functions in Python',
                      summary:
                        'Structured decomposition, conditional branching, and loop accumulators in Python.',
                      linkedCourseId: 'tz-cs-python',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'python',
                    },
                  ],
                  workedExamples: [
                    {
                      id: 'we-cs-sum-squares',
                      title: 'Sum of Squares Function in Python',
                      problem:
                        'Write a Python function to compute the sum of squares of the first 5 natural numbers.',
                      solution:
                        'Iterating $i$ from $1$ to $5$ computes $1^2 + 2^2 + 3^2 + 4^2 + 5^2 = 55$.',
                    },
                  ],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Execute Python and C++ syntax and loop structures live.',
                      preset: { toolId: 'code-lab', codeLanguage: 'python' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.4(a)–(b), pp. 24–27.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 3 · SC 1.4(a)–(b)', 'pp. 24–27'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'partial',
                    exercises: 'planned',
                    missingNotes: [
                      'Dedicated OOP paradigm lessons (classes, inheritance, composition, polymorphism) are not yet authored; current authored lessons focus on procedural Python control flow.',
                    ],
                  },
                },
                {
                  id: 'cs-v-oop-constructs',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.4',
                  specificCompetence:
                    'Demonstrate mastery of the principles of Object Oriented Programming (using C++/Java/Python)',
                  activityCode: '1.4(c)–(d)',
                  officialTopicName:
                    'OOP Constructs (Classes, Constructors, Virtual Functions, Files, STL) & Debugging',
                  learningObjectives: [
                    'Implement functions, classes/objects, constructors/destructors, operator overloading, virtual functions, templates, file I/O, and STL.',
                    'Debug syntax, runtime, and logic errors systematically.',
                  ],
                  subtopics: [
                    { id: 'oop-classes', title: 'Classes, objects, constructors & destructors', status: 'planned' },
                    { id: 'oop-poly', title: 'Operator overloading, virtual functions & templates', status: 'planned' },
                    { id: 'oop-files-stl', title: 'File handling, STL & recursion intro', status: 'authored' },
                    { id: 'oop-debug', title: 'Debugging OOP programs', status: 'planned' },
                  ],
                  periodsAllocated: 52,
                  periodScopeNote: '52 periods shared across SC 1.4(a)–(d)',
                  suggestedResources: ['Python & C++ Code Lab', 'Compiler/Debugger'],
                  relatedLessons: [
                    {
                      id: 'lesson-cs-cpp-recursion',
                      title: 'C++ Static Types, Loops & Stack Recursion',
                      summary:
                        'Static typing and recursive stack frame unwinding in C++.',
                      linkedCourseId: 'tz-cs-cpp',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'cpp',
                    },
                  ],
                  workedExamples: [
                    {
                      id: 'we-cs-cpp-fact',
                      title: 'Trace C++ factorial(5)',
                      problem: 'Trace `factorial(5)` across recursive stack frames.',
                      solution:
                        'Frames push down to base case `factorial(1) = 1`, then multiply back up: 1 → 2 → 6 → 24 → 120.',
                    },
                  ],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Run C++ recursion and inspect variable trace output.',
                      preset: { toolId: 'code-lab', codeLanguage: 'cpp' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.4(c)–(d), pp. 27–31.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 3 · SC 1.4(c)–(d)', 'pp. 27–31'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'partial',
                    exercises: 'planned',
                    missingNotes: [
                      'Core C++/Python/Java OOP lessons on classes, constructors/destructors, operator overloading, virtual functions, templates, and file I/O are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'cs-ext-python-track',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.4',
                  specificCompetence:
                    'Demonstrate mastery of the principles of Object Oriented Programming (using C++/Java/Python)',
                  activityCode: 'EXT-PY-16',
                  officialTopicName:
                    'Programming with Python (16-Lesson Interactive Bridging Track)',
                  learningObjectives: [
                    'Build fluency from Beginner variables/types, loops, and functions through Core collections/dictionaries to Higher recursion, sorting, binary search, DP, and physics simulations.',
                  ],
                  subtopics: PYTHON_COURSE.modules.flatMap((m) =>
                    m.lessons.map((l) => ({
                      id: l.id,
                      title: `${l.number} ${l.title} (${l.level})`,
                      status: 'authored' as const,
                    }))
                  ),
                  periodsAllocated: null,
                  periodScopeNote: '16 self-paced interactive lessons + live Python 3 Runner',
                  suggestedResources: ['Interactive Python 3 Runner in Learn & Studio'],
                  relatedLessons: PYTHON_COURSE.modules.flatMap((m) =>
                    m.lessons.map((l) => ({
                      id: `py-link-${l.id}`,
                      title: `${l.number} · ${l.title}`,
                      summary: l.intro,
                      linkedPythonLessonIds: [l.id],
                    }))
                  ),
                  workedExamples: PYTHON_COURSE.modules.flatMap((m) =>
                    m.lessons.slice(0, 1).map((l) => ({
                      id: `we-${l.id}`,
                      title: l.codeTitle,
                      problem: l.codeExplanation,
                      solution: l.walkthrough.join(' '),
                    }))
                  ),
                  practiceQuestions: PYTHON_COURSE.modules.flatMap((m) =>
                    m.lessons.map((l) => ({
                      id: `ex-${l.id}`,
                      prompt: `${l.number} ${l.title}: ${l.challenge.prompt}`,
                      hint: l.challenge.hint,
                      difficulty:
                        l.level === 'Beginner'
                          ? ('Foundation' as const)
                          : l.level === 'Higher'
                          ? ('Exam' as const)
                          : ('Standard' as const),
                    }))
                  ),
                  relatedTools: [
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Open full-screen Python editor & variable tracer.',
                      preset: { toolId: 'code-lab', codeLanguage: 'python' },
                    },
                  ],
                  references: [
                    {
                      title: 'Platform Bridging Track (Extension)',
                      detail:
                        '12-lesson Python curriculum preparing students for Form V SC 1.4 (Programming/OOP) and Form VI SC 1.5 (Algorithms & Data Structures).',
                    },
                  ],
                  crossSubjectLinks: [
                    {
                      subjectId: 'computer-science',
                      form: 'Form VI',
                      topicId: 'cs-vi-sorting-searching',
                      label: 'CS Form VI: Searching & Sorting Algorithms (1.5c–d)',
                      relation: 'Module 4 (Lessons 4.2–4.3) directly prepares binary search and sorting.',
                    },
                  ],
                  officialSourceReference: csSource(
                    'Extension bridging SC 1.4 (Form V) & SC 1.5 (Form VI)',
                    'pp. 24–31, 52–54'
                  ),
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
            {
              id: 'cs-v-sc1-6',
              code: '1.6',
              title: 'Demonstrate mastery of the principles of Operating Systems',
              periodsAllocated: 39,
              topics: [
                {
                  id: 'cs-v-operating-systems',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.6',
                  specificCompetence:
                    'Demonstrate mastery of the principles of Operating Systems',
                  activityCode: '1.6(a)–(c)',
                  officialTopicName:
                    'Operating Systems: Evolution, Scheduling, Deadlocks, Memory & File Systems',
                  learningObjectives: [
                    'Describe OS evolution, kernel structures, and how OS design affects application performance.',
                    'Simulate process/thread lifecycle, CPU scheduling, deadlock prevention/avoidance/recovery, virtual memory, file systems, and I/O management.',
                  ],
                  subtopics: [
                    { id: 'os-evolution', title: 'Evolution, types & OS design (1.6a)', status: 'planned' },
                    { id: 'os-impact', title: 'Impact of OS design on applications (1.6b)', status: 'planned' },
                    { id: 'os-core', title: 'Processes/threads, CPU scheduling, deadlocks, virtual memory & file systems (1.6c)', status: 'planned' },
                  ],
                  periodsAllocated: 39,
                  suggestedResources: ['OS CPU/Memory scheduling simulators', 'Benchmarking tools'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 1.6(a)–(c), pp. 32–36.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 3 · SC 1.6(a)–(c)', 'pp. 32–36'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Operating Systems lessons, CPU scheduling trace examples (FCFS/SJF/Round Robin), and deadlock banker’s exercises are not yet authored.',
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'cs-v-mc2',
          code: '2.0',
          title: 'Demonstrate mastery of the data management',
          specificCompetences: [
            {
              id: 'cs-v-sc2-1',
              code: '2.1',
              title:
                'Demonstrate mastery of Advanced principles of databases and database management systems',
              periodsAllocated: 77,
              topics: [
                {
                  id: 'cs-v-databases',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Demonstrate mastery of the data management',
                  specificCompetenceCode: '2.1',
                  specificCompetence:
                    'Demonstrate mastery of Advanced principles of databases and database management systems',
                  activityCode: '2.1(a)–(f)',
                  officialTopicName:
                    'Database Systems: ER Modelling, Normalization, SQL, Distributed & NoSQL DBMS',
                  learningObjectives: [
                    'Model entities, attributes, relationships, and functional dependencies through 1NF/2NF/3NF normalization.',
                    'Compare relational, hierarchical, network, object-oriented, parallel/distributed, and emerging NoSQL/Big Data/cloud database models and write SQL + PHP database interactions.',
                  ],
                  subtopics: [
                    { id: 'db-er-sql', title: 'Relational design, ER model, SQL, NoSQL & Data Warehouse (2.1a)', status: 'planned' },
                    { id: 'db-levels-norm', title: 'Conceptual/logical/physical design & 1NF–3NF normalization (2.1b)', status: 'authored' },
                    { id: 'db-models', title: 'Database models & relational schemas (2.1c)', status: 'planned' },
                    { id: 'db-dist', title: 'Parallel & distributed DBMS (MySQL, PostgreSQL, SQLite, MongoDB) (2.1d)', status: 'planned' },
                    { id: 'db-emerging', title: 'Emerging NoSQL, Big Data & cloud databases (2.1e)', status: 'planned' },
                    { id: 'db-sql-php', title: 'Database design using SQL and PHP (2.1f)', status: 'planned' },
                  ],
                  periodsAllocated: 77,
                  suggestedResources: ['Relational DBMS (PostgreSQL, MySQL, SQLite)', 'ER diagram tools'],
                  relatedLessons: [
                    {
                      id: 'lesson-cs-db-norm',
                      title: 'Indexing Keys & Relational Normalization (1NF–3NF)',
                      summary:
                        'Eliminating insertion, update, and deletion anomalies alongside asymptotic sorting cost for B-tree indexes.',
                      linkedCourseId: 'tz-cs-databases',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'database',
                    },
                  ],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'sql-lab',
                      label: 'SQL & 3NF Database Lab',
                      reason: 'Execute SELECT, INNER JOIN, GROUP BY, INSERT, UPDATE, and DELETE queries on a 3NF school schema.',
                      preset: { toolId: 'sql-lab' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 3, SC 2.1(a)–(f), pp. 37–45.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 3 · SC 2.1(a)–(f)', 'pp. 37–45'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Dedicated interactive SQL playground, ER modelling walkthroughs, normalization worked examples, and NoSQL/PHP database guides are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'cs-v-sc-ext-broad',
              code: 'EXT',
              title: 'Extended Computer Science Foundations & Tooling',
              periodsAllocated: null,
              topics: [
                {
                  id: 'cs-ext-number-systems',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Demonstrate mastery of the data management',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Computer Science Foundations & Tooling',
                  activityCode: 'EXT-NUM',
                  officialTopicName: 'Number Systems, Binary Arithmetic & UTF-8 Encoding',
                  learningObjectives: [
                    'Convert fluently between binary, octal, decimal, and hexadecimal.',
                    'Perform Two’s Complement signed arithmetic, IEEE 754 floating-point encoding, and UTF-8 character representation.',
                  ],
                  subtopics: [
                    { id: 'num-bases', title: 'Binary, octal & hexadecimal conversions', status: 'authored' },
                    { id: 'num-twos', title: 'Signed integers & Two’s Complement arithmetic', status: 'authored' },
                    { id: 'num-ieee', title: 'IEEE 754 floating-point representation', status: 'authored' },
                    { id: 'num-utf8', title: 'ASCII vs Unicode & UTF-8 byte encoding', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['Logic Gates Studio', 'Python Code Lab'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'logic-gates',
                      label: 'Logic Gates & Adders',
                      reason: 'Test binary addition with Half-Adders and Full-Adders live.',
                      preset: { toolId: 'logic-gates', logicGatePreset: 'full-adder' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended CS Mastery Track',
                      detail: 'Foundational data representation bridging hardware, networks, and programming.',
                    },
                  ],
                  officialSourceReference: csSource('Extension · Foundations', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
                {
                  id: 'cs-ext-linux-cli',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Demonstrate mastery of the data management',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Computer Science Foundations & Tooling',
                  activityCode: 'EXT-GIT',
                  officialTopicName: 'Linux Command Line, File Permissions & Git Version Control',
                  learningObjectives: [
                    'Navigate Linux filesystems, chain commands with pipes, and manage chmod/chown permissions.',
                    'Track project history cleanly with Git commits, branches, merges, and remote workflows.',
                  ],
                  subtopics: [
                    { id: 'cli-nav', title: 'Filesystem navigation, pipes & redirection', status: 'authored' },
                    { id: 'cli-perm', title: 'Users, processes & octal chmod permissions', status: 'authored' },
                    { id: 'git-core', title: 'Git staging, commits, diff & branching', status: 'authored' },
                    { id: 'git-collab', title: 'Merging, resolving conflicts & pull requests', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['Linux Terminal Practice', 'Git CLI'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Write automation scripts and inspect output cleanly.',
                      preset: { toolId: 'code-lab', codeLanguage: 'python' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended CS Mastery Track',
                      detail: 'Practical developer environment and source control essentials.',
                    },
                  ],
                  officialSourceReference: csSource('Extension · Developer Tools', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
                {
                  id: 'cs-ext-compilers',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form V',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Demonstrate mastery of the data management',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Computer Science Foundations & Tooling',
                  activityCode: 'EXT-CMP',
                  officialTopicName: 'Compilers, Interpreters, Regex & Formal Grammars',
                  learningObjectives: [
                    'Trace source code from lexical tokens and regular expressions through parsing into an Abstract Syntax Tree (AST).',
                    'Compare native AOT compilers, bytecode virtual machines (JVM/Python), and JIT execution.',
                  ],
                  subtopics: [
                    { id: 'cmp-regex', title: 'Regular expressions & finite state automata', status: 'authored' },
                    { id: 'cmp-lex-parse', title: 'Lexing, BNF grammars & Abstract Syntax Trees', status: 'authored' },
                    { id: 'cmp-exec', title: 'Compilers vs interpreters vs bytecode VMs', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['Python & C++ Code Lab'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Compare compiled C++ types against interpreted Python execution.',
                      preset: { toolId: 'code-lab', codeLanguage: 'cpp' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended CS Mastery Track',
                      detail: 'How programming languages translate human code into machine instructions.',
                    },
                  ],
                  officialSourceReference: csSource('Extension · Language Design', 'Broad Track'),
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
          id: 'cs-vi-mc1',
          code: '1.0',
          title: 'Demonstrate mastery of the principles of Computer Science',
          specificCompetences: [
            {
              id: 'cs-vi-sc1-3',
              code: '1.3',
              title:
                'Demonstrate mastery of web application development (Using PHP/Python, JavaScript, CSS, etc)',
              periodsAllocated: 111,
              topics: [
                {
                  id: 'cs-vi-web-frontend',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.3',
                  specificCompetence:
                    'Demonstrate mastery of web application development (Using PHP/Python, JavaScript, CSS, etc)',
                  activityCode: '1.3(a)–(f)',
                  officialTopicName:
                    'Modern Front-End Web Applications, DOM, Web APIs, CSS & Rich Frameworks',
                  learningObjectives: [
                    'Distinguish static websites from rich web applications and modern frameworks (React, Angular, Django).',
                    'Build responsive interfaces with CSS, HTML controls, DOM manipulation, and browser Web APIs (Canvas, Drag & Drop, Storage, Media).',
                  ],
                  subtopics: [
                    { id: 'web-concepts', title: 'Web apps, APIs & frameworks (React, Angular, Django) (1.3a)', status: 'planned' },
                    { id: 'web-dom', title: 'Interactive pages & DOM manipulation (1.3b)', status: 'planned' },
                    { id: 'web-apis', title: 'Web APIs: Canvas, Drag & Drop, Fetch/REST, JSON (1.3c)', status: 'planned' },
                    { id: 'web-rich', title: 'Data-driven & rich desktop-like web apps, CSS & HTML controls (1.3d–f)', status: 'planned' },
                  ],
                  periodsAllocated: 111,
                  periodScopeNote: '111 periods shared across SC 1.3(a)–(g)',
                  suggestedResources: ['Browser DevTools', 'HTML/CSS/JS/React virtual lab'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.3(a)–(f), pp. 46–51.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 4 · SC 1.3(a)–(f)', 'pp. 46–51'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Web application architecture, DOM, Canvas API, REST/JSON, and CSS/React lessons are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'cs-vi-web-backend',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.3',
                  specificCompetence:
                    'Demonstrate mastery of web application development (Using PHP/Python, JavaScript, CSS, etc)',
                  activityCode: '1.3(g)',
                  officialTopicName: 'Server-Side Back-End, Routing, ORM & REST APIs',
                  learningObjectives: [
                    'Develop back-end services using PHP, Python (Flask/Django), Node.js (Express), or Java (Spring Boot).',
                    'Handle GET/POST routing, ORM database queries, JSON/XML serialization, and secure user accounts.',
                  ],
                  subtopics: [
                    { id: 'back-routing', title: 'Server routing (GET/POST, query & body)', status: 'planned' },
                    { id: 'back-orm', title: 'Database interaction with ORM & REST API design', status: 'planned' },
                    { id: 'back-auth', title: 'Templates, sessions & secure user accounts', status: 'planned' },
                  ],
                  periodsAllocated: 111,
                  periodScopeNote: '111 periods shared across SC 1.3(a)–(g)',
                  suggestedResources: ['Python Flask/Django', 'Node.js Express', 'REST clients'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.3(g), p. 52.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 4 · SC 1.3(g)', 'p. 52'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Server-side Flask/Django/Express routing, ORM, and REST endpoint lessons are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'cs-vi-sc1-5',
              code: '1.5',
              title: 'Demonstrate mastery of basic principles of Algorithms and Data structures',
              periodsAllocated: 111,
              topics: [
                {
                  id: 'cs-vi-linear-trees-graphs',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.5',
                  specificCompetence:
                    'Demonstrate mastery of basic principles of Algorithms and Data structures',
                  activityCode: '1.5(a)–(b), (e)–(f)',
                  officialTopicName:
                    'Data Structures (Arrays, Linked Lists, Stacks, Queues, BST, AVL, Graphs, Hash Tables)',
                  learningObjectives: [
                    'Describe linear and non-linear data structures and implement arrays, linked lists, stacks, queues, binary search trees, AVL balanced trees, graphs, and hash tables in OOP.',
                  ],
                  subtopics: [
                    { id: 'ds-concept', title: 'Concept of data structures & abstract data types (1.5a)', status: 'planned' },
                    { id: 'ds-linear', title: 'Arrays, linked lists, stacks & queues (1.5b, 1.5e–f)', status: 'planned' },
                    { id: 'ds-trees-hash', title: 'Binary search trees, AVL trees & hash tables (1.5f)', status: 'planned' },
                    { id: 'ds-graphs', title: 'Graphs & shortest-path / traversal search (1.5f)', status: 'authored' },
                  ],
                  periodsAllocated: 111,
                  periodScopeNote: '111 periods shared across SC 1.5(a)–(g)',
                  suggestedResources: ['Graph Theory Studio', 'Python & C++ Code Lab', 'Jeliot simulators'],
                  relatedLessons: [
                    {
                      id: 'lesson-cs-graphs-authored',
                      title: 'State-Space Search & Shortest Path Planning (BFS/DFS/Dijkstra)',
                      summary:
                        'Interactive graph traversal and Dijkstra weighted path relaxation.',
                      linkedCourseId: 'tz-cs-ai',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'ai-search',
                      equations: ['d[v] = \\min(d[v],\\; d[u] + w(u, v))'],
                    },
                  ],
                  workedExamples: [
                    {
                      id: 'we-cs-dijkstra',
                      title: 'Shortest Path Relaxation',
                      problem:
                        'Find the minimum-cost route across a weighted transit graph using Dijkstra.',
                      solution:
                        'Nodes relax in increasing cumulative distance order using priority updates, guaranteeing shortest total path weight.',
                    },
                  ],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'graph-theory',
                      label: 'Graph Theory & Paths',
                      reason: 'Step through BFS, DFS, Dijkstra, and Prim MST on editable node graphs.',
                      preset: { toolId: 'graph-theory', graphAlgorithm: 'dijkstra' },
                    },
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Implement linked lists, stacks, and trees in Python or C++.',
                      preset: { toolId: 'code-lab', codeLanguage: 'cpp' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.5(a)–(b), (e)–(f), pp. 52–54.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 4 · SC 1.5(a)–(b), (e)–(f)', 'pp. 52–54'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'partial',
                    exercises: 'planned',
                    missingNotes: [
                      'Lessons and OOP code implementations for Linked Lists, Stacks, Queues, Binary Search Trees, AVL rotations, and Hash Tables are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'cs-vi-sorting-searching',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form VI',
                  mainCompetenceCode: '1.0',
                  mainCompetence: 'Demonstrate mastery of the principles of Computer Science',
                  specificCompetenceCode: '1.5',
                  specificCompetence:
                    'Demonstrate mastery of basic principles of Algorithms and Data structures',
                  activityCode: '1.5(c)–(d), (g)',
                  officialTopicName:
                    'Searching, Sorting & Asymptotic Algorithm Analysis',
                  learningObjectives: [
                    'Describe and benchmark classic searching (linear, binary) and sorting (Bubble, Insertion, Merge, Quick) algorithms.',
                    'Analyse time and space complexity using Big-O asymptotic notation.',
                  ],
                  subtopics: [
                    { id: 'alg-search', title: 'Classic searching algorithms (linear & binary search)', status: 'authored' },
                    { id: 'alg-sort', title: 'Sorting algorithms & empirical benchmarking (1.5c–d)', status: 'authored' },
                    { id: 'alg-analysis', title: 'Algorithm analysis & Big-O complexity (1.5g)', status: 'authored' },
                  ],
                  periodsAllocated: 111,
                  periodScopeNote: '111 periods shared across SC 1.5(a)–(g)',
                  suggestedResources: ['Sorting & Algorithms D3 Visualizer', 'Python Code Lab'],
                  relatedLessons: [
                    {
                      id: 'lesson-cs-sorting-authored',
                      title: 'Asymptotic Complexity & Divide-and-Conquer Sorting',
                      summary:
                        'Compare O(n²) comparison sorts against O(n log n) MergeSort and QuickSort.',
                      linkedCourseId: 'tz-cs-databases',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'database',
                      equations: ['T(n) = 2T(n/2) + O(n) \\implies O(n \\log n)'],
                    },
                    {
                      id: 'lesson-cs-python-search-sort',
                      title: 'Python Sorting & Binary Search (Lessons 4.2 & 4.3)',
                      summary:
                        'Interactive code walkthroughs for Selection/Insertion sort and O(log n) Binary Search.',
                      linkedPythonLessonIds: ['py-sorting', 'py-binary-search'],
                    },
                  ],
                  workedExamples: [
                    {
                      id: 'we-cs-mergesort-scale',
                      title: 'MergeSort vs BubbleSort on 10,000 Records',
                      problem:
                        'Why does MergeSort outperform BubbleSort on 10,000 student exam records?',
                      solution:
                        'BubbleSort requires ~$n^2/2 \\approx 5\\times 10^7$ comparisons, whereas MergeSort needs only $n\\log_2 n \\approx 1.3\\times 10^5$ operations.',
                    },
                  ],
                  practiceQuestions: [
                    {
                      id: 'ex-cs-binary-search',
                      prompt:
                        'Trace Binary Search step-by-step on a sorted array of 16 integers and state the worst-case comparison count.',
                      hint: 'Count how many times 16 can be halved before reaching 1.',
                      difficulty: 'Exam',
                    },
                  ],
                  relatedTools: [
                    {
                      toolId: 'sorting-viz',
                      label: 'Sorting & Searching Lab',
                      reason: 'Step through Binary Search, Linear Search, QuickSort, MergeSort, InsertionSort, and BubbleSort.',
                      preset: { toolId: 'sorting-viz', sortingMode: 'binary-search' },
                    },
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Benchmark sorting scripts directly in Python.',
                      preset: { toolId: 'code-lab', codeLanguage: 'python' },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 1.5(c)–(d), (g), pp. 52–54.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 4 · SC 1.5(c)–(d), (g)', 'pp. 52–54'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'partial',
                    missingNotes: [
                      'Formal master-theorem / recurrence proof exercises for 1.5(g) are still expanding.',
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'cs-vi-mc2',
          code: '2.0',
          title: 'Demonstrate mastery of the data management',
          specificCompetences: [
            {
              id: 'cs-vi-sc2-3',
              code: '2.3',
              title:
                'Demonstrate understanding of Automated and Emerging system and how sensors, microprocessors and actuators can be used in collaboration to create automated systems',
              periodsAllocated: 96,
              topics: [
                {
                  id: 'cs-vi-automated-systems',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form VI',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Demonstrate mastery of the data management',
                  specificCompetenceCode: '2.3',
                  specificCompetence:
                    'Demonstrate understanding of Automated and Emerging system and how sensors, microprocessors and actuators can be used in collaboration to create automated systems',
                  activityCode: '2.3(a)–(c)',
                  officialTopicName: 'Automated Systems (Sensors, Microprocessors & Actuators)',
                  learningObjectives: [
                    'Explain how sensors, microprocessors, and actuators collaborate in closed-loop automated systems.',
                    'Evaluate automated systems in agriculture, industry, transport, and weather, and design a local automated system prototype.',
                  ],
                  subtopics: [
                    { id: 'auto-arch', title: 'Sensors, microprocessors & actuators (2.3a)', status: 'planned' },
                    { id: 'auto-domains', title: 'Applications across agriculture, industry, transport & weather (2.3b)', status: 'planned' },
                    { id: 'auto-project', title: 'Simple automated system design project (2.3c)', status: 'planned' },
                  ],
                  periodsAllocated: 96,
                  periodScopeNote: '96 periods shared across SC 2.3(a)–(f)',
                  suggestedResources: ['Microprocessor/sensor virtual labs', 'Automated system case studies'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 2.3(a)–(c), pp. 55–56.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 4 · SC 2.3(a)–(c)', 'pp. 55–56'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Automated control loop lessons (sensors, ADC, microcontroller feedback, actuators) are not yet authored.',
                    ],
                  },
                },
                {
                  id: 'cs-vi-emerging-ai',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form VI',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Demonstrate mastery of the data management',
                  specificCompetenceCode: '2.3',
                  specificCompetence:
                    'Demonstrate understanding of Automated and Emerging system and how sensors, microprocessors and actuators can be used in collaboration to create automated systems',
                  activityCode: '2.3(d)–(f)',
                  officialTopicName:
                    'Emerging Technologies, Artificial Intelligence, Machine Learning & Neural Networks',
                  learningObjectives: [
                    'Describe Artificial Intelligence, Machine Learning, 3D/holographic imaging, Virtual Reality (VR), and Augmented Reality (AR) and their societal impacts.',
                    'Demonstrate neural network structure (layers, neurons, weights, biases, activation functions) and build simple Python ML models.',
                  ],
                  subtopics: [
                    { id: 'emg-overview', title: 'Emerging tech: AI, ML, 3D/Holographic, VR, AR (2.3d, 2.3f)', status: 'planned' },
                    { id: 'emg-search', title: 'AI state-space search & perceptron decision boundaries', status: 'authored' },
                    { id: 'emg-nn', title: 'Neural networks, chatbot & image classifier in Python (2.3e)', status: 'planned' },
                  ],
                  periodsAllocated: 96,
                  periodScopeNote: '96 periods shared across SC 2.3(a)–(f)',
                  suggestedResources: ['Graph Theory Studio', 'Python Code Lab', 'Prolog / AI tools'],
                  relatedLessons: [
                    {
                      id: 'lesson-cs-ai-perceptron',
                      title: 'AI State-Space Search & Perceptron Model',
                      summary:
                        'Frontier expansion search combined with weighted linear perceptron equation.',
                      linkedCourseId: 'tz-cs-ai',
                      linkedCourseSectionIndex: 0,
                      diagramType: 'ai-search',
                      equations: [
                        'y = \\sigma\\left(\\sum_{i=1}^{n} w_i x_i + b\\right)',
                      ],
                    },
                  ],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'graph-theory',
                      label: 'Graph Theory & Paths',
                      reason: 'Visualise BFS/DFS/Dijkstra state-space exploration.',
                      preset: { toolId: 'graph-theory', graphAlgorithm: 'bfs' },
                    },
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Prototype perceptron activation or rule-based Python logic.',
                      preset: {
                        toolId: 'code-lab',
                        codeLanguage: 'python',
                        codeSnippet: `# Single Perceptron Step\nx = [1.0, 0.5]\nw = [0.8, -0.4]\nbias = 0.1\nz = sum(xi * wi for xi, wi in zip(x, w)) + bias\npred = 1 if z >= 0 else 0\nprint("Weighted sum:", round(z, 3), "Prediction:", pred)`,
                      },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 2.3(d)–(f), pp. 56–59.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  officialSourceReference: csSource('Table 4 · SC 2.3(d)–(f)', 'pp. 56–59'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'partial',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Dedicated lessons on multi-layer neural network training, VR/AR, 3D holographic imaging, and Python ML chatbot/classifier projects are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'cs-vi-sc2-2',
              code: '2.2',
              title: 'Mastering principles of computer data analysis',
              periodsAllocated: 32,
              topics: [
                {
                  id: 'cs-vi-data-analysis',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form VI',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Demonstrate mastery of the data management',
                  specificCompetenceCode: '2.2',
                  specificCompetence: 'Mastering principles of computer data analysis',
                  activityCode: '2.2(a)–(b)',
                  officialTopicName: 'Advanced Data Analysis, Visualisation & Interpretation',
                  learningObjectives: [
                    'Perform advanced data analysis using spreadsheets, Python, or SPSS.',
                    'Select effective visualisations and interpret statistical patterns accurately.',
                  ],
                  subtopics: [
                    { id: 'da-tools', title: 'Advanced analysis using Excel, Python & SPSS (2.2a)', status: 'planned' },
                    { id: 'da-viz', title: 'Data visualisation & results interpretation (2.2b)', status: 'planned' },
                  ],
                  periodsAllocated: 32,
                  suggestedResources: ['Raw datasets', 'Python Code Lab', 'Excel / SPSS'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Aggregate datasets and compute summary metrics in Python.',
                      preset: {
                        toolId: 'code-lab',
                        codeLanguage: 'python',
                        codeSnippet: `scores = [68, 74, 81, 79, 92, 85]\nprint("Count:", len(scores), "Mean:", round(sum(scores)/len(scores), 2), "Max:", max(scores))`,
                      },
                    },
                  ],
                  references: [
                    {
                      title: 'TIE Computer Science Form V–VI Syllabus (2023)',
                      detail: 'Table 4, SC 2.2(a)–(b), p. 60.',
                      url: CS_SYLLABUS_URL,
                    },
                  ],
                  crossSubjectLinks: [
                    {
                      subjectId: 'mathematics',
                      form: 'Form VI',
                      topicId: 'math-vi-statistics',
                      label: 'Mathematics Form VI: Advanced Statistics',
                      relation: 'Applies central tendency, variance, quartiles, and percentiles computationally.',
                    },
                  ],
                  officialSourceReference: csSource('Table 4 · SC 2.2(a)–(b)', 'p. 60'),
                  curriculumStatus: 'TIE syllabus',
                  contentStatus: {
                    lessons: 'planned',
                    workedExamples: 'planned',
                    exercises: 'planned',
                    missingNotes: [
                      'Computer data analysis tutorials (data cleaning, exploratory charts, Python/SPSS workflows) are not yet authored.',
                    ],
                  },
                },
              ],
            },
            {
              id: 'cs-vi-sc-ext-broad',
              code: 'EXT',
              title: 'Extended Software Engineering, Algorithms & Cloud Systems',
              periodsAllocated: null,
              topics: [
                {
                  id: 'cs-ext-dynamic-programming',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form VI',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Demonstrate mastery of the data management',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Software Engineering, Algorithms & Cloud Systems',
                  activityCode: 'EXT-DP',
                  officialTopicName: 'Dynamic Programming, Greedy Algorithms & Backtracking',
                  learningObjectives: [
                    'Spot overlapping subproblems and convert exponential recursion into O(n) or O(nW) dynamic programming.',
                    'Choose cleanly between Greedy choices, Dynamic Programming tables, and Backtracking search.',
                  ],
                  subtopics: [
                    { id: 'dp-memo-tab', title: 'Memoization vs bottom-up tabulation', status: 'authored' },
                    { id: 'dp-knapsack', title: '0/1 Knapsack, coin change & edit distance', status: 'authored' },
                    { id: 'dp-greedy-bt', title: 'Greedy interval scheduling & backtracking', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['Python & C++ Code Lab', 'Graph Theory Studio'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Test bottom-up dynamic programming tables live.',
                      preset: { toolId: 'code-lab', codeLanguage: 'python' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended CS Mastery Track',
                      detail: 'Algorithm design techniques used in competitive programming and interviews.',
                    },
                  ],
                  officialSourceReference: csSource('Extension · Algorithms', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
                {
                  id: 'cs-ext-system-design',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form VI',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Demonstrate mastery of the data management',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Software Engineering, Algorithms & Cloud Systems',
                  activityCode: 'EXT-SYS',
                  officialTopicName: 'Distributed Systems, Caching, Load Balancing & Cloud APIs',
                  learningObjectives: [
                    'Design scalable backend architectures with load balancers, caches, CDNs, and message queues.',
                    'Reason about horizontal vs vertical scaling, CAP theorem, and database replication.',
                  ],
                  subtopics: [
                    { id: 'sys-scale', title: 'Vertical vs horizontal scaling & load balancing', status: 'authored' },
                    { id: 'sys-cache', title: 'Caching strategies (CDN, Redis, write-through)', status: 'authored' },
                    { id: 'sys-cap', title: 'Replication, sharding & CAP theorem trade-offs', status: 'authored' },
                    { id: 'sys-containers', title: 'Containers (Docker) & event-driven queues', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['SQL & 3NF Database Lab', 'Graph Theory Studio'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'sql-lab',
                      label: 'SQL & 3NF Database Lab',
                      reason: 'Inspect indexed relational queries that underpin scalable backends.',
                      preset: { toolId: 'sql-lab' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended CS Mastery Track',
                      detail: 'Modern backend infrastructure and cloud engineering architecture.',
                    },
                  ],
                  officialSourceReference: csSource('Extension · Cloud Systems', 'Broad Track'),
                  curriculumStatus: 'Extension',
                  contentStatus: {
                    lessons: 'authored',
                    workedExamples: 'authored',
                    exercises: 'authored',
                    missingNotes: [],
                  },
                },
                {
                  id: 'cs-ext-testing-clean-code',
                  subject: 'Computer Science',
                  subjectId: 'computer-science',
                  form: 'Form VI',
                  mainCompetenceCode: '2.0',
                  mainCompetence: 'Demonstrate mastery of the data management',
                  specificCompetenceCode: 'EXT',
                  specificCompetence: 'Extended Software Engineering, Algorithms & Cloud Systems',
                  activityCode: 'EXT-SWE',
                  officialTopicName: 'Software Engineering, Automated Testing & Design Patterns',
                  learningObjectives: [
                    'Write unit, integration, and end-to-end tests with assertions, mocks, and CI pipelines.',
                    'Apply clean architecture and classic design patterns (Strategy, Observer, Factory).',
                  ],
                  subtopics: [
                    { id: 'swe-sdlc', title: 'Agile workflows, specifications & code reviews', status: 'authored' },
                    { id: 'swe-test', title: 'Test pyramid: unit, integration & E2E testing', status: 'authored' },
                    { id: 'swe-solid', title: 'SOLID principles & refactoring code smells', status: 'authored' },
                    { id: 'swe-patterns', title: 'Factory, Observer & Strategy patterns', status: 'authored' },
                  ],
                  periodsAllocated: null,
                  suggestedResources: ['Python & C++ Code Lab'],
                  relatedLessons: [],
                  workedExamples: [],
                  practiceQuestions: [],
                  relatedTools: [
                    {
                      toolId: 'code-lab',
                      label: 'Python & C++ Code Lab',
                      reason: 'Prototype modular functions and test boundary assertions.',
                      preset: { toolId: 'code-lab', codeLanguage: 'python' },
                    },
                  ],
                  references: [
                    {
                      title: 'Extended CS Mastery Track',
                      detail: 'Production software craft, testing discipline, and maintainable design.',
                    },
                  ],
                  officialSourceReference: csSource('Extension · Software Craft', 'Broad Track'),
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
      statusNote: 'Schema ready for TIE Form I–IV Ordinary Secondary Computer Science integration.',
      mainCompetences: [],
    },
    {
      form: 'Form II',
      level: 'O-Level',
      totalPeriodsPerYear: null,
      status: 'planned',
      statusNote: 'Schema ready for TIE Form I–IV Ordinary Secondary Computer Science integration.',
      mainCompetences: [],
    },
    {
      form: 'Form III',
      level: 'O-Level',
      totalPeriodsPerYear: null,
      status: 'planned',
      statusNote: 'Schema ready for TIE Form I–IV Ordinary Secondary Computer Science integration.',
      mainCompetences: [],
    },
    {
      form: 'Form IV',
      level: 'O-Level',
      totalPeriodsPerYear: null,
      status: 'planned',
      statusNote: 'Schema ready for TIE Form I–IV Ordinary Secondary Computer Science integration.',
      mainCompetences: [],
    },
  ],
};
