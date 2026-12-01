import type { SubjectDomain, ToolLaunchPreset, StudioToolMeta } from '../types';

export interface CourseSection {
  title: string;
  summary: string;
  equations: string[];
  codeExample?: { language: 'python' | 'cpp'; snippet: string };
  workedExample: {
    problem: string;
    solution: string;
  };
  diagramType:
    | 'calculus'
    | 'vectors'
    | 'conics'
    | 'probability'
    | 'projectile'
    | 'waves'
    | 'orbit'
    | 'circuits'
    | 'python'
    | 'cpp'
    | 'cybersecurity'
    | 'ai-search'
    | 'database';
}

export interface SyllabusCourse {
  id: string;
  title: string;
  domain: SubjectDomain;
  syllabusLevel: string;
  topicsCount: number;
  summary: string;
  keyTakeaways: string[];
  sections: CourseSection[];
  studioPreset: ToolLaunchPreset;
  embeddedLabel: string;
}

export const STUDIO_TOOLS: StudioToolMeta[] = [
  {
    id: 'cas-math',
    name: 'CAS & Matrices (3×3)',
    domain: 'Mathematics',
    shortDesc: 'Derivatives, 3×3 determinants, complex arithmetic, and LaTeX output',
    library: 'Math.js + KaTeX',
  },
  {
    id: 'plot-2d',
    name: 'Calculus & Conics 2D',
    domain: 'Mathematics',
    shortDesc: 'Tangents, stationary points, conics, and Simpson definite integrals',
    library: 'D3.js + Math.js',
  },
  {
    id: 'surface-3d',
    name: '3D Solids & Vectors',
    domain: 'Mathematics',
    shortDesc: 'Volumes of revolution (π∫y²dx) and 3D vector dot & cross products',
    library: 'Three.js',
  },
  {
    id: 'set-logic',
    name: 'Sets, Venn & Truth Tables',
    domain: 'Mathematics',
    shortDesc: '2/3-set Venn algebra, cardinality solver, truth tables & switches',
    library: 'SVG + Logic Engine',
  },
  {
    id: 'vernier-lab',
    name: 'Vernier, Micrometer & Errors',
    domain: 'Physics',
    shortDesc: 'Vernier calipers, screw gauge zero errors, and uncertainty propagation',
    library: 'Interactive SVG',
  },
  {
    id: 'physics-2d',
    name: 'Mechanics & Projectiles 2D',
    domain: 'Physics',
    shortDesc: 'Projectiles (R, Hmax), collisions, inclined ramps, and circular tension',
    library: 'Matter.js',
  },
  {
    id: 'circuits-lab',
    name: 'DC Circuits & Metre Bridge',
    domain: 'Physics',
    shortDesc: 'EMF & internal resistance, 100 cm Metre Bridge null point, RC curves',
    library: 'SVG Circuit Lab',
  },
  {
    id: 'wave-optics',
    name: 'Wave & Double-Slit Bench',
    domain: 'Physics',
    shortDesc: 'Young’s double-slit fringes (Δy = λD/d) and standing wave harmonics',
    library: 'HTML5 Canvas',
  },
  {
    id: 'physics-3d',
    name: 'Simple Pendulum & Orbits 3D',
    domain: 'Physics',
    shortDesc: 'Simple pendulum SHM (T = 2π√(L/g)) practical table & satellite orbits',
    library: 'Three.js',
  },
  {
    id: 'logic-gates',
    name: 'Logic Gates & Adders',
    domain: 'Computer Science',
    shortDesc: 'Boolean gates, Half-Adder, Full-Adder, and live truth tables',
    library: 'Digital Logic SVG',
  },
  {
    id: 'sql-lab',
    name: 'SQL & 3NF Database Lab',
    domain: 'Computer Science',
    shortDesc: 'Interactive SQL queries on a 3NF school schema & normalization guide',
    library: 'SQL Engine',
  },
  {
    id: 'graph-theory',
    name: 'Graph Search & Shortest Path',
    domain: 'Computer Science',
    shortDesc: 'Node networks with Dijkstra, BFS, DFS, and Prim MST step trace',
    library: 'Cytoscape.js',
  },
  {
    id: 'sorting-viz',
    name: 'Sorting & Searching Lab',
    domain: 'Computer Science',
    shortDesc: 'QuickSort, MergeSort, Insertion, Bubble, Binary & Linear Search',
    library: 'D3.js',
  },
  {
    id: 'code-lab',
    name: 'Python & C++ Code Lab',
    domain: 'Computer Science',
    shortDesc: 'CodeMirror IDE with live Python 3 / C++ runner and variable trace',
    library: 'CodeMirror 6',
  },
];

export const SYLLABUS_COURSES: SyllabusCourse[] = [
  {
    id: 'tz-cs-python',
    title: 'Python Programming & Control Flow',
    domain: 'Computer Science',
    syllabusLevel: 'TIE Form III–V · Computer Science',
    topicsCount: 4,
    summary:
      'Variables, data structures, conditional branching, iteration, and modular functions for problem solving.',
    keyTakeaways: [
      'Indentation defines block scope in Python.',
      'Functions encapsulate reusable logic with parameters and return values.',
      'For-loops iterate deterministically over ranges and lists.',
    ],
    embeddedLabel: 'Python Lab',
    studioPreset: {
      toolId: 'code-lab',
      codeLanguage: 'python',
      codeSnippet: `# Tanzanian Syllabus: Fibonacci & Prime Check
def fibonacci(n):
    seq = [0, 1]
    for i in range(2, n):
        seq.append(seq[i - 1] + seq[i - 2])
    return seq

result = fibonacci(8)
print("Fibonacci(8):", result)

total = 0
for x in result:
    total += x
print("Sum of terms:", total)`,
    },
    sections: [
      {
        title: '1. Variables, Iteration & Modular Functions',
        summary:
          'In the Tanzanian Computer Science syllabus, algorithmic thinking starts by decomposing a task into input, processing, and output. Functions isolate sub-problems so loops and conditionals stay clean and testable.',
        equations: ['T(n) = \\sum_{i=1}^{n} c_i = O(n)'],
        diagramType: 'python',
        codeExample: {
          language: 'python',
          snippet: `def mean_score(marks):
    total = 0
    for m in marks:
        total += m
    return total / len(marks)

scores = [78, 84, 91, 69, 88]
print("Class Mean:", mean_score(scores))`,
        },
        workedExample: {
          problem:
            'Write a Python function to compute the sum of squares of the first 5 natural numbers and trace its output.',
          solution:
            'Iterating i from 1 to 5 computes $1^2 + 2^2 + 3^2 + 4^2 + 5^2 = 1 + 4 + 9 + 16 + 25 = 55$.',
        },
      },
      {
        title: '2. Conditional Logic & List Accumulators',
        summary:
          'Branching statements (`if / elif / else`) evaluate boolean predicates to route execution paths, essential for grading systems, sensor thresholds, and search filters.',
        equations: ['P \\land Q \\implies \\text{Branch A}'],
        diagramType: 'python',
        workedExample: {
          problem:
            'Classify a NECTA Physics score into Division grades using modular thresholds.',
          solution:
            'Check descending thresholds (`>= 80`, `>= 70`, `>= 60`, `>= 50`) so the first matching condition assigns the grade cleanly.',
        },
      },
    ],
  },
  {
    id: 'tz-cs-cpp',
    title: 'C++ Data Structures & Recursion',
    domain: 'Computer Science',
    syllabusLevel: 'NECTA Form V–VI · ACSEE CS',
    topicsCount: 4,
    summary:
      'Typed variables, arrays/vectors, iterative loops, recursive stack frames, and structured C++ functions.',
    keyTakeaways: [
      'C++ enforces static compile-time types (int, double, bool).',
      'Recursion solves self-similar problems using a base case and stack frame.',
      'Arrays store contiguous fixed-type elements for O(1) index access.',
    ],
    embeddedLabel: 'C++ Lab',
    studioPreset: {
      toolId: 'code-lab',
      codeLanguage: 'cpp',
      codeSnippet: `#include <iostream>
using namespace std;

int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

int main() {
    for (int k = 1; k <= 6; k++) {
        cout << k << "! =" << factorial(k) << endl;
    }
    return 0;
}`,
    },
    sections: [
      {
        title: '1. Static Types, Loops & Stack Recursion',
        summary:
          'A-Level Computer Science introduces C++ for low-level performance and strict type discipline. Every recursive function requires a terminating base case so the call stack unwinds without overflow.',
        equations: ['n! = n \\cdot (n - 1)!, \\quad 0! = 1'],
        diagramType: 'cpp',
        workedExample: {
          problem:
            'Trace `factorial(5)` across recursive stack frames.',
          solution:
            'Frames push down: `5 * factorial(4)` down to `factorial(1) = 1`, then multiply back up: $1 \\to 2 \\to 6 \\to 24 \\to 120$.',
        },
      },
    ],
  },
  {
    id: 'tz-cs-cybersecurity',
    title: 'Cybersecurity & Applied Cryptography',
    domain: 'Computer Science',
    syllabusLevel: 'Form V–VI · Systems & Security',
    topicsCount: 4,
    summary:
      'CIA triad principles, modular arithmetic ciphers, symmetric vs asymmetric encryption, and network threat defense.',
    keyTakeaways: [
      'Confidentiality, Integrity, and Availability form the CIA security triad.',
      'Modular shift and RSA ciphers rely on number theory congruences.',
      'Cryptographic hashes are one-way integrity digests.',
    ],
    embeddedLabel: 'Cipher Lab',
    studioPreset: {
      toolId: 'code-lab',
      codeLanguage: 'python',
      codeSnippet: `# Modular Exponentiation for Diffie-Hellman / RSA Key Demo
def mod_pow(base, exp, mod):
    result = 1
    for i in range(exp):
        result = (result * base) % mod
    return result

# Public p=23, g=5; Alice secret a=6, Bob secret b=15
A = mod_pow(5, 6, 23)
B = mod_pow(5, 15, 23)
shared_alice = mod_pow(B, 6, 23)
shared_bob = mod_pow(A, 15, 23)
print("Public A, B:", A, B)
print("Shared Secret:", shared_alice, shared_bob)`,
    },
    sections: [
      {
        title: '1. Modular Arithmetic & Public-Key Exchange',
        summary:
          'Modern encryption secures banking, mobile money, and web traffic by exploiting one-way mathematical operations over prime moduli: computing $g^a \\bmod p$ is fast, while recovering $a$ (the discrete logarithm) is computationally hard.',
        equations: [
          'E(m) \\equiv m^e \\pmod{n}, \\quad D(c) \\equiv c^d \\pmod{n}',
          'A = g^a \\bmod p, \\quad S = B^a \\bmod p = g^{ab} \\bmod p',
        ],
        diagramType: 'cybersecurity',
        workedExample: {
          problem:
            'Given $p = 23, g = 5$, Alice picks $a = 6$ and Bob picks $b = 15$. Verify both derive the same shared key.',
          solution:
            '$A = 5^6 \\bmod 23 = 8$, $B = 5^{15} \\bmod 23 = 19$. Alice computes $19^6 \\bmod 23 = 2$ and Bob computes $8^{15} \\bmod 23 = 2$.',
        },
      },
    ],
  },
  {
    id: 'tz-cs-ai',
    title: 'Artificial Intelligence & Graph Search',
    domain: 'Computer Science',
    syllabusLevel: 'Form VI · Emerging Technologies & AI',
    topicsCount: 4,
    summary:
      'State-space representation, uninformed search (BFS/DFS), Dijkstra shortest-path heuristics, and perceptron decision boundaries.',
    keyTakeaways: [
      'Problems are modeled as graphs of states and weighted transitions.',
      'BFS guarantees minimum hops; Dijkstra guarantees minimum total path weight.',
      'Perceptrons compute weighted linear combinations followed by activation.',
    ],
    embeddedLabel: 'Graph Search',
    studioPreset: {
      toolId: 'graph-theory',
      graphAlgorithm: 'dijkstra',
    },
    sections: [
      {
        title: '1. State-Space Search & Shortest Path Planning',
        summary:
          'Intelligent agents navigate networks by expanding frontier nodes systematically. Breadth-First Search uses a FIFO queue for uniform step costs, whereas Dijkstra uses priority relaxation for weighted routes.',
        equations: [
          'd[v] = \\min(d[v],\\; d[u] + w(u, v))',
          'y = \\sigma\\left(\\sum_{i=1}^{n} w_i x_i + b\\right)',
        ],
        diagramType: 'ai-search',
        workedExample: {
          problem:
            'Find the optimal route from Dar es Salaam to Dodoma across a weighted regional transit graph.',
          solution:
            'Run Dijkstra on the right-hand Graph Studio: nodes relax in increasing cumulative distance order, guaranteeing the minimum-cost route.',
        },
      },
    ],
  },
  {
    id: 'tz-cs-databases',
    title: 'Database Systems & Algorithm Complexity',
    domain: 'Computer Science',
    syllabusLevel: 'NECTA Form V–VI · Data & Algorithms',
    topicsCount: 3,
    summary:
      'Sorting efficiency (O(n log n) vs O(n²)), indexing keys, and relational normalization (1NF, 2NF, 3NF).',
    keyTakeaways: [
      'Divide-and-conquer sorts (MergeSort, QuickSort) scale at O(n log n).',
      'Database normalization eliminates insertion, update, and deletion anomalies.',
    ],
    embeddedLabel: 'Sorting',
    studioPreset: {
      toolId: 'sorting-viz',
    },
    sections: [
      {
        title: '1. Asymptotic Complexity & Indexed Ordering',
        summary:
          'Query speed in relational engines depends on sorted B-tree indexes. Compare quadratic comparison sorts ($O(n^2)$) against divide-and-conquer algorithms ($O(n \\log n)$) in the interactive visualizer.',
        equations: ['T(n) = 2T(n/2) + O(n) \\implies O(n \\log n)'],
        diagramType: 'database',
        workedExample: {
          problem:
            'Why does MergeSort outperform BubbleSort on 10,000 student exam records?',
          solution:
            'BubbleSort requires roughly $n^2/2 \\approx 5\\times 10^7$ comparisons, whereas MergeSort needs only $n \\log_2 n \\approx 1.3\\times 10^5$ operations.',
        },
      },
    ],
  },
  {
    id: 'tz-phy-mechanics',
    title: 'Mechanics, Projectiles & Newton’s Laws',
    domain: 'Physics',
    syllabusLevel: 'NECTA Form V · Mechanics',
    topicsCount: 5,
    summary:
      'Kinematics in two dimensions, parabolic trajectories, elastic collisions, momentum conservation, and rigid-body dynamics.',
    keyTakeaways: [
      'Horizontal and vertical projectile components are independent.',
      'Total linear momentum is conserved in isolated collisions.',
      'Restitution coefficient e measures kinetic energy retention.',
    ],
    embeddedLabel: '2D Physics',
    studioPreset: {
      toolId: 'physics-2d',
      physicsPreset: 'projectile',
    },
    sections: [
      {
        title: '1. Two-Dimensional Projectile Motion & Collisions',
        summary:
          'Under uniform gravity $g = 9.81\\,\\text{m/s}^2$, horizontal velocity remains constant while vertical motion undergoes constant downward acceleration.',
        equations: [
          'x(t) = v_0 \\cos\\theta \\cdot t, \\quad y(t) = v_0 \\sin\\theta \\cdot t - \\frac{1}{2}gt^2',
          'R = \\frac{v_0^2 \\sin(2\\theta)}{g}, \\quad m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2',
        ],
        diagramType: 'projectile',
        workedExample: {
          problem:
            'A ball is launched at $v_0 = 20\\,\\text{m/s}$ at $\\theta = 45^\\circ$ ($g = 9.81\\,\\text{m/s}^2$). Calculate horizontal range $R$.',
          solution:
            '$R = \\frac{20^2 \\sin(90^\\circ)}{9.81} = \\frac{400}{9.81} \\approx 40.77\\,\\text{m}$. Test trajectories live in the Matter.js sandbox.',
        },
      },
    ],
  },
  {
    id: 'tz-phy-waves',
    title: 'Waves, Optics & Interference',
    domain: 'Physics',
    syllabusLevel: 'NECTA Form V–VI · Vibrations & Waves',
    topicsCount: 4,
    summary:
      'Progressive wave equations, standing waves on strings, coherent superposition, and Young’s double-slit fringe spacing.',
    keyTakeaways: [
      'Constructive interference occurs when path difference equals mλ.',
      'Fringe spacing increases with wavelength and screen distance.',
    ],
    embeddedLabel: 'Wave Optics',
    studioPreset: {
      toolId: 'wave-optics',
      wavePreset: 'double-slit',
    },
    sections: [
      {
        title: '1. Superposition & Double-Slit Interference',
        summary:
          'When two coherent waves overlap, their displacements add algebraically. Constructive nodal lines form bright maxima where crests reinforce; destructive lines cancel where crest meets trough.',
        equations: [
          'y(x, t) = A \\sin(kx - \\omega t)',
          '\\Delta y = \\frac{\\lambda D}{d}, \\quad d\\sin\\theta = m\\lambda',
        ],
        diagramType: 'waves',
        workedExample: {
          problem:
            'Light of wavelength $\\lambda = 600\\,\\text{nm}$ illuminates slits separated by $d = 0.3\\,\\text{mm}$ at $D = 1.5\\,\\text{m}$. Find fringe separation $\\Delta y$.',
          solution:
            '$\\Delta y = \\frac{600\\times 10^{-9} \\times 1.5}{0.3\\times 10^{-3}} = 3.0\\times 10^{-3}\\,\\text{m} = 3.0\\,\\text{mm}$.',
        },
      },
    ],
  },
  {
    id: 'tz-phy-gravitation',
    title: 'Gravitation & 3D Orbital Dynamics',
    domain: 'Physics',
    syllabusLevel: 'NECTA Form V · Gravitation & SHM',
    topicsCount: 4,
    summary:
      'Newton’s universal gravitation, Kepler’s third law, escape velocity, and coupled pendulum harmonic motion.',
    keyTakeaways: [
      'Orbital period squared is proportional to semi-major axis cubed.',
      'Coupled oscillators transfer energy cyclically between modes.',
    ],
    embeddedLabel: '3D Physics',
    studioPreset: {
      toolId: 'physics-3d',
    },
    sections: [
      {
        title: '1. Keplerian Orbits & Coupled Harmonic Oscillations',
        summary:
          'Gravitational attraction provides the centripetal force sustaining planetary orbits. In terrestrial labs, double pendulums demonstrate how small initial angle variations yield rich nonlinear dynamics.',
        equations: [
          'F = \\frac{GMm}{r^2}, \\quad T^2 = \\frac{4\\pi^2}{GM} r^3',
          'v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}',
        ],
        diagramType: 'orbit',
        workedExample: {
          problem:
            'Show why orbital speed decreases as altitude increases.',
          solution:
            'Equating $\\frac{mv^2}{r} = \\frac{GMm}{r^2}$ gives $v = \\sqrt{\\frac{GM}{r}}$, so larger radius $r$ lowers orbital speed $v$.',
        },
      },
    ],
  },
  {
    id: 'tz-phy-circuits',
    title: 'Electromagnetism & Circuit Analysis',
    domain: 'Physics',
    syllabusLevel: 'NECTA Form IV–VI · Electricity',
    topicsCount: 4,
    summary:
      'Ohm’s law, Kirchhoff’s junction and loop rules, RC exponential charging, and electromagnetic induction.',
    keyTakeaways: [
      'Kirchhoff’s junction rule expresses conservation of electric charge.',
      'Capacitor voltage rises exponentially with time constant τ = RC.',
    ],
    embeddedLabel: 'Circuits Lab',
    studioPreset: {
      toolId: 'circuits-lab',
      circuitsMode: 'rc',
    },
    sections: [
      {
        title: '1. Kirchhoff’s Laws & RC Transients',
        summary:
          'Solving multi-loop circuits requires setting up linear systems from loop voltage equations and solving via matrices. RC circuits govern timing and filtering in electronics.',
        equations: [
          '\\sum I_{\\text{in}} = \\sum I_{\\text{out}}, \\quad \\sum V_{\\text{loop}} = 0',
          'V_C(t) = V_0\\left(1 - e^{-t/(RC)}\\right)',
        ],
        diagramType: 'circuits',
        workedExample: {
          problem:
            'A $1000\\,\\Omega$ resistor charges a $1\\,\\text{mF}$ capacitor from a $12\\,\\text{V}$ supply. Find $V_C$ at $t = 2\\,\\text{s}$.',
          solution:
            '$\\tau = RC = 1\\,\\text{s}$, so $V_C(2) = 12(1 - e^{-2}) \\approx 10.376\\,\\text{V}$.',
        },
      },
    ],
  },
  {
    id: 'tz-math-calculus',
    title: 'Calculus: Differentiation & Integrals',
    domain: 'Mathematics',
    syllabusLevel: 'NECTA Form V–VI · Pure Mathematics',
    topicsCount: 5,
    summary:
      'First-principle limits, tangent slopes, stationary points, and Riemann/Simpson definite integration for area under curves.',
    keyTakeaways: [
      'f\'(x) measures instantaneous rate of change and tangent slope.',
      'Definite integrals accumulate signed area bounded by f(x) on [a, b].',
    ],
    embeddedLabel: '2D Calculus',
    studioPreset: {
      toolId: 'plot-2d',
      expression: 'x^3 - 3*x + 1',
    },
    sections: [
      {
        title: '1. Tangents, Maxima & Definite Integrals',
        summary:
          'Differentiation locates critical turning points where $f\'(x) = 0$. Integration reverses differentiation to compute exact areas, volumes of revolution, and displacement from velocity.',
        equations: [
          'f\'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}',
          '\\int_a^b f(x)\\,dx = F(b) - F(a)',
        ],
        diagramType: 'calculus',
        workedExample: {
          problem:
            'Find the stationary points of $f(x) = x^3 - 3x + 1$ and evaluate $\\int_0^2 (x^3 - 3x + 1)\\,dx$.',
          solution:
            '$f\'(x) = 3x^2 - 3 = 0 \\implies x = \\pm 1$. Integral: $[\\frac{x^4}{4} - \\frac{3x^2}{2} + x]_0^2 = 4 - 6 + 2 = 0$.',
        },
      },
    ],
  },
  {
    id: 'tz-math-matrices',
    title: 'Vectors, Matrices & 3D Geometry',
    domain: 'Mathematics',
    syllabusLevel: 'NECTA Form V–VI · Advanced Math',
    topicsCount: 4,
    summary:
      'Matrix determinants, inverses, Cramer’s rule, 3D dot/cross products, and multivariate surface geometry.',
    keyTakeaways: [
      'A square matrix is invertible if and only if det(A) ≠ 0.',
      'Cross product a × b yields a vector perpendicular to both a and b.',
    ],
    embeddedLabel: '3D Vectors',
    studioPreset: {
      toolId: 'surface-3d',
      vector3dMode: 'vectors',
    },
    sections: [
      {
        title: '1. Determinants & 3D Scalar Surfaces',
        summary:
          'Linear transformations scale space by their determinant. Extending functions to $z = f(x, y)$ reveals saddle points, paraboloids, and level contours studied in Form VI Pure Mathematics.',
        equations: [
          '\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
          'z = f(x, y) = x^2 - y^2',
        ],
        diagramType: 'vectors',
        workedExample: {
          problem:
            'Describe the critical point at $(0, 0)$ of the hyperbolic paraboloid $z = x^2 - y^2$.',
          solution:
            'Along $y = 0$, $z = x^2$ curves upward; along $x = 0$, $z = -y^2$ curves downward—forming a classic saddle point.',
        },
      },
    ],
  },
  {
    id: 'tz-math-conics',
    title: 'Coordinate Geometry & Conics',
    domain: 'Mathematics',
    syllabusLevel: 'NECTA Form V · Coordinate Geometry',
    topicsCount: 4,
    summary:
      'Circles, parabolas, ellipses, hyperbolas, eccentricity, and tangent/normal equations.',
    keyTakeaways: [
      'Eccentricity e classifies conics: e=0 circle, 0<e<1 ellipse, e=1 parabola, e>1 hyperbola.',
      'Implicit differentiation yields tangent slopes directly at (x₁, y₁).',
    ],
    embeddedLabel: 'Conic Plotter',
    studioPreset: {
      toolId: 'plot-2d',
      expression: '0.25*x^2 - 2',
    },
    sections: [
      {
        title: '1. Standard Conic Equations & Tangents',
        summary:
          'Conic sections arise from slicing a double cone with a plane. Studying their focal properties explains satellite dishes (parabolas) and planetary orbits (ellipses).',
        equations: [
          '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1, \\quad y^2 = 4ax',
          '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1',
        ],
        diagramType: 'conics',
        workedExample: {
          problem:
            'Find the slope of the parabola $y = 0.25x^2 - 2$ at $x = 4$.',
          solution:
            '$\\frac{dy}{dx} = 0.5x$, so at $x = 4$ the tangent slope is $2$.',
        },
      },
    ],
  },
  {
    id: 'tz-math-probability',
    title: 'Probability & Discrete Combinatorics',
    domain: 'Mathematics',
    syllabusLevel: 'NECTA Form IV–VI · Statistics',
    topicsCount: 4,
    summary:
      'Permutations, combinations, Bayes’ theorem, binomial trials, and normal distribution bell curves.',
    keyTakeaways: [
      'Order matters in permutations (nPr), not in combinations (nCr).',
      'Binomial variance equals np(1 - p).',
    ],
    embeddedLabel: 'Probability',
    studioPreset: {
      toolId: 'plot-2d',
      expression: 'exp(-0.5 * x^2) / sqrt(2 * pi)',
    },
    sections: [
      {
        title: '1. Combinatorics & Normal Density Curves',
        summary:
          'Discrete counting principles combine with continuous probability density functions to model experimental uncertainty, quality control, and statistical inference.',
        equations: [
          'P(X = k) = \\binom{n}{k} p^k (1 - p)^{n-k}',
          'f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}',
        ],
        diagramType: 'probability',
        workedExample: {
          problem:
            'What is the peak height of the standard normal PDF ($\mu = 0, \sigma = 1$)?',
          solution:
            'At $x = 0$, $f(0) = \\frac{1}{\\sqrt{2\\pi}} \\approx 0.3989$. Plot it in the right-hand panel to inspect the area $\\int_{-1}^{1} f(x)\\,dx \\approx 0.6827$.',
        },
      },
    ],
  },
];
