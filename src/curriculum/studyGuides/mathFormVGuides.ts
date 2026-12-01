import type { TopicStudyGuide } from './types';

export const MATH_FORM_V_GUIDES: Record<string, TopicStudyGuide> = {
  'math-v-functions': {
    topicId: 'math-v-functions',
    overview:
      'A function is a predictable mathematical machine: put one valid input $x$ in, get exactly one output $f(x)$ out. Almost every formula in physics, economics, engineering, and computer programming is built from five core families: polynomials, rational functions, composites, exponentials, and logarithms.\n\nIn this broad guide you will learn how to find exact domains and ranges, locate vertical, horizontal, and oblique asymptotes, chain functions cleanly in both directions, find inverses, and solve exponential and logarithmic growth or decay equations.',
    sections: [
      {
        heading: '1. Domain, Range & Function Behavior',
        explanation:
          'The **domain** is the set of all real inputs $x$ allowed into the machine without breaking the rules of arithmetic. The **range** is the set of all resulting outputs $y = f(x)$.\n\n### Three Rules That Restrict Domains\n1. **Never divide by zero:** For $\\frac{P(x)}{Q(x)}$, exclude every $x$ where $Q(x) = 0$.\n2. **No square roots of negative numbers (in $\\mathbb{R}$):** For $\\sqrt{g(x)}$, require $g(x) \\ge 0$.\n3. **Logarithms demand strictly positive inputs:** For $\\ln(g(x))$ or $\\log_a(g(x))$, require $g(x) > 0$.\n\nA relation is only a **function** if it passes the **Vertical Line Test** (each $x$ maps to at most one $y$). It is **one-to-one (injective)**—and therefore has an inverse—if it also passes the **Horizontal Line Test**.',
        keyIdea: 'Domain = safe inputs; Range = possible outputs. Check denominators, even roots, and logarithms first!',
      },
      {
        heading: '2. Polynomials & Long-Run Shape',
        explanation:
          'A polynomial $P(x) = a_n x^n + \\dots + a_1 x + a_0$ ($a_n \\neq 0$) is smooth everywhere with domain $\\mathbb{R}$. Its **degree $n$** and **leading coefficient $a_n$** control what happens as $x \\to \\pm\\infty$:\n- **Even degree ($x^2, x^4$):** Both ends go the same direction ($\\uparrow\\uparrow$ if $a_n > 0$, $\\downarrow\\downarrow$ if $a_n < 0$).\n- **Odd degree ($x^3, x^5$):** Ends go opposite directions ($\downarrow$ left, $\\uparrow$ right if $a_n > 0$).\n\nBy the **Factor Theorem**, $(x - c)$ is a factor of $P(x)$ if and only if $P(c) = 0$. Near a root of multiplicity $1$, the graph crosses straight through; near multiplicity $2$, it touches and bounces back.',
      },
      {
        heading: '3. Rational Functions & Asymptotes',
        explanation:
          'A rational function $f(x) = \\frac{P(x)}{Q(x)}$ (in lowest terms) approaches invisible boundary lines called **asymptotes**:\n- **Vertical Asymptote (VA):** Wherever $Q(x) = 0$ (after cancelling common factors! A cancelled factor leaves a **hole** instead).\n- **Horizontal Asymptote (HA) as $x \\to \\pm\\infty$:** Compare degrees of top ($m$) and bottom ($n$):\n  - If $m < n$: **$y = 0$**.\n  - If $m = n$: **$y = \\frac{\\text{leading coeff of } P}{\\text{leading coeff of } Q}$**.\n  - If $m = n + 1$: Divide $P(x)$ by $Q(x)$ to get an **Oblique (Slant) Asymptote** $y = mx + c$.',
        formula: 'f(x) = \\frac{a_m x^m + \\dots}{b_n x^n + \\dots} \\implies \\text{HA at } y = \\frac{a_m}{b_n} \\text{ when } m = n',
        keyIdea: 'Always factor and cancel common terms BEFORE declaring a vertical asymptote!',
      },
      {
        heading: '4. Composite & Inverse Functions',
        explanation:
          'Composition feeds one function’s output into another: **$(f \\circ g)(x) = f(g(x))$** (apply $g$ *first*, then $f$ *second*). Note that $f(g(x))$ is almost never equal to $g(f(x))$!\n\nThe **inverse function $f^{-1}(x)$** reverses $f$: if $f(2) = 9$, then $f^{-1}(9) = 2$. Geometrically, the graph of $y = f^{-1}(x)$ is the reflection of $y = f(x)$ across the diagonal line $y = x$. To find $f^{-1}(x)$ algebraically: write $y = f(x)$, swap $x$ and $y$, and solve for $y$.',
        formula: '(f \\circ f^{-1})(x) = x \\qquad \\text{and} \\qquad \\text{Domain}(f^{-1}) = \\text{Range}(f)',
      },
      {
        heading: '5. Exponential & Logarithmic Functions',
        explanation:
          'Exponential functions $f(x) = a^x$ ($a > 0, a \\neq 1$) grow by constant *multiplication* per step and model population growth, compound interest, and radioactive decay. The special base $e \\approx 2.71828$ makes the slope of $e^x$ equal to $e^x$ itself.\n\nLogarithms are the exact **inverses** of exponentials:\n$$y = \\log_a(x) \\iff a^y = x$$\n### Essential Log Laws\n- $\\log_a(AB) = \\log_a A + \\log_a B$\n- $\\log_a(A/B) = \\log_a A - \\log_a B$\n- $\\log_a(A^k) = k\\log_a A$\n- **Change of base:** $\\log_a(x) = \\frac{\\ln x}{\\ln a}$',
        keyIdea: 'A logarithm simply asks: "What power must I raise the base to in order to get this number?"',
      },
    ],
    commonMistakes: [
      'Confusing $f(g(x))$ with $g(f(x))$ or multiplying $f(x)\\cdot g(x)$ instead of substituting $g(x)$ inside $f$.',
      'Writing $(f^{-1})(x) = \\frac{1}{f(x)}$—the superscript $-1$ on a function name means inverse function, NOT reciprocal!',
      'Expanding $\\ln(a + b)$ into $\\ln a + \\ln b$—logarithms split products, never sums!',
    ],
    workedExamples: [
      {
        id: 'math-fn-ex1',
        title: 'Domain, Vertical Asymptote & Horizontal Asymptote',
        problem: 'For $f(x) = \\frac{2x^2 - 8}{x^2 - x - 6}$, find the domain, any hole, vertical asymptotes, and horizontal asymptote.',
        solution:
          '1. **Factor top and bottom:**\n$$f(x) = \\frac{2(x - 2)(x + 2)}{(x - 3)(x + 2)}$$\n2. **Domain:** Denominator is zero at $x = 3$ and $x = -2$, so Domain $= \\mathbb{R} \\setminus \\{-2, 3\\}$.\n3. **Hole vs Vertical Asymptote:** The factor $(x + 2)$ cancels, leaving a **hole at $x = -2$** (value $\\frac{2(-4)}{-5} = \\frac{8}{5}$). The surviving zero $x - 3 = 0$ gives a **vertical asymptote at $x = 3$**.\n4. **Horizontal Asymptote:** Top and bottom are both degree $2$, so $y = \\frac{2}{1} = \\mathbf{2}$.',
      },
      {
        id: 'math-fn-ex2',
        title: 'Composite & Inverse of a Rational Function',
        problem: 'Given $f(x) = \\frac{3x + 1}{x - 2}$ ($x \\neq 2$), find $f^{-1}(x)$ and state its domain.',
        solution:
          '1. Set $y = \\frac{3x + 1}{x - 2}$, swap $x$ and $y$: $x = \\frac{3y + 1}{y - 2}$.\n2. Clear denominator: $x(y - 2) = 3y + 1 \\implies xy - 2x = 3y + 1$.\n3. Collect $y$ terms: $y(x - 3) = 2x + 1 \\implies \\mathbf{f^{-1}(x) = \\frac{2x + 1}{x - 3}}$.\n4. **Domain of $f^{-1}$:** $\\mathbb{R} \\setminus \\{3\\}$ (which matches the horizontal asymptote $y=3$ excluded from the range of $f$).',
      },
      {
        id: 'math-fn-ex3',
        title: 'Solving an Exponential Growth Equation',
        problem: 'A bacterial culture doubles every 3 hours according to $N(t) = 500\\cdot 2^{t/3}$. When does it reach $20{,}000$ cells?',
        solution:
          '1. Set $500 \\cdot 2^{t/3} = 20{,}000 \\implies 2^{t/3} = 40$.\n2. Take $\\ln$ on both sides: $\\frac{t}{3}\\ln 2 = \\ln 40$.\n3. Solve for $t$: $t = \\frac{3\\ln 40}{\\ln 2} \\approx 3(5.3219) \\approx \\mathbf{15.97\\text{ hours}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-fn-q1',
        difficulty: 'Foundation',
        prompt: 'Find the maximal real domain of $g(x) = \\sqrt{2x - 6} + \\ln(10 - x)$.',
        hint: 'Both $2x - 6 \\ge 0$ and $10 - x > 0$ must hold simultaneously.',
        answer: '$2x - 6 \\ge 0 \\implies x \\ge 3$; $10 - x > 0 \\implies x < 10$. Domain is **$[3,\\; 10)$**.',
      },
      {
        id: 'math-fn-q2',
        difficulty: 'Standard',
        prompt: 'If $f(x) = x^2 + 1$ and $g(x) = 2x - 3$, compute $(f \\circ g)(x)$ and $(g \\circ f)(x)$.',
        hint: 'Substitute $g(x)$ into $f$ first, then reverse the order.',
        answer: '$(f \\circ g)(x) = (2x - 3)^2 + 1 = \\mathbf{4x^2 - 12x + 10}$; $(g \\circ f)(x) = 2(x^2 + 1) - 3 = \\mathbf{2x^2 - 1}$.',
      },
      {
        id: 'math-fn-q3',
        difficulty: 'Standard',
        prompt: 'Find the oblique asymptote of $h(x) = \\frac{x^2 + 4x + 5}{x + 1}$.',
        hint: 'Use polynomial division to rewrite $\\frac{x^2+4x+5}{x+1}$ as $mx + c + \\frac{R}{x+1}$.',
        answer: 'Dividing gives $h(x) = x + 3 + \\frac{2}{x + 1}$. As $x \\to \\pm\\infty$, $\\frac{2}{x+1} \\to 0$, so the oblique asymptote is **$y = x + 3$**.',
      },
      {
        id: 'math-fn-q4',
        difficulty: 'Exam',
        prompt: 'Solve for $x$: $\\log_2(x - 1) + \\log_2(x - 3) = 3$.',
        hint: 'Combine logarithms into a product, convert to exponential form, and reject any root violating the domain.',
        answer: '$\\log_2[(x-1)(x-3)] = 3 \\implies (x-1)(x-3) = 2^3 = 8 \\implies x^2 - 4x - 5 = 0 \\implies (x-5)(x+1) = 0$. Since $x > 3$ is required for $\\log_2(x-3)$, reject $x=-1$; the unique solution is **$x = 5$**.',
      },
    ],
    quickRecap: [
      'Domain checks: denominators $\\neq 0$, inside even roots $\\ge 0$, inside logs $> 0$.',
      'Cancelled factors in rational functions give holes; remaining denominator zeros give vertical asymptotes.',
      'Compare top and bottom degrees to classify horizontal or oblique asymptotes.',
      'Composition $(f \\circ g)(x) = f(g(x))$ applies $g$ first; $f^{-1}$ swaps inputs and outputs.',
      'Exponentials $a^x$ and logarithms $\\log_a(x)$ undo each other cleanly.',
    ],
  },

  'math-v-linear-programming': {
    topicId: 'math-v-linear-programming',
    overview:
      'Factories, relief agencies, and logistics companies move goods from supply warehouses to regional markets at the lowest possible transport cost. Linear Programming (LP) turns verbal supply-demand constraints into algebraic inequalities and finds the guaranteed optimal allocation.\n\nIn the TIE Form V syllabus, you focus on **Transportation Problems** with two sources and two or three destinations—turning multi-variable shipping tables cleanly into a two-variable feasible polygon and testing its corner points.',
    sections: [
      {
        heading: '1. Structure of a Transportation Problem',
        explanation:
          'Every transportation problem has:\n1. **Sources (Supply depots $S_1, S_2$)** with available stock $a_1, a_2$.\n2. **Destinations (Markets $D_1, D_2, \\dots$)** with required demand $b_1, b_2, \\dots$.\n3. **Unit shipping cost $c_{ij}$** per item sent from source $S_i$ to destination $D_j$.\n\nWhen total supply equals total demand ($a_1 + a_2 = b_1 + b_2 + \\dots$), the problem is **balanced**.',
        keyIdea: 'If total supply exceeds total demand, introduce a dummy destination (or inequality $\\le$); if balanced, every demand is met with `=`.',
      },
      {
        heading: '2. Reducing Variables: $2\\times 2$ and $2\\times 3$ Models',
        explanation:
          'Suppose $S_1$ ships $x$ units to $D_1$ and $y$ units to $D_2$. Because $S_1$ has fixed capacity $a_1$, its shipment to $D_3$ (in a $2 \\times 3$ problem) is automatically **$a_1 - x - y$**!\n\nLikewise, because destination demands $b_1, b_2, b_3$ must be satisfied:\n- From $S_2$ to $D_1$: **$b_1 - x$**\n- From $S_2$ to $D_2$: **$b_2 - y$**\n- From $S_2$ to $D_3$: **$b_3 - (a_1 - x - y)$**\n\nEvery single cell in the $2 \\times 3$ shipping matrix is now written using **only two variables ($x, y$)**, allowing us to graph the constraints on a flat 2D coordinate plane!',
        formula: '\\text{Every shipment cell } q_{ij}(x, y) \\ge 0',
      },
      {
        heading: '3. Objective Function & Non-Negativity Constraints',
        explanation:
          'You cannot ship negative sacks of maize or cement! Setting every shipment cell $\\ge 0$ creates the linear inequalities bounding the **feasible region**:\n- $x \\ge 0$, $y \\ge 0$\n- $x \\le b_1$, $y \\le b_2$\n- $x + y \\le a_1$ (and $x + y \\ge a_1 - b_3$ for $2\\times 3$)\n\nNext, multiply each cell quantity by its unit cost $c_{ij}$ and collect like terms to simplify the **Objective Function**:\n$$C(x, y) = p x + q y + K$$',
      },
      {
        heading: '4. The Corner Point Theorem & Optimal Schedule',
        explanation:
          'Why do we only check the corners (vertices) of the shaded polygon? Because the objective $C(x, y) = px + qy + K$ is a flat tilted plane: its highest and lowest points over a straight-sided polygon **must occur at a corner vertex**!\n\n### Four-Step Solving Workflow\n1. Build the $2\\times 2$ or $2\\times 3$ allocation table in terms of $x$ (and $y$).\n2. Write all $\\ge 0$ constraints and graph the feasible polygon.\n3. List exact coordinates of every corner vertex.\n4. Evaluate $C(x, y)$ at every vertex, pick the minimum (for cost) or maximum (for profit), and write the final shipping table in plain units.',
        keyIdea: 'Never leave your answer as just $(x, y)$—always state every route’s shipment quantity and the minimum total cost!',
      },
    ],
    commonMistakes: [
      'Forgetting the implicit non-negativity constraint on the derived cells like $b_1 - x \\ge 0$ or $a_1 - x - y \\ge 0$.',
      'Shading the wrong side of an inequality—always test $(0, 0)$ (if not on the line) to verify which side is true.',
      'Stopping after finding $(x, y)$ instead of checking that every destination demand and source supply adds up properly.',
    ],
    workedExamples: [
      {
        id: 'math-lp-ex1',
        title: '2×2 Warehouse Shipping Minimisation',
        problem:
          'Depot $S_1$ has $40$ tonnes and $S_2$ has $60$ tonnes. Shop $D_1$ needs $50$ tonnes and $D_2$ needs $50$ tonnes. Costs per tonne are $S_1\\to D_1: 10$, $S_1\\to D_2: 14$, $S_2\\to D_1: 12$, $S_2\\to D_2: 8$ (in thousand TZS). Minimise transport cost.',
        solution:
          '1. Let $x$ be tonnes from $S_1 \\to D_1$. Then $S_1\\to D_2$ is $40 - x$, $S_2\\to D_1$ is $50 - x$, and $S_2\\to D_2$ is $x + 10$ (since $60 - (50-x) = 10+x$).\n2. Non-negativity: $x \\ge 0$, $40-x \\ge 0$, $50-x \\ge 0$, $10+x \\ge 0 \\implies \\mathbf{0 \\le x \\le 40}$.\n3. Total cost: $C(x) = 10x + 14(40-x) + 12(50-x) + 8(10+x) = 1240 - 8x$.\n4. Since $-8x$ decreases as $x$ grows, pick the largest allowed $x = 40$: $C_{\\min} = 1240 - 320 = \\mathbf{920}$ (thousand TZS), shipping $S_1\\to D_1: 40$, $S_1\\to D_2: 0$, $S_2\\to D_1: 10$, $S_2\\to D_2: 50$.',
      },
      {
        id: 'math-lp-ex2',
        title: 'Formulating a 2×3 Transportation Table',
        problem:
          'Sources $S_1$ (supply $50$) and $S_2$ (supply $70$) supply markets $D_1, D_2, D_3$ with demands $30, 40, 50$. Express all six shipments using $x = S_1\\to D_1$ and $y = S_1\\to D_2$, and write the constraints.',
        solution:
          '- **From $S_1$:** $D_1 = x$, $D_2 = y$, $D_3 = 50 - x - y$.\n- **From $S_2$:** $D_1 = 30 - x$, $D_2 = 40 - y$, $D_3 = 50 - (50 - x - y) = x + y$.\n- **Constraints:** $x \\ge 0$, $y \\ge 0$, $x \\le 30$, $y \\le 40$, $x + y \\le 50$, and $x + y \\ge 0$ (automatic).',
      },
      {
        id: 'math-lp-ex3',
        title: 'Evaluating Corner Vertices of a 2×3 Problem',
        problem:
          'Using the constraints from Example 2 ($0 \\le x \\le 30$, $0 \\le y \\le 40$, $x + y \\le 50$), suppose total cost simplifies to $C(x, y) = 4200 - 20x - 15y$. Find the minimum cost.',
        solution:
          '1. Find polygon vertices by intersecting boundary lines:\n   - $(0, 0) \\implies C = 4200$\n   - $(30, 0) \\implies C = 4200 - 600 = 3600$\n   - $(0, 40) \\implies C = 4200 - 600 = 3600$\n   - $(30, 20)$ (where $x=30$ meets $x+y=50$) $\\implies C = 4200 - 600 - 300 = \\mathbf{3300}$\n   - $(10, 40)$ (where $y=40$ meets $x+y=50$) $\\implies C = 4200 - 200 - 600 = 3400$\n2. Minimum cost is **$3300$** at $(x, y) = (30, 20)$ (giving $S_1\\to D_3 = 0$, $S_2\\to D_1 = 0$, $S_2\\to D_2 = 20$, $S_2\\to D_3 = 50$).',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-lp-q1',
        difficulty: 'Foundation',
        prompt: 'In a $2\\times 2$ transportation problem, $S_1$ supplies $35$ units, $S_2$ supplies $25$ units, and $D_1, D_2$ demand $30$ each. Is the problem balanced?',
        hint: 'Add total supply and compare to total demand.',
        answer: 'Total supply $= 35 + 25 = 60$; total demand $= 30 + 30 = 60$. Yes, it is **balanced**.',
      },
      {
        id: 'math-lp-q2',
        difficulty: 'Standard',
        prompt: 'For $S_1$ ($80$), $S_2$ ($70$) supplying $D_1$ ($60$), $D_2$ ($90$) with costs $c_{11}=4, c_{12}=7, c_{21}=5, c_{22}=6$, let $x = S_1\\to D_1$ and find the minimum cost.',
        hint: 'Write all 4 shipments in terms of $x$, find bounds on $x$, and simplify $C(x)$.',
        answer: 'Bounds: $x \\ge 0$, $80-x \\ge 0$, $60-x \\ge 0$, $10+x \\ge 0 \\implies 0 \\le x \\le 60$. Cost $C(x) = 4x + 7(80-x) + 5(60-x) + 6(10+x) = 920 - 2x$. Minimum occurs at $x = 60$: $C_{\\min} = \\mathbf{800}$.',
      },
      {
        id: 'math-lp-q3',
        difficulty: 'Standard',
        prompt: 'Write the $S_2\\to D_3$ expression if $S_1$ has supply $45$, $S_2$ has $55$, demands are $D_1=25, D_2=35, D_3=40$, and $x = S_1\\to D_1, y = S_1\\to D_2$.',
        hint: 'First express $S_1\\to D_3 = 45 - x - y$, then subtract from $D_3$’s demand of $40$.',
        answer: '$S_2\\to D_3 = 40 - (45 - x - y) = \\mathbf{x + y - 5}$, which requires the constraint $x + y \\ge 5$.',
      },
      {
        id: 'math-lp-q4',
        difficulty: 'Exam',
        prompt: 'Minimise $C(x, y) = 800 + 3x - 2y$ over the feasible vertices $(5,0), (25,0), (25,20), (10,35), (0,35), (0,5)$. State the optimal $(x,y)$ and cost.',
        hint: 'Compute $C(x, y)$ at each of the six corner points.',
        answer: 'To minimise $3x - 2y$, we want small $x$ and large $y$: at $(0, 35)$, $C = 800 + 0 - 70 = \\mathbf{730}$, which is smaller than $(10,35): 760$ and $(0,5): 790$. Optimal point is **$(0, 35)$** with cost **$730$**.',
      },
    ],
    quickRecap: [
      'Balanced transportation means total supply equals total demand.',
      'A $2\\times 3$ problem reduces cleanly to two variables $(x, y)$ by subtracting from row/column totals.',
      'Every single cell in the table must satisfy $\\ge 0$ to define the feasible polygon.',
      'Optimal cost or profit is guaranteed to occur at a corner vertex of the feasible region.',
    ],
  },

  'math-v-coordinate-geometry': {
    topicId: 'math-v-coordinate-geometry',
    overview:
      'Coordinate geometry turns geometric shapes—lines, distances, ratios, loci, and circles—into exact algebraic equations. Computer graphics, GPS navigation, CAD engineering, and robotics rely on these exact formulas every millisecond.\n\nThis guide covers angles between straight lines, perpendicular distance from a point to a line, internal and external division (Ratio Theorem), locus equations, and complete circle & tangent geometry.',
    sections: [
      {
        heading: '1. Angle Between Two Straight Lines',
        explanation:
          'If two non-vertical lines have gradients $m_1$ and $m_2$ (inclinations $\\theta_1, \\theta_2$ to the positive $x$-axis), then $\\theta = |\\theta_1 - \\theta_2|$ satisfies the $\\tan(A - B)$ identity:\n\n$$\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$$\n\nNotice two vital special cases:\n- **Parallel lines ($\\theta = 0^\\circ$):** $m_1 = m_2$.\n- **Perpendicular lines ($\\theta = 90^\\circ$):** Denominator vanishes, giving **$m_1 m_2 = -1$**.',
        formula: '\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|',
        keyIdea: 'Use the absolute value $|\\dots|$ to automatically find the acute angle between two lines.',
      },
      {
        heading: '2. Perpendicular Distance from a Point to a Line',
        explanation:
          'The shortest distance from a point $P(x_1, y_1)$ to a straight line written in standard form $ax + by + c = 0$ is:\n\n$$d = \\frac{|a x_1 + b y_1 + c|}{\\sqrt{a^2 + b^2}}$$\n\n### Practical Uses\n- Finding the height of a triangle given three coordinates.\n- Checking whether a line is **tangent** to a circle (tangent $\\iff d_{\\text{centre to line}} = r$!).\n- Finding equations of **angle bisectors** by equating distances to two intersecting lines.',
        formula: 'd = \\frac{|a x_1 + b y_1 + c|}{\\sqrt{a^2 + b^2}}',
      },
      {
        heading: '3. The Ratio Theorem (Internal & External Division)',
        explanation:
          'To divide the segment from $A(x_1, y_1)$ to $B(x_2, y_2)$ in the ratio **$m : n$**:\n- **Internal division** ($P$ lies between $A$ and $B$):\n$$P = \\left(\\frac{m x_2 + n x_1}{m + n},\\; \\frac{m y_2 + n y_1}{m + n}\\right)$$\n- **External division** ($P$ lies beyond $B$ or $A$, replace $n$ with $-n$):\n$$P = \\left(\\frac{m x_2 - n x_1}{m - n},\\; \\frac{m y_2 - n y_1}{m - n}\\right)$$',
        keyIdea: 'Watch the cross-pairing: $m$ multiplies the coordinates of the FAR endpoint $B$, and $n$ multiplies $A$!',
      },
      {
        heading: '4. Locus of a Moving Point',
        explanation:
          'A **locus** is the path traced out by a moving point $P(x, y)$ obeying a geometric rule. To find its equation: write the geometric rule using distance or slope formulas on $(x, y)$, square to remove square roots if needed, and simplify into a clean Cartesian equation.\n\nFor example, $PA = 2 PB$ simplifies to a circle (**Circle of Apollonius**), while $PA = PB$ gives the perpendicular bisector of $AB$.',
      },
      {
        heading: '5. Equations of a Circle, Tangents & Orthogonal Circles',
        explanation:
          '- **Centre–Radius form:** $(x - h)^2 + (y - k)^2 = r^2$.\n- **General form:** $x^2 + y^2 + 2gx + 2fy + c = 0$ has **centre $(-g, -f)$** and **radius $r = \\sqrt{g^2 + f^2 - c}$** (valid if $g^2 + f^2 - c > 0$).\n- **Tangent at $(x_1, y_1)$ on the circle:** Replace $x^2 \\to x x_1$, $y^2 \\to y y_1$, $2x \\to x + x_1$, $2y \\to y + y_1$.\n- **Orthogonal circles** intersect at $90^\\circ$: $r_1^2 + r_2^2 = d_{\\text{centres}}^2$, which simplifies to **$2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$**.',
        formula: '\\text{Centre } (-g, -f), \\quad r = \\sqrt{g^2 + f^2 - c}, \\quad \\text{Orthogonal: } 2g_1 g_2 + 2f_1 f_2 = c_1 + c_2',
      },
    ],
    commonMistakes: [
      'Forgetting to rearrange $y = mx + c$ into $ax + by + c = 0$ before using the perpendicular distance formula.',
      'Misreading the sign of the centre in $x^2 + y^2 + 2gx + 2fy + c = 0$: the centre is $(-g, -f)$, NOT $(+g, +f)$ or $(-2g, -2f)$!',
      'Using internal division weights the wrong way round ($m x_1 + n x_2$ gives ratio $n:m$ instead of $m:n$).',
    ],
    workedExamples: [
      {
        id: 'math-cg-ex1',
        title: 'Acute Angle & Perpendicular Distance',
        problem: 'Find (a) the acute angle between $y = 3x + 1$ and $y = \\frac{1}{2}x - 4$, and (b) the distance from $(2, -1)$ to $3x - 4y + 5 = 0$.',
        solution:
          '(a) $\\tan\\theta = \\left|\\frac{3 - 0.5}{1 + 3(0.5)}\\right| = \\frac{2.5}{2.5} = 1 \\implies \\theta = \\mathbf{45^\\circ}$.\n(b) $d = \\frac{|3(2) - 4(-1) + 5|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|6 + 4 + 5|}{5} = \\frac{15}{5} = \\mathbf{3\\text{ units}}$.',
      },
      {
        id: 'math-cg-ex2',
        title: 'Centre, Radius & Tangent to a Circle',
        problem: 'Find the centre and radius of $x^2 + y^2 - 6x + 8y - 11 = 0$, and check whether $P(6, 1)$ lies on the circle.',
        solution:
          '1. Compare with $2gx + 2fy + c$: $g = -3, f = 4, c = -11$.\n2. **Centre:** $(-g, -f) = \\mathbf{(3, -4)}$.\n3. **Radius:** $r = \\sqrt{(-3)^2 + 4^2 - (-11)} = \\sqrt{9 + 16 + 11} = \\sqrt{36} = \\mathbf{6}$.\n4. Check $P(6, 1)$: $(6-3)^2 + (1+4)^2 = 9 + 25 = 34 \\neq 36$, so $P$ lies strictly **inside** the circle.',
      },
      {
        id: 'math-cg-ex3',
        title: 'Locus Equation of Equidistant Moving Point',
        problem: 'Find the locus of $P(x, y)$ such that $PA = 2 PB$ where $A(0, 0)$ and $B(3, 0)$.',
        solution:
          '1. Square the condition: $PA^2 = 4 PB^2$.\n2. $x^2 + y^2 = 4[(x - 3)^2 + y^2] = 4(x^2 - 6x + 9 + y^2)$.\n3. Expand and collect: $3x^2 + 3y^2 - 24x + 36 = 0 \\implies \\mathbf{x^2 + y^2 - 8x + 12 = 0}$ (a circle centred at $(4, 0)$ with radius $2$).',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-cg-q1',
        difficulty: 'Foundation',
        prompt: 'Find the coordinates of the point dividing $A(1, 5)$ to $B(9, 1)$ internally in the ratio $3 : 1$.',
        hint: 'Use $m = 3, n = 1$ in $\\left(\\frac{mx_2 + nx_1}{m+n}, \\frac{my_2 + ny_1}{m+n}\\right)$.',
        answer: '$\\left(\\frac{3(9) + 1(1)}{4},\\; \\frac{3(1) + 1(5)}{4}\\right) = \\left(\\frac{28}{4},\\; \\frac{8}{4}\\right) = \\mathbf{(7, 2)}$.',
      },
      {
        id: 'math-cg-q2',
        difficulty: 'Standard',
        prompt: 'Find the value of $k$ so that $4x + 3y + k = 0$ is tangent to the circle $x^2 + y^2 = 25$.',
        hint: 'Set the perpendicular distance from the centre $(0, 0)$ to the line equal to the radius $r = 5$.',
        answer: '$\\frac{|k|}{\\sqrt{4^2 + 3^2}} = 5 \\implies \\frac{|k|}{5} = 5 \\implies \\mathbf{k = \\pm 25}$.',
      },
      {
        id: 'math-cg-q3',
        difficulty: 'Standard',
        prompt: 'Determine the value of $c$ such that $x^2 + y^2 + 4x - 2y + c = 0$ is orthogonal to $x^2 + y^2 - 2x + 6y - 8 = 0$.',
        hint: 'Extract $(g_1, f_1, c_1)$ and $(g_2, f_2, c_2)$ and apply $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$.',
        answer: '$g_1 = 2, f_1 = -1, c_1 = c$; $g_2 = -1, f_2 = 3, c_2 = -8$. Then $2(2)(-1) + 2(-1)(3) = c - 8 \\implies -4 - 6 = c - 8 \\implies \\mathbf{c = -2}$.',
      },
      {
        id: 'math-cg-q4',
        difficulty: 'Exam',
        prompt: 'Find the length of the tangent drawn from the external point $T(7, 4)$ to the circle $x^2 + y^2 - 4x + 2y - 4 = 0$.',
        hint: 'Tangent length squared equals $S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$ (or use Pythagoras with centre-to-$T$ distance and $r$).',
        answer: '$L^2 = 7^2 + 4^2 - 4(7) + 2(4) - 4 = 49 + 16 - 28 + 8 - 4 = 41 \\implies L = \\mathbf{\\sqrt{41}}$ units.',
      },
    ],
    quickRecap: [
      'Acute angle between lines: $\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$.',
      'Point-to-line distance $d = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$ detects tangency when $d = r$.',
      'General circle $x^2 + y^2 + 2gx + 2fy + c = 0$ has centre $(-g, -f)$ and radius $\\sqrt{g^2 + f^2 - c}$.',
      'Two circles meet at $90^\\circ$ when $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$.',
    ],
  },

  'math-v-trigonometry': {
    topicId: 'math-v-trigonometry',
    overview:
      'Trigonometry goes far beyond right-angled triangles—it is the mathematics of every repeating wave, rotating wheel, AC electric current, and orbital cycle in nature. Advanced Form V Trigonometry equips you to transform complex products into clean sums, linearise $\\sin$ and $\\cos$ waves into a single $R\\cos(\\theta - \\alpha)$ wave, approximate tiny angles in radians, and work confidently with inverse trig graphs.\n\nEvery formula in Physics waves, SHM, optics, and Form VI integration relies directly on the identities in this chapter.',
    sections: [
      {
        heading: '1. Pythagorean Identities & Reciprocal Ratios',
        explanation:
          'Starting from the unit circle identity $\\cos^2\\theta + \\sin^2\\theta = 1$, dividing by $\\cos^2\\theta$ and $\\sin^2\\theta$ yields all three **Pythagorean identities**:\n- $\\sin^2\\theta + \\cos^2\\theta = 1$\n- $1 + \\tan^2\\theta = \\sec^2\\theta$\n- $1 + \\cot^2\\theta = \\csc^2\\theta$\n\nRemember the signs across the four quadrants (**ASTC**: All, Sine, Tangent, Cosine positive in Q1, Q2, Q3, Q4).',
      },
      {
        heading: '2. Compound, Double-Angle & Half-Angle Formulae',
        explanation:
          'From the master compound-angle rules:\n- $\\sin(A \\pm B) = \\sin A \\cos B \\pm \\cos A \\sin B$\n- $\\cos(A \\pm B) = \\cos A \\cos B \\mp \\sin A \\sin B$\n- $\\tan(A \\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A \\tan B}$\n\nSetting $B = A$ gives **Double-Angle Formulae**, especially the three forms of $\\cos(2A)$ used heavily in integration:\n$$\\cos(2A) = \\cos^2 A - \\sin^2 A = 2\\cos^2 A - 1 = 1 - 2\\sin^2 A$$\nRearranging gives the half-angle identities $\\sin^2 A = \\frac{1 - \\cos 2A}{2}$ and $\\cos^2 A = \\frac{1 + \\cos 2A}{2}$.',
        formula: '\\sin(2A) = 2\\sin A\\cos A, \\qquad \\cos(2A) = 2\\cos^2 A - 1 = 1 - 2\\sin^2 A',
      },
      {
        heading: '3. Factor Formulae & The $R\\cos(\\theta - \\alpha)$ Form',
        explanation:
          '**Factor formulae** turn sums of waves into products (vital for wave beats and standing waves in Physics):\n- $\\sin P + \\sin Q = 2\\sin\\frac{P+Q}{2}\\cos\\frac{P-Q}{2}$\n- $\\cos P + \\cos Q = 2\\cos\\frac{P+Q}{2}\\cos\\frac{P-Q}{2}$\n- $\\cos P - \\cos Q = -2\\sin\\frac{P+Q}{2}\\sin\\frac{P-Q}{2}$\n\nTo solve $a\\cos\\theta + b\\sin\\theta = c$, write it in **$R$-formula** as **$R\\cos(\\theta - \\alpha)$**, where $R = \\sqrt{a^2 + b^2}$ and $\\tan\\alpha = \\frac{b}{a}$. Instantly you know its maximum value is $+R$ and minimum is $-R$!',
        keyIdea: '$a\\cos\\theta + b\\sin\\theta = R\\cos(\\theta - \\alpha)$ merges two waves of the same frequency into one shifted wave of amplitude $\\sqrt{a^2+b^2}$.',
      },
      {
        heading: '4. Small-Angle Approximations (Radians Only!)',
        explanation:
          'When $\\theta$ is measured in **radians** and $|\\theta|$ is small ($\\theta \\ll 1$, e.g. $< 0.2\\text{ rad}$):\n- $\\sin\\theta \\approx \\theta$\n- $\\tan\\theta \\approx \\theta$\n- $\\cos\\theta \\approx 1 - \\frac{\\theta^2}{2}$\n\nThese exact approximations allow us to simplify pendulum motion $\\ddot{\\theta} + \\frac{g}{L}\\sin\\theta = 0$ into simple harmonic motion and evaluate tricky calculus limits!',
        formula: '\\sin\\theta \\approx \\theta, \\quad \\tan\\theta \\approx \\theta, \\quad \\cos\\theta \\approx 1 - \\frac{\\theta^2}{2} \\quad (\\theta \\text{ in rad})',
      },
      {
        heading: '5. Inverse Trigonometric Functions & Principal Ranges',
        explanation:
          'Because $\\sin x, \\cos x, \\tan x$ repeat endlessly, we restrict their domains so inverses are well-defined functions:\n- **$y = \\arcsin x$:** Domain $[-1, 1]$, Principal Range **$[-\\frac{\\pi}{2},\\; \\frac{\\pi}{2}]$**.\n- **$y = \\arccos x$:** Domain $[-1, 1]$, Principal Range **$[0,\\; \\pi]$**.\n- **$y = \\arctan x$:** Domain $(-\\infty, \\infty)$, Principal Range **$(-\\frac{\\pi}{2},\\; \\frac{\\pi}{2})$**.',
      },
    ],
    commonMistakes: [
      'Applying small-angle approximations $\\sin\\theta \\approx \\theta$ when $\\theta$ is given in *degrees*—always convert degrees to radians ($\\times \\frac{\\pi}{180}$) first!',
      'Flipping the sign inside $\\cos(A + B)$: it is $\\cos A\\cos B \\mathbf{-} \\sin A\\sin B$, NOT `+`.',
      'Losing half the solutions of $\\sin(2\\theta) = k$ by not doubling the search interval ($0 \\le 2\\theta \\le 4\\pi$) before dividing by 2.',
    ],
    workedExamples: [
      {
        id: 'math-trig-ex1',
        title: 'Solving $3\\cos\\theta + 4\\sin\\theta = 2.5$ via $R$-Form',
        problem: 'Solve $3\\cos\\theta + 4\\sin\\theta = 2.5$ for $0^\\circ \\le \\theta \\le 360^\\circ$.',
        solution:
          '1. Compute $R = \\sqrt{3^2 + 4^2} = 5$ and $\\alpha = \\arctan(4/3) \\approx 53.13^\\circ$.\n2. Rewrite: $5\\cos(\\theta - 53.13^\\circ) = 2.5 \\implies \\cos(\\theta - 53.13^\\circ) = 0.5$.\n3. $\\theta - 53.13^\\circ = \\pm 60^\\circ$ (or $300^\\circ$).\n4. Solutions: $\\theta = 53.13^\\circ + 60^\\circ = \\mathbf{113.13^\\circ}$ and $\\theta = 53.13^\\circ + 300^\\circ = \\mathbf{353.13^\\circ}$.',
      },
      {
        id: 'math-trig-ex2',
        title: 'Small-Angle Limit & Approximation',
        problem: 'Use small-angle approximations to approximate $\\frac{1 - \\cos(2\\theta)}{\\theta \\sin(3\\theta)}$ for small $\\theta$ in radians.',
        solution:
          '1. $\\cos(2\\theta) \\approx 1 - \\frac{(2\\theta)^2}{2} = 1 - 2\\theta^2$, so numerator $\\approx 2\\theta^2$.\n2. $\\sin(3\\theta) \\approx 3\\theta$, so denominator $\\approx \\theta(3\\theta) = 3\\theta^2$.\n3. Ratio $\\approx \\frac{2\\theta^2}{3\\theta^2} = \\mathbf{\\frac{2}{3}}$.',
      },
      {
        id: 'math-trig-ex3',
        title: 'Solving $\\sin(3x) + \\sin(x) = 0$ via Factor Formula',
        problem: 'Find all solutions in $[0, \\pi]$ to $\\sin(3x) + \\sin(x) = 0$.',
        solution:
          '1. Apply $\\sin P + \\sin Q$: $2\\sin(2x)\\cos(x) = 0$.\n2. Either $\\sin(2x) = 0 \\implies 2x = 0, \\pi, 2\\pi \\implies x = 0, \\frac{\\pi}{2}, \\pi$, OR $\\cos x = 0 \\implies x = \\frac{\\pi}{2}$.\n3. Combined solution set: **$x \\in \\{0,\\; \\frac{\\pi}{2},\\; \\pi\\}$**.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-trig-q1',
        difficulty: 'Foundation',
        prompt: 'Evaluate the exact value of $\\cos(75^\\circ)$ without a calculator.',
        hint: 'Write $75^\\circ = 45^\\circ + 30^\\circ$ and apply $\\cos(A+B)$.',
        answer: '$\\cos 45^\\circ \\cos 30^\\circ - \\sin 45^\\circ \\sin 30^\\circ = \\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{3}}{2} - \\frac{\\sqrt{2}}{2}\\cdot\\frac{1}{2} = \\mathbf{\\frac{\\sqrt{6} - \\sqrt{2}}{4}}$.',
      },
      {
        id: 'math-trig-q2',
        difficulty: 'Standard',
        prompt: 'Find the maximum value and minimum value of $5\\cos\\theta - 12\\sin\\theta + 7$.',
        hint: 'Convert $5\\cos\\theta - 12\\sin\\theta$ to $R$-form first.',
        answer: '$R = \\sqrt{5^2 + 12^2} = 13$, so $5\\cos\\theta - 12\\sin\\theta$ swings between $-13$ and $+13$. Adding $7$ gives Max $= \\mathbf{20}$ and Min $= \\mathbf{-6}$.',
      },
      {
        id: 'math-trig-q3',
        difficulty: 'Standard',
        prompt: 'Evaluate $\\cos(\\arcsin(3/5))$ exactly.',
        hint: 'Let $\\alpha = \\arcsin(3/5) \\in (0, \\pi/2)$, draw a 3-4-5 right triangle, and read $\\cos\\alpha$.',
        answer: 'Opposite $= 3$, Hypotenuse $= 5 \\implies$ Adjacent $= 4$, so $\\cos\\alpha = \\mathbf{\\frac{4}{5}}$.',
      },
      {
        id: 'math-trig-q4',
        difficulty: 'Exam',
        prompt: 'Solve $2\\cos^2\\theta + 3\\sin\\theta - 3 = 0$ for $0^\\circ \\le \\theta \\le 360^\\circ$.',
        hint: 'Replace $\\cos^2\\theta$ with $1 - \\sin^2\\theta$ to obtain a quadratic in $\\sin\\theta$.',
        answer: '$2(1 - \\sin^2\\theta) + 3\\sin\\theta - 3 = 0 \\implies 2\\sin^2\\theta - 3\\sin\\theta + 1 = 0 \\implies (2\\sin\\theta - 1)(\\sin\\theta - 1) = 0$. Thus $\\sin\\theta = 0.5$ or $1$, giving **$\\theta \\in \\{30^\\circ, 90^\\circ, 150^\\circ\\}$**.',
      },
    ],
    quickRecap: [
      '$\\cos(2A)$ has three interchangeable forms: $\\cos^2 A - \\sin^2 A$, $2\\cos^2 A - 1$, and $1 - 2\\sin^2 A$.',
      'Factor formulae convert sums of sines/cosines into products for effortless equation solving.',
      '$a\\cos\\theta + b\\sin\\theta = R\\cos(\\theta - \\alpha)$ where $R = \\sqrt{a^2 + b^2}$.',
      'Small-angle approximations ($\\sin\\theta \\approx \\theta, \\cos\\theta \\approx 1 - \\theta^2/2$) require **radians**.',
    ],
  },

  'math-v-differentiation': {
    topicId: 'math-v-differentiation',
    overview:
      'Differentiation answers one deceptively simple question: how fast is a quantity changing at this exact instant? Whether it is the speed of a rocket at $t = 4\\,\\text{s}$, the slope of a rollercoaster track, or the steepest descent direction in machine learning, the derivative $f\'(x)$ gives the exact answer.\n\nHere you will master limits from first principles, all four core derivative rules (Power, Chain, Product, Quotient), exponential/log/trig/inverse-trig derivatives, implicit differentiation, and partial derivatives.',
    sections: [
      {
        heading: '1. Secant Slope to First Principles',
        explanation:
          'A straight line connecting two points $(x, f(x))$ and $(x+h, f(x+h))$ has average slope $\\frac{f(x+h) - f(x)}{h}$. As you slide $h \\to 0$, that secant pivots into the exact **tangent line** at $x$:\n\n$$f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$$\n\nA function is differentiable at $x$ only if the curve is continuous and smooth (no sharp corners like $|x|$ at $0$ or vertical tangents).',
        formula: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}",
      },
      {
        heading: '2. Power, Product, Quotient & Chain Rules',
        explanation:
          'Once derived from first principles, four algebraic rules handle 99% of expressions:\n- **Power Rule:** $\\frac{d}{dx}(x^n) = n x^{n-1}$\n- **Product Rule:** $(uv)\' = u\'v + uv\'$\n- **Quotient Rule:** $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$ ("low d-high minus high d-low, over low squared")\n- **Chain Rule (Nested functions):** $\\frac{d}{dx}[f(g(x))] = f\'(g(x)) \\cdot g\'(x)$ ("differentiate outer, multiply by derivative of inner")',
        keyIdea: 'Always spot the *outer* shell vs the *inner* expression in Chain Rule problems like $\\sin(3x^2)$ or $e^{-5x}$.',
      },
      {
        heading: '3. Essential Derivative Toolkit (Exp, Log, Trig & Inverse Trig)',
        explanation:
          '- $\\frac{d}{dx}(e^{kx}) = k e^{kx}$, $\\quad \\frac{d}{dx}(a^x) = a^x \\ln a$\n- $\\frac{d}{dx}(\\ln x) = \\frac{1}{x}$, $\\quad \\frac{d}{dx}[\\ln(g(x))] = \\frac{g\'(x)}{g(x)}$\n- $\\frac{d}{dx}(\\sin x) = \\cos x$, $\\quad \\frac{d}{dx}(\\cos x) = -\\sin x$, $\\quad \\frac{d}{dx}(\\tan x) = \\sec^2 x$\n- $\\frac{d}{dx}(\\arcsin x) = \\frac{1}{\\sqrt{1 - x^2}}$, $\\quad \\frac{d}{dx}(\\arctan x) = \\frac{1}{1 + x^2}$',
      },
      {
        heading: '4. Implicit & Parametric Differentiation',
        explanation:
          'When $x$ and $y$ are tangled together (like a circle $x^2 + y^2 = 25$), differentiate **implicitly**: treat $y$ as a function of $x$ and multiply every $y$-derivative by **$\\frac{dy}{dx}$** (Chain Rule).\n\nFor **parametric curves** $(x(t), y(t))$, divide the two $t$-rates:\n$$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$$',
        formula: '\\frac{d}{dx}(y^n) = n y^{n-1}\\frac{dy}{dx}, \\qquad \\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}',
      },
      {
        heading: '5. Partial Derivatives (Multivariable Extension)',
        explanation:
          'For a function of two variables $f(x, y)$ (such as temperature on a map or height of a 3D surface), the **partial derivative $\\frac{\\partial f}{\\partial x}$** measures slope along the $x$-direction while holding **$y$ completely constant**.\n\nFor example, if $f(x, y) = x^3 y + \\sin(xy)$, then $\\frac{\\partial f}{\\partial x} = 3x^2 y + y\\cos(xy)$ and $\\frac{\\partial f}{\\partial y} = x^3 + x\\cos(xy)$.',
        keyIdea: 'When computing $\\partial f / \\partial x$, treat $y$ exactly like the number $5$!',
      },
    ],
    commonMistakes: [
      'Using Product Rule wrongly as $(uv)\' = u\'v\'$—it MUST be $u\'v + uv\'$.',
      'Forgetting the inner multiplier $g\'(x)$ in Chain Rule (e.g., writing $\\frac{d}{dx}(\\sin 4x) = \\cos 4x$ instead of $4\\cos 4x$).',
      'Differentiating $y^2$ with respect to $x$ as just $2y$ instead of $2y\\frac{dy}{dx}$ in implicit differentiation.',
    ],
    workedExamples: [
      {
        id: 'math-diff-ex1',
        title: 'Differentiating $f(x) = x^2 + 3x$ from First Principles',
        problem: 'Use the limit definition to prove $f\'(x) = 2x + 3$ for $f(x) = x^2 + 3x$.',
        solution:
          '1. Compute $f(x+h) = (x+h)^2 + 3(x+h) = x^2 + 2xh + h^2 + 3x + 3h$.\n2. Subtract $f(x)$: $f(x+h) - f(x) = 2xh + h^2 + 3h = h(2x + h + 3)$.\n3. Divide by $h \\neq 0$ and let $h \\to 0$: $\\lim_{h\\to 0}(2x + h + 3) = \\mathbf{2x + 3}$.',
      },
      {
        id: 'math-diff-ex2',
        title: 'Product & Chain Rule Combined',
        problem: 'Differentiate $y = x^2 e^{3x}$ and $g(x) = \\ln(\\cos x)$.',
        solution:
          '1. For $y = x^2 e^{3x}$: $u=x^2 \\implies u\'=2x$; $v=e^{3x} \\implies v\'=3e^{3x}$.\n   $y\' = 2x e^{3x} + x^2(3e^{3x}) = \\mathbf{x e^{3x}(2 + 3x)}$.\n2. For $g(x) = \\ln(\\cos x)$: $g\'(x) = \\frac{-\\sin x}{\\cos x} = \\mathbf{-\\tan x}$.',
      },
      {
        id: 'math-diff-ex3',
        title: 'Implicit Slope on a Curve & Partial Derivative',
        problem: 'Find $\\frac{dy}{dx}$ at $(3, 4)$ on $x^2 + y^2 = 25$, and find $\\frac{\\partial z}{\\partial x}$ for $z = 4x^2 y^3 - 7y$.',
        solution:
          '1. Implicit: $2x + 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{x}{y}$. At $(3, 4)$, slope is **$-\\frac{3}{4}$**.\n2. Partial: Hold $y$ constant, differentiate $x$; the $-7y$ term vanishes! $\\frac{\\partial z}{\\partial x} = \\mathbf{8xy^3}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-diff-q1',
        difficulty: 'Foundation',
        prompt: 'Differentiate $y = (3x - 5)^4$ using the Chain Rule.',
        hint: 'Outer function is $(\\cdot)^4$; inner function is $3x - 5$.',
        answer: '$\\frac{dy}{dx} = 4(3x - 5)^3 \\cdot 3 = \\mathbf{12(3x - 5)^3}$.',
      },
      {
        id: 'math-diff-q2',
        difficulty: 'Standard',
        prompt: 'Find $\\frac{dy}{dx}$ for $y = \\frac{\\sin x}{x^2 + 1}$.',
        hint: 'Apply Quotient Rule with $u = \\sin x$ and $v = x^2 + 1$.',
        answer: '$\\frac{dy}{dx} = \\mathbf{\\frac{(x^2 + 1)\\cos x - 2x\\sin x}{(x^2 + 1)^2}}$.',
      },
      {
        id: 'math-diff-q3',
        difficulty: 'Standard',
        prompt: 'Given parametric equations $x = t^2 + 1$ and $y = t^3 - 3t$, find $\\frac{dy}{dx}$ when $t = 2$.',
        hint: 'Compute $dy/dt$ and $dx/dt$ separately, then divide.',
        answer: '$\\frac{dy}{dx} = \\frac{3t^2 - 3}{2t}$. At $t = 2$, $\\frac{3(4)-3}{4} = \\mathbf{\\frac{9}{4}}$.',
      },
      {
        id: 'math-diff-q4',
        difficulty: 'Exam',
        prompt: 'Use logarithmic differentiation to find $\\frac{dy}{dx}$ for $y = x^x$ ($x > 0$).',
        hint: 'Take $\\ln$ on both sides: $\\ln y = x \\ln x$, then differentiate implicitly.',
        answer: '$\\frac{1}{y}\\frac{dy}{dx} = 1\\cdot \\ln x + x\\cdot\\frac{1}{x} = \\ln x + 1 \\implies \\mathbf{\\frac{dy}{dx} = x^x(\\ln x + 1)}$.',
      },
    ],
    quickRecap: [
      'First principles $f\'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}$ defines exact tangent slope.',
      'Chain Rule differentiates outer-to-inner; Product and Quotient handle products and fractions.',
      'Implicit differentiation attaches $\\frac{dy}{dx}$ whenever differentiating a $y$-term.',
      'Partial derivatives $\\partial f / \\partial x$ treat all other variables as fixed constants.',
    ],
  },

  'math-v-diff-applications': {
    topicId: 'math-v-diff-applications',
    overview:
      'Once you can differentiate any curve, you gain superpowers over optimization, motion, and approximation. Engineers use derivatives to design cans that hold maximum volume with minimum metal, economists find profit peaks, and physicists approximate messy expressions in a single line.\n\nThis guide covers tangents & normals, classifying stationary points (First & Second Derivative Tests), related rates of change, small-change linear approximations, and Taylor/Maclaurin series expansions.',
    sections: [
      {
        heading: '1. Tangents, Normals & Stationary Points',
        explanation:
          'At $x = a$, the tangent slope is $m_T = f\'(a)$, and the perpendicular **normal** slope is $m_N = -\\frac{1}{f\'(a)}$.\n\nPoints where **$f\'(x) = 0$** are **stationary points**. Classify them using the **Second Derivative Test** ($f\'\'(x)$):\n- $f\'\'(a) > 0$ (curving up like a smile $\\cup$): **Local Minimum**.\n- $f\'\'(a) < 0$ (curving down like a frown $\\cap$): **Local Maximum**.\n- $f\'\'(a) = 0$: Inconclusive! Check the **sign change of $f\'(x)$** across $a$—if $f\'(x)$ keeps the same sign on both sides (like $x^3$ at $0$), it is a **Horizontal Point of Inflexion**.',
        keyIdea: 'Always check if $f\'(x)$ changes sign when $f\'\'(a) = 0$ (e.g., $x^4$ has a minimum at $0$ even though $f\'\'(0)=0$!).',
      },
      {
        heading: '2. Related Rates of Change',
        explanation:
          'If water pours into a cone at $\\frac{dV}{dt} = 10\\,\\text{cm}^3/\\text{s}$, how fast is the water height $h$ rising? Link geometric rates using the Chain Rule:\n\n$$\\frac{dV}{dt} = \\frac{dV}{dh} \\cdot \\frac{dh}{dt}$$\n\n### 3-Step Related Rates Strategy\n1. Write one equation linking the quantities *before* substituting any instantaneous numbers.\n2. Differentiate both sides with respect to time $t$.\n3. Plug in the snapshot values (radius, height, rate) at the very end!',
      },
      {
        heading: '3. Small Changes & Linear Approximation',
        explanation:
          'Zooming far into any smooth curve makes it look like its straight tangent line. Therefore, a tiny change $\\delta x$ in $x$ causes an approximate change $\\delta y$ in $y$:\n\n$$\\delta y \\approx \\frac{dy}{dx}\\,\\delta x \\qquad \\text{and} \\qquad \\text{Percentage change } \\approx \\frac{\\delta y}{y}\\times 100\\%$$\n\nThis gives quick mental estimates like $\\sqrt{25.2} \\approx 5 + \\frac{1}{2(5)}(0.2) = 5.02$!',
        formula: '\\delta y \\approx f\'(x)\\,\\delta x',
      },
      {
        heading: '4. Maclaurin & Taylor Series Expansions',
        explanation:
          'Matching not just the height and slope, but *all* higher derivatives at $x = 0$ turns smooth functions into infinite polynomials (**Maclaurin Series**):\n\n$$f(x) = f(0) + f\'(0)x + \\frac{f\'\'(0)}{2!}x^2 + \\frac{f\'\'\'(0)}{3!}x^3 + \\dots$$\n\n### Four Essential Series to Know\n- $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots$\n- $\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots$\n- $\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots$\n- $\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots \\quad (-1 < x \\le 1)$',
        keyIdea: 'Taylor series around $x = a$ simply replaces every $x$ with $(x - a)$ and evaluates derivatives at $a$.',
      },
    ],
    commonMistakes: [
      'Plugging numerical snapshot values (like $r = 5$) into the geometry formula *before* differentiating in a related-rates problem—that kills the derivative to zero!',
      'Using $\\delta x$ in degrees instead of radians when approximating $\\sin(30.1^\\circ)$ via $\\delta y \\approx f\'(x)\\,\\delta x$.',
      'Forgetting the factorial $n!$ in the denominator of Taylor/Maclaurin series coefficients.',
    ],
    workedExamples: [
      {
        id: 'math-appdiff-ex1',
        title: 'Optimising the Dimensions of a Closed Tin Can',
        problem: 'A closed cylindrical can must hold $V = 54\\pi\\,\\text{cm}^3$. Find the radius $r$ that minimises total surface area $A$.',
        solution:
          '1. Volume constraint: $\\pi r^2 h = 54\\pi \\implies h = \\frac{54}{r^2}$.\n2. Surface area: $A(r) = 2\\pi r^2 + 2\\pi r h = 2\\pi r^2 + \\frac{108\\pi}{r}$.\n3. Differentiate: $A\'(r) = 4\\pi r - \\frac{108\\pi}{r^2} = 0 \\implies r^3 = 27 \\implies \\mathbf{r = 3\\text{ cm}}$ ($h = 6\\text{ cm}$).\n4. Verify minimum: $A\'\'(3) = 4\\pi + \\frac{216\\pi}{27} = 12\\pi > 0$ (local minimum confirmed!).',
      },
      {
        id: 'math-appdiff-ex2',
        title: 'Related Rates: Expanding Spherical Balloon',
        problem: 'Air is pumped into a spherical balloon at $36\\pi\\,\\text{cm}^3/\\text{s}$. How fast is its radius $r$ growing when $r = 3\\text{ cm}$?',
        solution:
          '1. $V = \\frac{4}{3}\\pi r^3 \\implies \\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}$.\n2. Substitute $\\frac{dV}{dt} = 36\\pi$ and $r = 3$: $36\\pi = 4\\pi(9)\\frac{dr}{dt}$.\n3. Solve: $\\frac{dr}{dt} = \\mathbf{1\\text{ cm/s}}$.',
      },
      {
        id: 'math-appdiff-ex3',
        title: 'Maclaurin Expansion of $e^{2x}\\cos x$ up to $x^3$',
        problem: 'Find the Maclaurin series for $e^{2x}\\cos x$ up to the $x^3$ term.',
        solution:
          '1. Expand factors: $e^{2x} \\approx 1 + 2x + 2x^2 + \\frac{4}{3}x^3$ and $\\cos x \\approx 1 - \\frac{1}{2}x^2$.\n2. Multiply and keep terms up to $x^3$:\n$$\\left(1 + 2x + 2x^2 + \\frac{4}{3}x^3\\right)\\left(1 - \\frac{1}{2}x^2\\right) \\approx 1 + 2x + \\left(2 - \\frac{1}{2}\\right)x^2 + \\left(\\frac{4}{3} - 1\\right)x^3$$\n$$= \\mathbf{1 + 2x + \\frac{3}{2}x^2 + \\frac{1}{3}x^3}$$',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-appdiff-q1',
        difficulty: 'Foundation',
        prompt: 'Find and classify the stationary points of $y = x^3 - 12x + 4$.',
        hint: 'Set $y\' = 0$ and evaluate $y\'\'$ at each root.',
        answer: '$y\' = 3x^2 - 12 = 0 \\implies x = \\pm 2$. $y\'\' = 6x$: at $x=-2$, $y\'\'=-12 < 0 \\implies$ **Local Max $(-2, 20)$**; at $x=2$, $y\'\'=12 > 0 \\implies$ **Local Min $(2, -12)$**.',
      },
      {
        id: 'math-appdiff-q2',
        difficulty: 'Standard',
        prompt: 'Use small changes $\\delta y \\approx f\'(x)\\,\\delta x$ to approximate $\\sqrt[3]{8.12}$.',
        hint: 'Take $f(x) = x^{1/3}$ around $x = 8$ with $\\delta x = 0.12$.',
        answer: '$f\'(x) = \\frac{1}{3}x^{-2/3}$. At $x=8$, $f\'(8) = \\frac{1}{3(4)} = \\frac{1}{12}$. So $\\sqrt[3]{8.12} \\approx 2 + \\frac{0.12}{12} = \\mathbf{2.01}$.',
      },
      {
        id: 'math-appdiff-q3',
        difficulty: 'Standard',
        prompt: 'A $5\\,\\text{m}$ ladder leans against a wall. Its base slides away at $0.4\\,\\text{m/s}$. How fast is the top sliding down when the base is $3\\,\\text{m}$ from the wall?',
        hint: 'Differentiate $x^2 + y^2 = 25$ with respect to $t$.',
        answer: 'At $x = 3$, $y = \\sqrt{25-9} = 4$. $2x\\dot{x} + 2y\\dot{y} = 0 \\implies 3(0.4) + 4\\dot{y} = 0 \\implies \\dot{y} = \\mathbf{-0.3\\text{ m/s}}$ (sliding down at $0.3\\text{ m/s}$).',
      },
      {
        id: 'math-appdiff-q4',
        difficulty: 'Exam',
        prompt: 'Find the equation of the normal to the curve $y = e^{2x} + x$ at the point $(0, 1)$.',
        hint: 'Find tangent gradient $m_T = y\'(0)$, then invert and negate for $m_N = -1/m_T$.',
        answer: '$y\' = 2e^{2x} + 1 \\implies m_T = 2(1) + 1 = 3$. Normal slope $m_N = -\\frac{1}{3}$. Line: $y - 1 = -\\frac{1}{3}(x - 0) \\implies \\mathbf{x + 3y - 3 = 0}$.',
      },
    ],
    quickRecap: [
      'Stationary points ($f\'=0$): $f\'\'>0$ gives min, $f\'\'<0$ gives max; check sign change if $f\'\'=0$.',
      'Related rates chain $\\frac{dA}{dt} = \\frac{dA}{dx}\\frac{dx}{dt}$ BEFORE plugging in snapshot values.',
      'Linear approximation $\\delta y \\approx f\'(x)\\,\\delta x$ estimates small perturbations quickly.',
      'Maclaurin polynomials turn $e^x, \\sin x, \\cos x, \\ln(1+x)$ into accurate local polynomials.',
    ],
  },

  'math-v-integration': {
    topicId: 'math-v-integration',
    overview:
      'Integration is the reverse gear of differentiation: given a rate of change $f(x)$, find the accumulated total $F(x)$. Whereas differentiation is mechanical, integration is an art of pattern recognition and smart transformation.\n\nThis guide covers core antiderivatives, $u$-substitution, trigonometric power reductions, **Integration by Parts** (undoes Product Rule), and **Partial Fractions** (splits rational fractions into easy logarithms and arctangents).',
    sections: [
      {
        heading: '1. Standard Integrals & Definite Integration',
        explanation:
          'Every derivative formula read backwards gives an integral (always adding $+ C$ for indefinite integrals):\n- $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ ($n \\neq -1$)\n- $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$\n- $\\int e^{kx}\\,dx = \\frac{1}{k}e^{kx} + C$\n- $\\int \\frac{1}{x^2 + a^2}\\,dx = \\frac{1}{a}\\arctan\\left(\\frac{x}{a}\\right) + C$\n- $\\int \\frac{1}{\\sqrt{a^2 - x^2}}\\,dx = \\arcsin\\left(\\frac{x}{a}\\right) + C$\n\nFor definite integrals $\\int_a^b f(x)\\,dx = F(b) - F(a)$ (**Fundamental Theorem of Calculus**), the constant $C$ cancels automatically.',
        formula: '\\int_a^b f(x)\\,dx = \\left[F(x)\\right]_a^b = F(b) - F(a)',
      },
      {
        heading: '2. Integration by Substitution ($u$-Substitution)',
        explanation:
          'Substitution reverses the **Chain Rule**. Spot an inner chunk $u = g(x)$ whose derivative $g\'(x)\\,dx$ is also sitting in the integrand:\n1. Let $u = g(x)$ and compute $du = g\'(x)\\,dx$.\n2. Rewrite the entire integral in terms of $u$ (and for definite integrals, **convert the $x$-limits into $u$-limits** so you never have to switch back!).\n3. Notice the super-useful special pattern: **$\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$**.',
        keyIdea: 'Check if the numerator is the derivative of the denominator: if so, the answer is immediately $\\ln|\\text{denominator}| + C$!',
      },
      {
        heading: '3. Integration by Parts',
        explanation:
          'When two completely different functions multiply (like $x\\sin x$, $x^2 e^x$, or $\\ln x$), substitution fails. Integrating the Product Rule yields **Integration by Parts**:\n\n$$\\int u\\,dv = u v - \\int v\\,du$$\n\nPick $u$ using the **LIATE** priority order (**L**ogs, **I**nverse trig, **A**lgebraic $x^n$, **T**rig, **E**xponential)—whatever comes first in LIATE becomes $u$ (which gets differentiated and simpler!).',
        formula: '\\int u\\,dv = uv - \\int v\\,du \\qquad (\\text{Choose } u \\text{ via LIATE})',
      },
      {
        heading: '4. Integration by Partial Fractions',
        explanation:
          'To integrate a proper rational fraction $\\frac{P(x)}{Q(x)}$ (if $\\deg P \\ge \\deg Q$, do long division first!):\n1. Factor $Q(x)$ cleanly.\n2. Split into pieces:\n   - Distinct linear $(x-a)$ $\\to \\frac{A}{x-a}$\n   - Repeated linear $(x-a)^2$ $\\to \\frac{A}{x-a} + \\frac{B}{(x-a)^2}$\n   - Irreducible quadratic $(x^2 + k)$ $\\to \\frac{Ax + B}{x^2 + k}$\n3. Solve for $A, B, C$ and integrate each simple piece into $\\ln|\\dots|$ or $\\arctan(\\dots)$.',
        keyIdea: 'Always check degree(top) < degree(bottom) BEFORE setting up partial fractions!',
      },
    ],
    commonMistakes: [
      'Forgetting to change the limits of integration from $x$-values to $u$-values during definite $u$-substitution.',
      'Choosing $u = e^x$ and $dv = x\\,dx$ in Integration by Parts, which makes the remaining integral *harder* ($x^2 e^x$) instead of simpler.',
      'Integrating $\\int \\frac{1}{(x-2)^2}\\,dx$ as $\\ln(x-2)^2$ instead of using the power rule $(x-2)^{-2} \\to -\\frac{1}{x-2}$.',
    ],
    workedExamples: [
      {
        id: 'math-int-ex1',
        title: 'Definite $u$-Substitution',
        problem: 'Evaluate $\\int_0^1 x e^{x^2}\\,dx$.',
        solution:
          '1. Let $u = x^2 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{1}{2}du$.\n2. Change limits: $x=0 \\implies u=0$; $x=1 \\implies u=1$.\n3. $\\frac{1}{2}\\int_0^1 e^u\\,du = \\frac{1}{2}[e^u]_0^1 = \\mathbf{\\frac{e - 1}{2}}$.',
      },
      {
        id: 'math-int-ex2',
        title: 'Integration by Parts on $\\int x \\cos x\\,dx$ and $\\int \\ln x\\,dx$',
        problem: 'Evaluate $\\int x\\cos x\\,dx$.',
        solution:
          '1. Using LIATE, pick Algebraic $u = x \\implies du = dx$, and $dv = \\cos x\\,dx \\implies v = \\sin x$.\n2. $\\int x\\cos x\\,dx = x\\sin x - \\int \\sin x\\,dx = \\mathbf{x\\sin x + \\cos x + C}$.',
      },
      {
        id: 'math-int-ex3',
        title: 'Partial Fractions Integral',
        problem: 'Evaluate $\\int \\frac{5x - 1}{(x - 1)(x + 2)}\\,dx$.',
        solution:
          '1. Set $\\frac{5x - 1}{(x-1)(x+2)} = \\frac{A}{x-1} + \\frac{B}{x+2} \\implies 5x - 1 = A(x+2) + B(x-1)$.\n2. Put $x = 1$: $4 = 3A \\implies A = \\frac{4}{3}$. Put $x = -2$: $-11 = -3B \\implies B = \\frac{11}{3}$.\n3. Integrate: $\\mathbf{\\frac{4}{3}\\ln|x-1| + \\frac{11}{3}\\ln|x+2| + C}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-int-q1',
        difficulty: 'Foundation',
        prompt: 'Evaluate $\\int \\frac{2x + 3}{x^2 + 3x + 7}\\,dx$.',
        hint: 'Differentiate the denominator and compare with the numerator.',
        answer: 'Since $\\frac{d}{dx}(x^2 + 3x + 7) = 2x + 3$, the integral is immediately **$\\ln(x^2 + 3x + 7) + C$**.',
      },
      {
        id: 'math-int-q2',
        difficulty: 'Standard',
        prompt: 'Evaluate $\\int \\sin^2(x)\\,dx$.',
        hint: 'Use the half-angle identity $\\sin^2 x = \\frac{1 - \\cos(2x)}{2}$.',
        answer: '$\\int \\frac{1 - \\cos 2x}{2}\\,dx = \\mathbf{\\frac{x}{2} - \\frac{\\sin 2x}{4} + C}$.',
      },
      {
        id: 'math-int-q3',
        difficulty: 'Standard',
        prompt: 'Evaluate $\\int_1^e \\ln x\\,dx$.',
        hint: 'Set $u = \\ln x$ and $dv = 1\\,dx$ in Integration by Parts.',
        answer: '$[x\\ln x]_1^e - \\int_1^e x\\cdot\\frac{1}{x}\\,dx = (e\\cdot 1 - 0) - [x]_1^e = e - (e - 1) = \\mathbf{1}$.',
      },
      {
        id: 'math-int-q4',
        difficulty: 'Exam',
        prompt: 'Evaluate $\\int \\frac{x^2 + 1}{x - 1}\\,dx$.',
        hint: 'Notice degree of numerator (2) $\\ge$ degree of denominator (1); perform division first!',
        answer: 'Divide: $\\frac{x^2 + 1}{x - 1} = x + 1 + \\frac{2}{x - 1}$. Integrating term-by-term gives **$\\frac{x^2}{2} + x + 2\\ln|x - 1| + C$**.',
      },
    ],
    quickRecap: [
      'Spot $\\int \\frac{f\'(x)}{f(x)}dx = \\ln|f(x)| + C$ before attempting harder methods.',
      '$u$-substitution undoes Chain Rule; update definite limits to $u$-values.',
      'Integration by Parts $\\int u\\,dv = uv - \\int v\\,du$ picks $u$ using LIATE.',
      'Partial fractions splits rational functions (after polynomial division if improper).',
    ],
  },

  'math-v-int-applications': {
    topicId: 'math-v-int-applications',
    overview:
      'Integration builds real geometry out of infinitesimally thin slices: add infinitely many thin vertical rectangles to find exact curved areas, stack circular discs like coins to measure the volume of bottles, bells, and rocket nosecones, and trace infinitesimal hypotenuses to measure the true length of a curved cable.\n\nIn this guide you will compute areas between two curves, volumes of solids of revolution around the $x$- and $y$-axes, and exact arc lengths.',
    sections: [
      {
        heading: '1. Area Under a Curve & Area Between Two Curves',
        explanation:
          'When a curve dips *below* the $x$-axis, the raw definite integral counts that area as **negative**. To compute true physical area:\n- Split the integral wherever the curve crosses the $x$-axis and take absolute values.\n- For **Area between two curves** $y_{\\text{top}} = f(x)$ and $y_{\\text{bottom}} = g(x)$ between intersections $x = a$ and $x = b$:\n\n$$A = \\int_a^b \\left[f(x) - g(x)\\right]\\,dx$$',
        formula: 'A = \\int_a^b (y_{\\text{top}} - y_{\\text{bottom}})\\,dx',
        keyIdea: 'Always sketch or test a midpoint to know which curve is on top, and find intersection points first!',
      },
      {
        heading: '2. Volume of a Solid of Revolution (Disc & Washer Methods)',
        explanation:
          'Spinning the region under $y = f(x)$ from $x = a$ to $x = b$ a full $360^\\circ$ around the **$x$-axis** sweeps out thin circular discs of radius $r = y$ and area $\\pi y^2$:\n\n$$V_x = \\pi \\int_a^b y^2\\,dx$$\n\n- **Spinning around the $y$-axis:** Swap variables: $V_y = \\pi \\int_c^d x^2\\,dy$.\n- **Hollow ring (Washer) between outer $y_{\\text{outer}}$ and inner $y_{\\text{inner}}$:**\n$$V = \\pi \\int_a^b \\left(y_{\\text{outer}}^2 - y_{\\text{inner}}^2\\right)\\,dx$$',
        formula: 'V_x = \\pi \\int_a^b y^2\\,dx, \\qquad V_y = \\pi \\int_c^d x^2\\,dy',
        keyIdea: 'Compute $(y_{\\text{outer}})^2 - (y_{\\text{inner}})^2$, NEVER $(y_{\\text{outer}} - y_{\\text{inner}})^2$!',
      },
      {
        heading: '3. Length of a Curve (Arc Length)',
        explanation:
          'A tiny segment along a smooth curve has horizontal run $dx$ and vertical rise $dy$. By Pythagoras, its tiny arc length is $ds = \\sqrt{(dx)^2 + (dy)^2}$. Factoring out $dx$ gives the **Arc Length Formula**:\n\n$$L = \\int_a^b \\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\,dx$$\n\nIf the curve is parametric $(x(t), y(t))$, integrate $L = \\int_{t_1}^{t_2} \\sqrt{\\left(\\frac{dx}{dt}\\right)^2 + \\left(\\frac{dy}{dt}\\right)^2}\\,dt$.',
        formula: 'L = \\int_a^b \\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\,dx',
      },
      {
        heading: '4. Mean Value & Surface Area Preview',
        explanation:
          'The **average (mean) height** of $f(x)$ over $[a, b]$ is $f_{\\text{avg}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$ (the rectangle of the same area!). Meanwhile, spinning arc length strips $2\\pi y\\,ds$ around the $x$-axis gives the curved **surface area** $S = 2\\pi\\int_a^b y\\sqrt{1 + (y\')^2}\\,dx$.',
      },
    ],
    commonMistakes: [
      'Integrating $\\int_{-1}^{1} x^3\\,dx = 0$ and reporting the area as `0` instead of splitting at $x=0$ to get $2\\int_0^1 x^3\\,dx = 0.5$.',
      'Forgetting $\\pi$ or forgetting to square $y$ in $V = \\pi\\int y^2\\,dx$.',
      'Evaluating $(f(x) - g(x))^2$ instead of $f(x)^2 - g(x)^2$ for hollow solids of revolution.',
    ],
    workedExamples: [
      {
        id: 'math-appint-ex1',
        title: 'Area Enclosed Between a Parabola and a Line',
        problem: 'Find the exact area enclosed between $y = x^2$ and $y = x + 2$.',
        solution:
          '1. Find intersections: $x^2 = x + 2 \\implies x^2 - x - 2 = 0 \\implies (x-2)(x+1) = 0$, so $x = -1$ and $x = 2$.\n2. At $x=0$, $x+2 = 2 > 0 = x^2$, so $y = x+2$ is on top.\n3. Area $= \\int_{-1}^2 (x + 2 - x^2)\\,dx = \\left[\\frac{x^2}{2} + 2x - \\frac{x^3}{3}\\right]_{-1}^2 = \\left(2 + 4 - \\frac{8}{3}\\right) - \\left(\\frac{1}{2} - 2 + \\frac{1}{3}\\right) = \\mathbf{4.5\\text{ sq units}}$.',
      },
      {
        id: 'math-appint-ex2',
        title: 'Deriving the Volume of a Cone via Revolution',
        problem: 'Revolve the line $y = \\frac{r}{h}x$ from $x = 0$ to $x = h$ around the $x$-axis to prove $V = \\frac{1}{3}\\pi r^2 h$.',
        solution:
          '$V = \\pi\\int_0^h \\left(\\frac{r}{h}x\\right)^2 dx = \\frac{\\pi r^2}{h^2}\\left[\\frac{x^3}{3}\\right]_0^h = \\frac{\\pi r^2}{h^2}\\cdot\\frac{h^3}{3} = \\mathbf{\\frac{1}{3}\\pi r^2 h}$.',
      },
      {
        id: 'math-appint-ex3',
        title: 'Exact Arc Length of $y = \\frac{2}{3}x^{3/2}$',
        problem: 'Find the arc length of $y = \\frac{2}{3}x^{3/2}$ from $x = 0$ to $x = 3$.',
        solution:
          '1. $\\frac{dy}{dx} = x^{1/2}$, so $1 + \\left(\\frac{dy}{dx}\\right)^2 = 1 + x$.\n2. $L = \\int_0^3 (1 + x)^{1/2}\\,dx = \\left[\\frac{2}{3}(1+x)^{3/2}\\right]_0^3 = \\frac{2}{3}(4^{3/2} - 1) = \\frac{2}{3}(8 - 1) = \\mathbf{\\frac{14}{3}\\text{ units}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-appint-q1',
        difficulty: 'Foundation',
        prompt: 'Find the total physical area between $y = \\sin x$ and the $x$-axis for $0 \\le x \\le 2\\pi$.',
        hint: 'Notice $\\sin x \\ge 0$ on $[0, \\pi]$ and $\\le 0$ on $[\\pi, 2\\pi]$, so double the $[0, \\pi]$ integral.',
        answer: '$A = 2\\int_0^\\pi \\sin x\\,dx = 2[-\\cos x]_0^\\pi = 2(1 - (-1)) = \\mathbf{4\\text{ sq units}}$.',
      },
      {
        id: 'math-appint-q2',
        difficulty: 'Standard',
        prompt: 'The region under $y = \\sqrt{x}$ from $x = 0$ to $x = 4$ is rotated $360^\\circ$ about the $x$-axis. Find the solid volume.',
        hint: 'Compute $\\pi \\int_0^4 (\\sqrt{x})^2\\,dx$.',
        answer: '$V = \\pi\\int_0^4 x\\,dx = \\pi\\left[\\frac{x^2}{2}\\right]_0^4 = \\mathbf{8\\pi\\text{ cubic units}}$.',
      },
      {
        id: 'math-appint-q3',
        difficulty: 'Standard',
        prompt: 'Find the volume generated when $y = x^2$ ($0 \\le y \\le 4$) is rotated about the **$y$-axis**.',
        hint: 'Express $x^2$ directly in terms of $y$ and integrate with respect to $y$.',
        answer: 'Since $x^2 = y$, $V_y = \\pi\\int_0^4 x^2\\,dy = \\pi\\int_0^4 y\\,dy = \\mathbf{8\\pi}$.',
      },
      {
        id: 'math-appint-q4',
        difficulty: 'Exam',
        prompt: 'Find the volume of the hollow solid formed by rotating the region between $y = x$ and $y = x^2$ ($0 \\le x \\le 1$) around the $x$-axis.',
        hint: 'On $[0, 1]$, $x \\ge x^2$, so use $\\pi\\int_0^1 (x^2 - (x^2)^2)\\,dx$.',
        answer: '$V = \\pi\\int_0^1 (x^2 - x^4)\\,dx = \\pi\\left[\\frac{x^3}{3} - \\frac{x^5}{5}\\right]_0^1 = \\pi\\left(\\frac{1}{3} - \\frac{1}{5}\\right) = \\mathbf{\\frac{2\\pi}{15}}$.',
      },
    ],
    quickRecap: [
      'Take top minus bottom curve for area; split across $x$-intercepts for true positive area.',
      'Solid of revolution around $x$-axis: $V = \\pi \\int_a^b y^2\\,dx$ (use $y_{\\text{outer}}^2 - y_{\\text{inner}}^2$ for washers).',
      'Around $y$-axis: $V = \\pi \\int_c^d x^2\\,dy$.',
      'Arc length: $L = \\int_a^b \\sqrt{1 + (dy/dx)^2}\\,dx$.',
    ],
  },

  'math-v-set-theory': {
    topicId: 'math-v-set-theory',
    overview:
      'Set Theory is the universal language of modern mathematics, databases, and probability. Whenever you filter search results, query an SQL table, or count students taking PCM vs PCB combinations, you are applying set operations and Venn diagrams.\n\nIn this topic you will learn set notation, Venn diagrams up to three sets, simplifying symbolic set expressions using algebraic laws (including De Morgan’s Laws), and solving survey cardinality problems.',
    sections: [
      {
        heading: '1. Core Set Operations & Venn Diagrams',
        explanation:
          'Inside a universal set $U$:\n- **Union ($A \\cup B$):** Elements in $A$ **OR** $B$ (or both).\n- **Intersection ($A \\cap B$):** Elements in **BOTH** $A$ and $B$.\n- **Complement ($A\'$ or $A^c$):** Everything in $U$ **NOT** in $A$.\n- **Difference ($A \\setminus B$ or $A - B$):** Elements in $A$ only, equal to **$A \\cap B\'$**.\n- **Symmetric Difference ($A \\triangle B$):** In $A$ or $B$ exclusively, $(A \\setminus B) \\cup (B \\setminus A)$.\n\nDisjoint sets satisfy $A \\cap B = \\emptyset$.',
      },
      {
        heading: '2. Laws of Set Algebra',
        explanation:
          'Just like numbers obey $a(b+c) = ab + ac$, sets obey exact algebraic laws so you can simplify messy expressions without drawing giant diagrams:\n- **Idempotent:** $A \\cup A = A$, $A \\cap A = A$\n- **Distributive:** $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$ and $A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$\n- **Absorption:** $A \\cup (A \\cap B) = A$ and $A \\cap (A \\cup B) = A$\n- **De Morgan’s Laws:** $(A \\cup B)\' = A\' \\cap B\'$ and $(A \\cap B)\' = A\' \\cup B\'$\n- **Difference identity:** $A \\setminus B = A \\cap B\'$',
        formula: "(A \\cup B)' = A' \\cap B', \\qquad (A \\cap B)' = A' \\cup B'",
        keyIdea: 'De Morgan flips the bracket: complement of a UNION becomes intersection of complements (and vice versa)!',
      },
      {
        heading: '3. Cardinality & The Inclusion–Exclusion Principle',
        explanation:
          'When counting elements $n(A)$, simply adding $n(A) + n(B)$ counts the overlap $A \\cap B$ *twice*, so subtract it once:\n\n$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$$\n\nFor **three sets** ($A, B, C$):\n$$n(A \\cup B \\cup C) = n(A)+n(B)+n(C) - n(A\\cap B) - n(A\\cap C) - n(B\\cap C) + n(A\\cap B\\cap C)$$',
        formula: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
        keyIdea: 'When filling a 3-circle Venn diagram by hand, ALWAYS fill the innermost triple overlap $n(A\\cap B\\cap C)$ FIRST and work outwards!',
      },
    ],
    commonMistakes: [
      'Distributing complement wrongly as $(A \\cup B)\' = A\' \\cup B\'$—De Morgan ALWAYS flips $\\cup \\leftrightarrow \\cap$.',
      'Putting the total $n(A \\cap B)$ inside the "only $A$ and $B$" slice of a 3-set Venn diagram instead of subtracting $n(A \\cap B \\cap C)$ first.',
      'Forgetting elements lying *outside* all circles inside $U$ ("neither") when computing $n(U)$.',
    ],
    workedExamples: [
      {
        id: 'math-set-ex1',
        title: 'Simplifying a Set Expression Algebraically',
        problem: 'Simplify $(A \\cup B) \\cap (A \\cup B\')$ and $(A \\setminus B) \\cup (A \\cap B)$.',
        solution:
          '1. Factor out $(A \\cup \\cdot)$ via Distributive Law:\n$$(A \\cup B) \\cap (A \\cup B\') = A \\cup (B \\cap B\') = A \\cup \\emptyset = \\mathbf{A}$$\n2. Rewrite difference: $(A \\cap B\') \\cup (A \\cap B) = A \\cap (B\' \\cup B) = A \\cap U = \\mathbf{A}$.',
      },
      {
        id: 'math-set-ex2',
        title: 'Two-Set Survey Cardinality',
        problem: 'Out of 100 Form V students, 65 study Mathematics, 50 study Physics, and 10 study neither. How many study BOTH Mathematics and Physics?',
        solution:
          '1. Number studying at least one: $n(M \\cup P) = 100 - 10 = 90$.\n2. $90 = 65 + 50 - n(M \\cap P) \\implies n(M \\cap P) = 115 - 90 = \\mathbf{25\\text{ students}}$.',
      },
      {
        id: 'math-set-ex3',
        title: 'Three-Set Inclusion–Exclusion',
        problem: 'In a class of 60 students: 30 take Chem ($C$), 28 take Bio ($B$), 25 take Geo ($G$), 12 take $C\\cap B$, 10 take $B\\cap G$, 8 take $C\\cap G$, and 5 take all three. How many take NONE of the three?',
        solution:
          '$n(C\\cup B\\cup G) = 30 + 28 + 25 - 12 - 10 - 8 + 5 = 83 - 30 + 5 = 58$.\nStudents taking none $= 60 - 58 = \\mathbf{2\\text{ students}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-set-q1',
        difficulty: 'Foundation',
        prompt: 'If $U = \\{1,2,3,4,5,6,7,8\\}$, $A = \\{2,4,6,8\\}$, and $B = \\{1,2,3,4\\}$, find $(A \\cup B)\'$ and $A \\setminus B$.',
        hint: 'List $A \\cup B$ first, then take elements in $U$ outside it.',
        answer: '$A \\cup B = \\{1,2,3,4,6,8\\} \\implies (A \\cup B)\' = \\mathbf{\\{5, 7\\}}$. $A \\setminus B = \\mathbf{\\{6, 8\\}}$.',
      },
      {
        id: 'math-set-q2',
        difficulty: 'Standard',
        prompt: 'Simplify $[A \\cap (A \\cup B)\'] \\cup B$ using the laws of set algebra.',
        hint: 'Apply De Morgan to $(A \\cup B)\'$ first.',
        answer: '$[A \\cap (A\' \\cap B\')] \\cup B = [(A \\cap A\') \\cap B\'] \\cup B = [\\emptyset \\cap B\'] \\cup B = \\emptyset \\cup B = \\mathbf{B}$.',
      },
      {
        id: 'math-set-q3',
        difficulty: 'Standard',
        prompt: 'Of 80 households surveyed, 52 own a radio ($R$), 38 own a smartphone ($S$), and 18 own BOTH. How many own *only* a smartphone?',
        hint: 'Compute $n(S \\setminus R) = n(S) - n(R \\cap S)$.',
        answer: '$n(S \\text{ only}) = 38 - 18 = \\mathbf{20\\text{ households}}$.',
      },
      {
        id: 'math-set-q4',
        difficulty: 'Exam',
        prompt: 'Use set laws to prove that $A \\setminus (B \\cup C) = (A \\setminus B) \\cap (A \\setminus C)$.',
        hint: 'Replace $X \\setminus Y$ with $X \\cap Y\'$ and apply De Morgan’s Law.',
        answer: 'LHS $= A \\cap (B \\cup C)\' = A \\cap (B\' \\cap C\') = (A \\cap A) \\cap (B\' \\cap C\') = (A \\cap B\') \\cap (A \\cap C\') = (A \\setminus B) \\cap (A \\setminus C) =$ RHS.',
      },
    ],
    quickRecap: [
      'Set difference $A \\setminus B = A \\cap B\'$ turns subtraction into pure intersection.',
      'De Morgan’s Laws: $(A \\cup B)\' = A\' \\cap B\'$ and $(A \\cap B)\' = A\' \\cup B\'$.',
      'Inclusion–Exclusion prevents double-counting overlapping elements.',
      'Always fill the innermost intersection of a 3-set Venn diagram first.',
    ],
  },

  'math-v-logic': {
    topicId: 'math-v-logic',
    overview:
      'Logic is the formal engine of reasoning, mathematical proofs, and digital circuit design. Every `if / else` statement in Python and every microprocessor inside your smartphone runs directly on the truth tables and logical laws in this chapter.\n\nIn this guide you will master propositions, connectives (especially the tricky implication $p \\to q$), truth tables, tautologies vs contradictions, argument validity testing, and **electrical switching networks** (series = AND, parallel = OR).',
    sections: [
      {
        heading: '1. Propositions & The Five Logical Connectives',
        explanation:
          'A **proposition** is a declarative sentence that is strictly either True (`T`/`1`) or False (`F`/`0`). Five connectives combine propositions $p, q$:\n- **Negation ($\\neg p$):** Opposite truth value.\n- **Conjunction ($p \\land q$, AND):** True **only** when both $p$ and $q$ are True.\n- **Disjunction ($p \\lor q$, OR):** False **only** when both $p$ and $q$ are False.\n- **Implication ($p \\to q$, "If $p$, then $q$"):** False **only** when $p$ is True and $q$ is False (a broken promise!). Note: **$p \\to q \\equiv \\neg p \\lor q$**.\n- **Biconditional ($p \\leftrightarrow q$, "if and only if"):** True when $p$ and $q$ match.',
        formula: 'p \\to q \\equiv \\neg p \\lor q \\equiv \\neg q \\to \\neg p \\text{ (Contrapositive)}',
        keyIdea: 'If the "if" part $p$ is False, $p \\to q$ is automatically True! Only "True implies False" makes $p \\to q$ False.',
      },
      {
        heading: '2. Converse, Inverse, Contrapositive & Laws of Logic',
        explanation:
          'Given $p \\to q$:\n- **Converse:** $q \\to p$ (NOT equivalent to $p \\to q$!)\n- **Inverse:** $\\neg p \\to \\neg q$ (NOT equivalent to $p \\to q$!)\n- **Contrapositive:** $\\neg q \\to \\neg p$ (**ALWAYS logically equivalent** to $p \\to q$!)\n\nA statement that is always True in every row is a **Tautology** ($T$); always False is a **Contradiction** ($F$). Use **Laws of Logic** (De Morgan $\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$, Distributive, Implication $p \\to q \\equiv \\neg p \\lor q$) to simplify propositions without building giant tables.',
      },
      {
        heading: '3. Testing Validity of Arguments',
        explanation:
          'An argument claims that Premises $P_1, P_2, \\dots, P_n$ lead to Conclusion $Q$. The argument is **Valid** if and only if:\n$$(P_1 \\land P_2 \\land \\dots \\land P_n) \\to Q$$\nis a **Tautology** (equivalently: there is NO row where all premises are True yet the conclusion is False!).\n\nClassic valid rules: **Modus Ponens** ($[p \\land (p \\to q)] \\to q$) and **Modus Tollens** ($[\\neg q \\land (p \\to q)] \\to \\neg p$).',
      },
      {
        heading: '4. Electrical Switching Networks',
        explanation:
          'Boolean logic translates 1-for-1 into physical electrical switches lighting a bulb:\n- **Switches in SERIES** (end-to-end on one wire) = **AND ($p \\land q$)** — both switches must close for current to flow.\n- **Switches in PARALLEL** (two separate branches) = **OR ($p \\lor q$)** — either switch closing lights the bulb.\n\nSimplifying a logical expression with Laws of Logic literally **reduces the number of physical switches** needed in a circuit—saving hardware cost!',
        keyIdea: 'Series = $\\land$ (AND); Parallel = $\\lor$ (OR); Opposite switch = $\\neg p$ (opens when $p$ closes).',
      },
    ],
    commonMistakes: [
      'Thinking $p \\to q$ is False when $p$ is False and $q$ is True—in classical logic, `F -> T` is **True**.',
      'Confusing the **Converse** ($q \\to p$) with the **Contrapositive** ($\\neg q \\to \\neg p$); only the Contrapositive is equivalent to $p \\to q$.',
      'Wiring OR as series and AND as parallel when drawing electrical switching networks (it is the reverse: Series = AND, Parallel = OR).',
    ],
    workedExamples: [
      {
        id: 'math-log-ex1',
        title: 'Simplifying $(p \\to q) \\land (p \\to \\neg q)$ Using Laws of Logic',
        problem: 'Simplify $(p \\to q) \\land (p \\to \\neg q)$ algebraically.',
        solution:
          '1. Rewrite implications: $(\\neg p \\lor q) \\land (\\neg p \\lor \\neg q)$.\n2. Factor $\\neg p \\lor$ (Distributive Law): $\\neg p \\lor (q \\land \\neg q)$.\n3. Complement Law ($q \\land \\neg q \\equiv F$): $\\neg p \\lor F \\equiv \\mathbf{\\neg p}$.',
      },
      {
        id: 'math-log-ex2',
        title: 'Testing Argument Validity',
        problem: 'Test validity: "If it rains ($r$), the ground is wet ($w$). The ground is NOT wet ($\\neg w$). Therefore it did NOT rain ($\\neg r$)."',
        solution:
          'Write $[(r \\to w) \\land \\neg w] \\to \\neg r$.\n- If $r = T, w = T$: $\\neg w = F$, so premises aren’t both True.\n- If $r = T, w = F$: $r \\to w = F$, premises aren’t both True.\n- If $r = F, w = F$: all premises True AND conclusion $\\neg r = T$.\nThere is NO row with True premises and False conclusion $\\implies$ **Valid argument** (Modus Tollens)!',
      },
      {
        id: 'math-log-ex3',
        title: 'Simplifying an Electrical Switching Network',
        problem: 'A circuit has switch $p$ in series with a parallel pair $(q \\text{ or } (\\neg p \\text{ and } q))$. Simplify the circuit so fewer switches are used.',
        solution:
          '1. Translate to logic: $p \\land [q \\lor (\\neg p \\land q)]$.\n2. Inside brackets, by Absorption ($q \\lor (\\neg p \\land q) \\equiv q$): $= p \\land q$.\n3. Replace the 4-switch circuit with just **two switches $p$ and $q$ in series**!',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-log-q1',
        difficulty: 'Foundation',
        prompt: 'Write the contrapositive of: "If a triangle is equilateral, then all its angles are $60^\\circ$."',
        hint: 'Swap and negate both clauses: $\\neg q \\to \\neg p$.',
        answer: '"If a triangle does **not** have all angles equal to $60^\\circ$, then it is **not** equilateral."',
      },
      {
        id: 'math-log-q2',
        difficulty: 'Standard',
        prompt: 'Construct a truth table check to simplify $\\neg(\\neg p \\lor q)$.',
        hint: 'Apply De Morgan’s Law and Double Negation.',
        answer: '$\\neg(\\neg p) \\land \\neg q \\equiv \\mathbf{p \\land \\neg q}$ (which is true *only* when $p=T$ and $q=F$—the exact negation of $p \\to q$!).',
      },
      {
        id: 'math-log-q3',
        difficulty: 'Standard',
        prompt: 'Write the Boolean expression for a switching circuit with two parallel branches: top branch has $p$ in series with $q$; bottom branch has $p$ in series with $\\neg r$. Simplify it.',
        hint: 'Parallel = $\\lor$, Series = $\\land$, then factor $p$ out.',
        answer: '$(p \\land q) \\lor (p \\land \\neg r) \\equiv \\mathbf{p \\land (q \\lor \\neg r)}$ (reduces 4 switches to 3).',
      },
      {
        id: 'math-log-q4',
        difficulty: 'Exam',
        prompt: 'Is the argument "If I study ($s$), I pass ($p$). I passed ($p$). Therefore I studied ($s$)" valid or a fallacy?',
        hint: 'Test the truth assignment $s = F, p = T$.',
        answer: 'When $s = F$ and $p = T$: $(s \\to p)$ is **True**, $p$ is **True**, yet the conclusion $s$ is **False**! Thus the argument is **INVALID** (Fallacy of Affirming the Consequent).',
      },
    ],
    quickRecap: [
      '$p \\to q$ is false ONLY when $p=T$ and $q=F$, and equals $\\neg p \\lor q$.',
      'The contrapositive $\\neg q \\to \\neg p$ is always logically equivalent to $p \\to q$.',
      'An argument is valid if true premises guarantee a true conclusion in every truth-table row.',
      'In switching networks, Series = AND ($\\land$) and Parallel = OR ($\\lor$).',
    ],
  },

  'math-v-algebra': {
    topicId: 'math-v-algebra',
    overview:
      'Advanced Algebra is the powerhouse unit of Form V (94 periods), bringing together seven foundational algebraic techniques used across calculus, computer science, and engineering. Here you move beyond solving simple quadratics to mastering polynomial root relationships, inequalities, $3\\times 3$ matrices, partial fractions, induction proofs, and binomial expansions for any fractional or negative exponent.\n\nEvery section below is packed with exact formulas and exam-ready shortcuts.',
    sections: [
      {
        heading: '1. Summation of Finite Series ($\\sum r, \\sum r^2, \\sum r^3$)',
        explanation:
          'Three standard summation identities let you sum complicated polynomial series in seconds:\n- $\\sum_{r=1}^n r = \\frac{n(n+1)}{2}$\n- $\\sum_{r=1}^n r^2 = \\frac{n(n+1)(2n+1)}{6}$\n- $\\sum_{r=1}^n r^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$\n\nExpand $\\sum r(r+2)$ into $\\sum r^2 + 2\\sum r$ before applying the rules!',
        formula: '\\sum_{r=1}^n r^2 = \\frac{n(n+1)(2n+1)}{6}, \\qquad \\sum_{r=1}^n r^3 = \\frac{n^2(n+1)^2}{4}',
      },
      {
        heading: '2. Roots of Equations (Vieta’s Formulae) & Inequalities',
        explanation:
          'For a cubic $a x^3 + b x^2 + c x + d = 0$ with roots $\\alpha, \\beta, \\gamma$:\n- $\\alpha + \\beta + \\gamma = -\\frac{b}{a}$\n- $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = \\frac{c}{a}$\n- $\\alpha\\beta\\gamma = -\\frac{d}{a}$\n\nFor **rational inequalities** like $\\frac{x-1}{x+2} > 3$: **NEVER multiply both sides by $(x+2)$** (its sign might be negative!). Bring $3$ to the left, combine into one fraction $\\frac{-2x - 7}{x + 2} > 0$, and test signs on a **sign table**!',
        keyIdea: 'Never cross-multiply an unknown denominator in an inequality—move everything to one side and use a sign chart!',
      },
      {
        heading: '3. $3\\times 3$ Matrices, Determinants & Cramer’s Rule',
        explanation:
          'A $3\\times 3$ matrix $A$ has a scalar **determinant** $\\det(A)$ (expand along row 1 with $+, -, +$ signs). If $\\det(A) \\neq 0$, $A$ is **non-singular** and has an inverse:\n\n$$A^{-1} = \\frac{1}{\\det(A)}\\,\\text{adj}(A)$$\n\nwhere the **adjugate** $\\text{adj}(A)$ is the **transpose** of the cofactor matrix! To solve $A\\mathbf{x} = \\mathbf{b}$, compute $\\mathbf{x} = A^{-1}\\mathbf{b}$ or use **Cramer’s Rule**: $x_i = \\frac{\\det(A_i)}{\\det(A)}$.',
        formula: 'A^{-1} = \\frac{1}{\\det(A)} C^T, \\qquad x_i = \\frac{\\det(A_i)}{\\det(A)}',
      },
      {
        heading: '4. Mathematical Induction & The Binomial Theorem',
        explanation:
          '**Mathematical Induction** proves statements $P(n)$ for all $n \\ge 1$ in three steps: (1) Prove Base Case $n=1$; (2) Assume $P(k)$ true; (3) Prove $P(k+1)$ follows from $P(k)$.\n\n**Binomial Theorem:**\n- Positive integer $n$: $(a+b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r$.\n- **Any rational/negative $n$:** $(1 + x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\frac{n(n-1)(n-2)}{3!}x^3 + \\dots$, valid strictly for **$|x| < 1$**!',
        formula: '(1+x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\dots \\quad (|x| < 1)',
      },
    ],
    commonMistakes: [
      'Multiplying both sides of $\\frac{x}{x-3} \\le 2$ by $(x-3)$, which silently flips or loses half the inequality when $x - 3 < 0$.',
      'Forgetting to **transpose** the cofactor matrix when computing $A^{-1} = \\frac{1}{|A|}\\text{adj}(A)$.',
      'Forgetting to factor out $a^n$ when expanding $(a + bx)^n$ for fractional $n$: write $a^n\\left(1 + \\frac{bx}{a}\\right)^n$, valid for $|x| < |a/b|$.',
    ],
    workedExamples: [
      {
        id: 'math-alg-ex1',
        title: 'Rational Inequality via Sign Chart',
        problem: 'Solve $\\frac{x + 1}{x - 2} \\ge 2$.',
        solution:
          '1. Bring $2$ left: $\\frac{x + 1 - 2(x - 2)}{x - 2} \\ge 0 \\implies \\frac{5 - x}{x - 2} \\ge 0$.\n2. Critical numbers: $x = 5$ (zero) and $x = 2$ (undefined).\n3. Test intervals: $x < 2$: $(+)/(-) < 0$; $2 < x < 5$: $(+)/(+) > 0$; $x > 5$: $(-)/(+) < 0$.\n4. Include $x=5$ (closed) and exclude $x=2$ (open): **$2 < x \\le 5$**.',
      },
      {
        id: 'math-alg-ex2',
        title: 'Vieta’s Formulae on a Cubic',
        problem: 'If $\\alpha, \\beta, \\gamma$ are roots of $2x^3 - 6x^2 + 5x - 4 = 0$, find $\\alpha^2 + \\beta^2 + \\gamma^2$.',
        solution:
          '1. $\\alpha + \\beta + \\gamma = -\\frac{-6}{2} = 3$; $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = \\frac{5}{2}$.\n2. Use identity: $\\alpha^2 + \\beta^2 + \\gamma^2 = (\\alpha+\\beta+\\gamma)^2 - 2(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha)$.\n3. $= 3^2 - 2\\left(\\frac{5}{2}\\right) = 9 - 5 = \\mathbf{4}$.',
      },
      {
        id: 'math-alg-ex3',
        title: 'Fractional Binomial Expansion',
        problem: 'Expand $(4 + x)^{-1/2}$ up to $x^2$ and state the range of $x$ for which it converges.',
        solution:
          '1. Factor out $4$: $(4+x)^{-1/2} = 4^{-1/2}\\left(1 + \\frac{x}{4}\\right)^{-1/2} = \\frac{1}{2}\\left(1 + \\frac{x}{4}\\right)^{-1/2}$.\n2. Expand with $n = -\\frac{1}{2}$: $\\frac{1}{2}\\left[1 + \\left(-\\frac{1}{2}\\right)\\left(\\frac{x}{4}\\right) + \\frac{(-1/2)(-3/2)}{2}\\left(\\frac{x}{4}\\right)^2 + \\dots\\right]$.\n3. Simplify: **$\\frac{1}{2} - \\frac{x}{16} + \\frac{3x^2}{256}$**, valid for $|\\frac{x}{4}| < 1 \\implies \\mathbf{|x| < 4}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-alg-q1',
        difficulty: 'Foundation',
        prompt: 'Compute $\\sum_{r=1}^{10} (3r^2 - 2r)$.',
        hint: 'Apply $\\sum r^2 = \\frac{n(n+1)(2n+1)}{6}$ and $\\sum r = \\frac{n(n+1)}{2}$ with $n = 10$.',
        answer: '$3\\left(\\frac{10\\cdot 11\\cdot 21}{6}\\right) - 2\\left(\\frac{10\\cdot 11}{2}\\right) = 3(385) - 2(55) = 1155 - 110 = \\mathbf{1045}$.',
      },
      {
        id: 'math-alg-q2',
        difficulty: 'Standard',
        prompt: 'Find the coefficient of $x^3$ in the expansion of $(2 - 3x)^5$.',
        hint: 'Use general term $\\binom{5}{3}(2)^2(-3x)^3$.',
        answer: '$10 \\times 4 \\times (-27) x^3 = \\mathbf{-1080\\,x^3}$, so coefficient is **$-1080$**.',
      },
      {
        id: 'math-alg-q3',
        difficulty: 'Standard',
        prompt: 'Find the determinant of $A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 3 & 1 \\\\ 1 & 0 & 2 \\end{pmatrix}$ and state whether $A^{-1}$ exists.',
        hint: 'Expand along Row 1: $+2\\det\\begin{pmatrix}3&1\\\\0&2\\end{pmatrix} - 1\\det\\begin{pmatrix}0&1\\\\1&2\\end{pmatrix} + 0$.',
        answer: '$\\det(A) = 2(6 - 0) - 1(0 - 1) = 12 + 1 = \\mathbf{13} \\neq 0$, so **$A^{-1}$ exists**.',
      },
      {
        id: 'math-alg-q4',
        difficulty: 'Exam',
        prompt: 'Prove by mathematical induction that $7^n - 1$ is divisible by $6$ for every integer $n \\ge 1$.',
        hint: 'Write $7^{k+1} - 1 = 7(7^k - 1) + 6$.',
        answer: 'Base $n=1$: $7^1 - 1 = 6$, divisible by $6$. Assume $7^k - 1 = 6m$. Then $7^{k+1} - 1 = 7(6m + 1) - 1 = 42m + 6 = 6(7m + 1)$, which is divisible by $6$. Proven!',
      },
    ],
    quickRecap: [
      'Learn $\\sum r, \\sum r^2, \\sum r^3$ and Vieta’s sum/product root relations.',
      'Solve rational inequalities by bringing everything to one side and using a sign table.',
      '$A^{-1} = \\frac{1}{\\det A}\\,\\text{adj}(A)$ exists iff $\\det(A) \\neq 0$.',
      'General Binomial $(1+x)^n$ is valid ONLY when $|x| < 1$.',
    ],
  },

  'math-v-project': {
    topicId: 'math-v-project',
    overview:
      'In Form V, Mathematics shifts from solving textbook questions to tackling a real-world community problem using mathematical modelling. According to the TIE syllabus, this research project begins in Form V (problem identification, literature review, and mathematical formulation) and finishes in Form VI (carrying 7% of your Continuous Assessment).\n\nThis guide walks you through choosing a strong local project topic, turning real-life observations into equations, collecting clean data, and avoiding weak descriptive-only proposals.',
    sections: [
      {
        heading: '1. What Makes a Strong A-Level Mathematics Project?',
        explanation:
          'A project is **NOT** a history essay about a mathematician! A high-scoring TIE project picks a measurable local problem and solves or predicts it using A-Level mathematics:\n- **Water tank or solar geometry:** Optimising material cost vs volume (Differentiation).\n- **Local bus, crop, or clinic supply transport:** Minimising cost across depots (Linear Programming).\n- **Crop price or rainfall trend modelling:** Fitting curves & measuring dispersion (Statistics / Regression).\n- **Population or disease spread:** Differential growth models (Exponentials / ODEs).',
        keyIdea: 'Pick a topic where you can personally measure numbers, build an equation, and compare predictions against reality!',
      },
      {
        heading: '2. The Four Stages of Form V Project Initiation',
        explanation:
          '1. **Title & Problem Statement:** State *what* you want to optimise, predict, or test in 1–2 sharp sentences.\n2. **Mathematical Objectives:** Name the exact tools (e.g., "use derivatives to minimise sheet-metal area" or "formulate a $2\\times 3$ transportation model").\n3. **Assumptions & Variables:** Clearly define symbols with SI/local units ($r$ in $\\text{cm}$, cost in TZS).\n4. **Data Collection Plan:** Design a neat table or short survey before visiting a market, workshop, or school lab.',
      },
      {
        heading: '3. Writing Mathematical Assumptions Explicitly',
        explanation:
          'Real-world systems are messy, so every model makes **simplifying assumptions** (for example: "water flow rate is steady," "unit transport cost is linear with distance," or "wall thickness is negligible"). Stating assumptions clearly shows mathematical maturity—and in Form VI gives you an instant, honest "Limitations & Refinements" section!',
      },
      {
        heading: '4. Checking Model Plausibility Early',
        explanation:
          'Before collecting 50 data rows, run a quick **sanity check** on 2–3 numbers in the 2D Plotter or CAS Studio: do your equations give positive dimensions, realistic TZS costs, and sensible slopes? Early checks prevent weeks of wasted work.',
      },
    ],
    commonMistakes: [
      'Choosing a vague survey topic ("Attitudes toward Mathematics in School X") with zero equations, calculus, or optimization.',
      'Inventing fake field data instead of recording honest measurements—even small genuine datasets score higher and reveal real insights.',
      'Forgetting units on variables ($x$ without saying whether it is metres, kilograms, or bags).',
    ],
    workedExamples: [
      {
        id: 'math-projv-ex1',
        title: 'Framing a Community Water-Tank Optimisation Problem',
        problem: 'A school wants an open-top cylindrical metal water tank holding $10{,}000\\,\\text{L}$ ($10\\,\\text{m}^3$). Write the Form V model.',
        solution:
          '1. **Variables:** Radius $r$ (m), height $h$ (m).\n2. **Constraint:** $\\pi r^2 h = 10 \\implies h = \\frac{10}{\\pi r^2}$.\n3. **Objective (Metal Sheet Area, open top):** $A(r) = \\pi r^2 + 2\\pi r h = \\pi r^2 + \\frac{20}{r}$.\n4. **Plan:** Differentiate $A(r)$, find optimal $r = (10/\\pi)^{1/3} \\approx 1.47\\,\\text{m}$, and compare metal cost against standard commercial tank dimensions.',
      },
      {
        id: 'math-projv-ex2',
        title: 'Designing a Data Table for School Tuckshop Profit Modelling',
        problem: 'How should you collect data to model profit vs price for mandazi or exercise books?',
        solution:
          'Record across 5–10 price/quantity points: Unit Cost ($c$), Selling Price ($p$), Daily Demand ($q$), Revenue ($R = p\\cdot q$), and Profit ($P = (p-c)q$). Plot $(p, q)$ to fit a linear demand curve $q(p) = m p + k$, turning Profit into a quadratic $P(p)$ you can maximise!',
      },
      {
        id: 'math-projv-ex3',
        title: 'Stating Honest Modelling Assumptions',
        problem: 'List three valid simplifying assumptions for a local maize transportation LP project.',
        solution:
          '1. Shipping price per sack is constant between each farm-market pair (no bulk discount jumps).\n2. All sacks have uniform $100\\,\\text{kg}$ weight.\n3. Road closures and fuel price fluctuations remain unchanged during the harvest week.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-projv-q1',
        difficulty: 'Foundation',
        prompt: 'Which topic is better for a TIE Form V Mathematics project: (A) "History of Pythagoras" or (B) "Minimising Cardboard Area for a $1\\,\\text{L}$ Juice Box"? Why?',
        hint: 'Check which one lets you define variables, build equations, and solve an optimisation problem.',
        answer: '**(B)** is far better because it models a measurable real-world design using volume constraints ($xyz = 1000\\,\\text{cm}^3$) and calculus/algebra optimisation.',
      },
      {
        id: 'math-projv-q2',
        difficulty: 'Standard',
        prompt: 'A student proposes modelling school borehole water height $h(t)$ over dry-season weeks. Name two mathematical topics from Form V that apply directly.',
        hint: 'Think about rate of depletion $\\frac{dh}{dt}$ and volume vs height curves.',
        answer: '**Functions** (linear/exponential decay fitting) and **Applications of Differentiation** (related rates connecting $\\frac{dV}{dt}$ to $\\frac{dh}{dt}$).',
      },
      {
        id: 'math-projv-q3',
        difficulty: 'Standard',
        prompt: 'For the open-top $10\\,\\text{m}^3$ tank $A(r) = \\pi r^2 + \\frac{20}{r}$, verify by second derivative that $r = (10/\\pi)^{1/3}$ is a minimum.',
        hint: 'Compute $A\'(r)$ and $A\'\'(r)$ and check the sign of $A\'\'(r)$ for $r > 0$.',
        answer: '$A\'(r) = 2\\pi r - 20r^{-2} = 0 \\implies r^3 = \\frac{10}{\\pi}$. $A\'\'(r) = 2\\pi + 40r^{-3} > 0$ for all $r > 0$, confirming a strict minimum.',
      },
      {
        id: 'math-projv-q4',
        difficulty: 'Exam',
        prompt: 'Identify one realistic constraint missing from a purely geometric container-optimisation model and explain how you would address it in your report.',
        hint: 'Think about standard sheet-metal widths, welded seams, or stability against tipping.',
        answer: 'Real steel sheets come in fixed widths (leaving scrap offcuts) and welded seams require extra overlap allowance; address this by adding a fixed 5% seam margin or testing discrete standard sheet sizes.',
      },
    ],
    quickRecap: [
      'A Form V Math project solves a concrete local problem with explicit equations and real data.',
      'Define variables, units, constraints, and objectives clearly in the initiation proposal.',
      'State simplifying assumptions honestly—they form the base for Form VI evaluation.',
      'Test preliminary equations early using graphing and symbolic calculation tools.',
    ],
  },
};
