# CURRICULUM_MAP.md — Tanzanian Advanced Secondary (Form V–VI) TIE Curriculum Architecture

## 1. Navigation & Architectural Placement
- Top-level navigation remains strictly **`Home | Learn | Studio`** (`src/components/TopNav.tsx`) with zero added top-level sections.
- All official TIE curriculum browsing, competence hierarchies, topic specifications, authored lessons, worked examples, and exercises live inside **`Learn`** (`src/components/LearnView.tsx`, `src/components/curriculum/*`).
- Related interactive calculators, plotters, physics sandboxes, graph visualizers, sorting benchmarks, and Python/C++ code runners launch directly into **`Studio`** (`src/components/StudioView.tsx`) via `ToolLaunchPreset`.

---

## 2. Official 2023 TIE Syllabus Sources

| Subject | Official Document Citation | ISBN | Weekly Periods & Assessment Split | Official URL |
| :--- | :--- | :--- | :--- | :--- |
| **Mathematics** | Ministry of Education, Science and Technology (2023). *Mathematics Syllabus for Advanced Secondary Education Form V–VI*. Tanzania Institute of Education. | `978-9987-09-826-2` | 10 periods/week (40 min); CA 30% + NECTA Form VI Exam 70% | `https://www.tie.go.tz/uploads/documents/sw-1727267396-Advanced%20Mathematics.pdf` |
| **Physics** | Ministry of Education, Science and Technology (2023). *Physics Syllabus for Advanced Secondary Education Form V–VI*. Tanzania Institute of Education. | `978-9987-09-840-8` | 10 periods/week (40 min); CA 30% + NECTA Form VI Exam 70% | `https://www.tie.go.tz/uploads/documents/sw-1727271434-Physics%20Syllabus%20for%20Advanced%20final.pdf` |
| **Computer Science** | Ministry of Education, Science and Technology (2023). *Computer Science Syllabus for Advanced Secondary Education Form V–VI*. Tanzania Institute of Education. | `978-9987-09-794-4` | 10 periods/week (40 min); CA 30% + NECTA Form VI Exam 70% | `https://tie.go.tz/uploads/documents/sw-1727269944-COMP%20SCIENCE_FM_V_AND_VI_Syllabus%20_Typesetting_%20FINAL.pdf` |

---

## 3. Data Schema & Modular Architecture

All types live in `src/curriculum/types.ts`, with per-subject modules enforcing strict subject separation:
- `src/curriculum/mathematics.ts` (`MATHEMATICS_CURRICULUM`)
- `src/curriculum/physics.ts` (`PHYSICS_CURRICULUM`)
- `src/curriculum/computerScience.ts` (`COMPUTER_SCIENCE_CURRICULUM`)
- `src/curriculum/index.ts` (query helpers & `validateCurriculumIntegrity()`)
- `src/curriculum/curriculum.test.ts` (automated `node:test` verification)

Hierarchy implemented:
```
Subject (CurriculumSubject)
  └─ Form (CurriculumFormUnit: 'Form I' | 'Form II' | 'Form III' | 'Form IV' | 'Form V' | 'Form VI')
       └─ Main competence (CurriculumMainCompetence)
            └─ Specific competence (CurriculumSpecificCompetence)
                 └─ Topic (CurriculumTopic)
                      ├─ Subtopics (CurriculumSubtopic[])
                      ├─ Learning objectives (string[])
                      ├─ Related lessons (TopicLessonRef[])
                      ├─ Worked examples (TopicWorkedExampleRef[])
                      ├─ Practice exercises (TopicExerciseRef[])
                      ├─ Related Studio tools (TopicToolLink[])
                      ├─ Cross-subject links (CrossSubjectLink[], optional metadata only)
                      ├─ Official source reference (OfficialSourceReference)
                      └─ Curriculum status ('TIE syllabus' | 'Extension') & honest ContentStatus
```

### Extensibility to Form I–IV
Each subject already declares `Form I`, `Form II`, `Form III`, and `Form IV` `CurriculumFormUnit` slots with `level: 'O-Level'`, `status: 'planned'`, and an empty `mainCompetences: []` array. Importing future TIE Form I–IV syllabuses requires only populating those `mainCompetences` arrays without modifying types, components, or navigation.

---

## 4. Complete Curriculum Map

### A. Advanced Mathematics (`src/curriculum/mathematics.ts`)

#### Form V (Table 3, pp. 8–19 · 350 periods/year)
| Main Competence | Specific Competence | Topic | Periods | Status | Authored Content | Studio Tools |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(a)` Functions | 110 (shared) | TIE syllabus | Outline only | `plot-2d`, `cas-math` |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(b)` Linear Programming (Transportation) | 110 (shared) | TIE syllabus | Outline only | `cas-math` |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(c)` Coordinate Geometry (Lines, Locus & Circles) | 110 (shared) | TIE syllabus | Outline only | `plot-2d` |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(d)` Trigonometry | 110 (shared) | TIE syllabus | Outline only | `plot-2d` |
| `1.0` Advanced concepts | `1.2` Calculus | `1.2(a)` Differentiation | 90 (shared) | TIE syllabus | Partial (`tz-math-calculus`) | `plot-2d`, `cas-math` |
| `1.0` Advanced concepts | `1.2` Calculus | `1.2(b)` Applications of Differentiation | 90 (shared) | TIE syllabus | Partial (`tz-math-calculus`) | `plot-2d` |
| `1.0` Advanced concepts | `1.2` Calculus | `1.2(c)` Integration | 90 (shared) | TIE syllabus | Partial (`tz-math-calculus`) | `plot-2d` |
| `1.0` Advanced concepts | `1.2` Calculus | `1.2(d)` Applications of Integration | 90 (shared) | TIE syllabus | Outline only | `plot-2d`, `surface-3d` |
| `2.0` Set theory and logic | `2.1` Set theory & logic | `2.1(a)–(b)` Set Theory | 56 (shared) | TIE syllabus | Outline only | `set-logic` |
| `2.0` Set theory and logic | `2.1` Set theory & logic | `2.1(c)–(d)` Logic & Electrical Switching Networks | 56 (shared) | TIE syllabus | Outline only | `set-logic`, `logic-gates` |
| `3.0` Advanced algebra | `3.1` Algebra | `3.1` Advanced Algebra (Series, Roots, Inequalities, 3×3 Matrices, Partial Fractions, Induction, Binomial) | 94 | TIE syllabus | Partial (`tz-math-matrices`) | `cas-math` |
| `4.0` Project | `4.1` Carry out project | `4.1` Mathematics Research Project (Initiation) | Form V phase | TIE syllabus | Outline only | `plot-2d` |

#### Form VI (Table 4, pp. 20–28 · 350 periods/year)
| Main Competence | Specific Competence | Topic | Periods | Status | Authored Content | Studio Tools |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(a)` Hyperbolic Functions | 170 (shared) | TIE syllabus | Outline only | `plot-2d` |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(b)` Probability Theory | 170 (shared) | TIE syllabus | Partial (`tz-math-probability`) | `plot-2d` |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(c)` Random Variables | 170 (shared) | TIE syllabus | Outline only | `plot-2d` |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(d)` First & Second Order Differential Equations | 170 (shared) | TIE syllabus | Outline only | `plot-2d` |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(e)` Applications of Differential Equations | 170 (shared) | TIE syllabus | Outline only | `cas-math` |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(f)` Numerical Methods | 170 (shared) | TIE syllabus | Outline only | `plot-2d`, `code-lab` |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(g)` Coordinate Geometry (Conics & Polar Coordinates) | 170 (shared) | TIE syllabus | Partial (`tz-math-conics`) | `plot-2d` |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(h)` Vectors | 170 (shared) | TIE syllabus | Partial (`tz-math-matrices`) | `surface-3d` |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(i)` Applications of Vectors | 170 (shared) | TIE syllabus | Outline only | `physics-2d` |
| `1.0` Advanced concepts | `1.1` Advanced understanding | `1.1(j)` Complex Numbers | 170 (shared) | TIE syllabus | Outline only | `cas-math` |
| `1.0` Advanced concepts | `1.2` Statistics | `1.2` Advanced Statistics (Coding Method, Quartiles, Percentiles) | 126 | TIE syllabus | Outline only | `code-lab` |
| `2.0` Project | `2.1` Carry out project | `2.1` Mathematics Research Project (Completion & Report) | 54 | TIE syllabus | Outline only | — |

---

### B. Physics (`src/curriculum/physics.ts`)

#### Form V (Table 3, pp. 8–16 · 390 periods/year)
| Main Competence | Specific Competence | Topic | Periods | Status | Authored Content | Studio Tools |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `1.0` Mastery of concepts, theories & principles | `1.1` Concepts, theories & principles | `1.1(a)` Fundamental Principles of Measurement | 105 (shared) | TIE syllabus | Outline only | `vernier-lab`, `cas-math` |
| `1.0` Mastery of concepts, theories & principles | `1.1` Concepts, theories & principles | `1.1(b)` Mechanics & Two-Dimensional Motion | 105 (shared) | TIE syllabus | Partial (`tz-phy-mechanics`, `tz-phy-gravitation`) | `physics-2d`, `physics-3d` |
| `1.0` Mastery of concepts, theories & principles | `1.1` Concepts, theories & principles | `1.1(c)` Thermal Properties of Materials | 105 (shared) | TIE syllabus | Outline only | `cas-math` |
| `1.0` Mastery of concepts, theories & principles | `1.1` Concepts, theories & principles | `1.1(d)` Vibrations and Waves | 105 (shared) | TIE syllabus | Partial (`tz-phy-waves`) | `wave-optics`, `physics-3d` |
| `1.0` Mastery of concepts, theories & principles | `1.1` Concepts, theories & principles | `1.1(e)` Electrostatics | 105 (shared) | TIE syllabus | Outline only | `cas-math` |
| `1.0` Mastery of concepts, theories & principles | `1.2` Use measuring instruments | `1.2(a)–(b)` Form V Instruments, Precision & Accuracy | 55 | TIE syllabus | Outline only | `vernier-lab` |
| `1.0` Mastery of concepts, theories & principles | `1.3` Efficacy of techniques/instruments | `1.3` Efficacy of Measurement Techniques & Instruments | 38 | TIE syllabus | Outline only | `vernier-lab` |
| `2.0` Conduct experiments | `2.1` Carry out experiments | `2.1(a)–(c)` Form V Experiments & ICT Data Analysis | 120 | TIE syllabus | Outline only | `physics-3d`, `physics-2d`, `code-lab` |
| `3.0` Conduct a project | `3.1` Conduct a project | `3.1` Form V Physics Research Project & Prototype | 72 | TIE syllabus | Outline only | — |

#### Form VI (Table 4, pp. 17–27 · 390 periods/year)
| Main Competence | Specific Competence | Topic | Periods | Status | Authored Content | Studio Tools |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `1.0` Mastery of concepts, theories & principles | `1.1` Concepts, theories & principles | `1.1(a)` Current Electricity | 180 (shared) | TIE syllabus | Partial (`tz-phy-circuits`) | `circuits-lab` |
| `1.0` Mastery of concepts, theories & principles | `1.1` Concepts, theories & principles | `1.1(b)` Electromagnetism | 180 (shared) | TIE syllabus | Outline only | `wave-optics` |
| `1.0` Mastery of concepts, theories & principles | `1.1` Concepts, theories & principles | `1.1(c)` Electronics & Telecommunication | 180 (shared) | TIE syllabus | Outline only | `logic-gates` |
| `1.0` Mastery of concepts, theories & principles | `1.1` Concepts, theories & principles | `1.1(d)` Atomic Physics | 180 (shared) | TIE syllabus | Outline only | `cas-math` |
| `1.0` Mastery of concepts, theories & principles | `1.1` Concepts, theories & principles | `1.1(e)` Energy and Energy Sources | 180 (shared) | TIE syllabus | Outline only | — |
| `1.0` Mastery of concepts, theories & principles | `1.1` Concepts, theories & principles | `1.1(f)` Medical Physics | 180 (shared) | TIE syllabus | Outline only | — |
| `1.0` Mastery of concepts, theories & principles | `1.2` Use measuring instruments | `1.2(a)–(b)` Form VI Instruments, Precision & Accuracy | 35 | TIE syllabus | Outline only | `circuits-lab` |
| `1.0` Mastery of concepts, theories & principles | `1.3` Efficacy of techniques/instruments | `1.3` Efficacy of Measurement Techniques & Instruments | 40 | TIE syllabus | Outline only | `circuits-lab` |
| `2.0` Conduct experiments | `2.1` Carry out experiments | `2.1` Form VI Experiments & ICT Reports | 85 | TIE syllabus | Outline only | `circuits-lab` |
| `3.0` Conduct a project | `3.1` Conduct a project | `3.1` Physics Project Completion & Prototype Appraisal | 50 | TIE syllabus | Outline only | — |

---

### C. Computer Science (`src/curriculum/computerScience.ts`)

#### Form V (Table 3, pp. 8–45 · 350 periods/year + Extensions)
| Main Competence | Specific Competence | Topic | Periods | Status | Authored Content | Studio Tools |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `1.0` Principles of Computer Science | `1.1` Computer architecture & organisation | `1.1(a)` Classification & ISA Overview | 91 (shared) | TIE syllabus | Outline only | — |
| `1.0` Principles of Computer Science | `1.1` Computer architecture & organisation | `1.1(b)` Boolean Algebra & Logic Gates | 91 (shared) | TIE syllabus | Outline only | `logic-gates`, `set-logic` |
| `1.0` Principles of Computer Science | `1.1` Computer architecture & organisation | `1.1(c)–(g)` Memory Hierarchy, ISA/RTL, I/O & Pipelining | 91 (shared) | TIE syllabus | Outline only | — |
| `1.0` Principles of Computer Science | `1.2` Computer networks | `1.2(a)–(f)` Network Models, Switching, IP & TCP/IP Layers | 91 (shared) | TIE syllabus | Outline only | `graph-theory` |
| `1.0` Principles of Computer Science | `1.2` Computer networks | `1.2(g)` Network Security, Firewalls & Audits | 91 (shared) | TIE syllabus | Outline only | — |
| `1.0` Principles of Computer Science | `1.2` Computer networks | `EXT-CS-01` Cybersecurity & Applied Cryptography | Enrichment | **Extension** | Authored (`tz-cs-cybersecurity`) | `code-lab` |
| `1.0` Principles of Computer Science | `1.4` Object Oriented Programming | `1.4(a)–(b)` OOP Concepts, Tokens & Control Flow | 52 (shared) | TIE syllabus | Partial (`tz-cs-python`) | `code-lab` |
| `1.0` Principles of Computer Science | `1.4` Object Oriented Programming | `1.4(c)–(d)` OOP Constructs (Classes, Files, STL) & Debugging | 52 (shared) | TIE syllabus | Partial (`tz-cs-cpp`) | `code-lab` |
| `1.0` Principles of Computer Science | `1.4` Object Oriented Programming | `EXT-PY-12` Programming with Python (12-Lesson Bridging Track) | Enrichment | **Extension** | **Authored** (`PYTHON_COURSE`) | `code-lab` |
| `1.0` Principles of Computer Science | `1.6` Operating Systems | `1.6(a)–(c)` OS Evolution, Scheduling, Deadlocks, Memory & Files | 39 | TIE syllabus | Outline only | — |
| `2.0` Data management | `2.1` Advanced principles of databases & DBMS | `2.1(a)–(f)` ER Modelling, Normalization, SQL, Distributed & NoSQL | 77 | TIE syllabus | Partial (`tz-cs-databases`) | `sql-lab` |

#### Form VI (Table 4, pp. 46–60 · 350 periods/year)
| Main Competence | Specific Competence | Topic | Periods | Status | Authored Content | Studio Tools |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `1.0` Principles of Computer Science | `1.3` Web application development | `1.3(a)–(f)` Front-End Web Apps, DOM, Web APIs, CSS & Frameworks | 111 (shared) | TIE syllabus | Outline only | — |
| `1.0` Principles of Computer Science | `1.3` Web application development | `1.3(g)` Server-Side Back-End, Routing, ORM & REST APIs | 111 (shared) | TIE syllabus | Outline only | — |
| `1.0` Principles of Computer Science | `1.5` Algorithms & Data structures | `1.5(a)–(b), (e)–(f)` Linear Structures, Trees (BST/AVL), Graphs, Hash Tables | 111 (shared) | TIE syllabus | Partial (`tz-cs-ai`) | `graph-theory`, `code-lab` |
| `1.0` Principles of Computer Science | `1.5` Algorithms & Data structures | `1.5(c)–(d), (g)` Searching, Sorting & Algorithm Analysis | 111 (shared) | TIE syllabus | **Authored** (`tz-cs-databases`, `py-sorting`, `py-binary-search`) | `sorting-viz`, `code-lab` |
| `2.0` Data management | `2.3` Automated & Emerging technologies | `2.3(a)–(c)` Automated Systems (Sensors, Microprocessors, Actuators) | 96 (shared) | TIE syllabus | Outline only | — |
| `2.0` Data management | `2.3` Automated & Emerging technologies | `2.3(d)–(f)` Emerging Technologies, AI, ML & Neural Networks | 96 (shared) | TIE syllabus | Partial (`tz-cs-ai`) | `graph-theory`, `code-lab` |
| `2.0` Data management | `2.2` Computer data analysis | `2.2(a)–(b)` Advanced Data Analysis & Visualisation | 32 | TIE syllabus | Outline only | `code-lab` |

---

## 5. Honest Audit of Missing Lessons, Exercises & Tools

- **Authored completely (`authored`):** `EXT-PY-12` (12 interactive Python lessons + worked examples + challenges), `EXT-CS-01` (applied modular cryptography lesson + example), and `1.5(c)–(d), (g)` (Searching, Sorting & Big-O lessons + worked examples).
- **Partially authored (`partial`):** Existing pre-Stage 4 `SYLLABUS_COURSES` notes provide introductory coverage for Differentiation/Integration, 3×3 Determinants/Vectors, Conics, Probability, Projectile Mechanics/Gravitation, Waves & Interference, Circuits, Python Flow, C++ Recursion, Database Normalization, Graph Search, and AI Perceptron—**not** full multi-lesson coverage for every TIE subtopic.
- **Outline only (`planned`):** All remaining Form V & Form VI official TIE topics currently store verified official competence codes, period allocations, learning objectives, subtopics, and source citations, with zero fabricated prose.
- **Built TIE Form V–VI Studio Tools (14 total):**
  - Mathematics: CAS & Matrices (3×3), Calculus & Conics 2D, Solids of Revolution & 3D Vectors (`surface-3d`), Sets, Venn & Truth Tables (`set-logic`).
  - Physics: Vernier, Micrometer & Errors (`vernier-lab`), Mechanics & Projectiles 2D, DC Circuits & Metre Bridge (`circuits-lab`), Wave & Double-Slit Bench, Simple Pendulum & Orbits 3D (`physics-3d`).
  - Computer Science: Logic Gates & Adders (`logic-gates`), SQL & 3NF Database Lab (`sql-lab`), Graph Search & Shortest Path, Sorting & Searching Lab (`sorting-viz` incl. Binary & Linear Search), Python & C++ Code Lab.
- **Dedicated Studio Tools Still Missing (future stages):**
  - Transportation Simplex Tableau Solver (Math `1.1(b)`)
  - CPU Pipeline / OS Scheduling Visualizer (CS `1.1(g)`, `1.6(c)`)
  - Thermal Physics & Calorimetry Simulator (Physics `1.1(c)`)
