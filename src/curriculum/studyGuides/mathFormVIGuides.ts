import type { TopicStudyGuide } from './types';

export const MATH_FORM_VI_GUIDES: Record<string, TopicStudyGuide> = {
  'math-vi-hyperbolic': {
    topicId: 'math-vi-hyperbolic',
    overview:
      'Hang a heavy power cable or chain between two poles and the graceful curve it makes is NOT a parabola—it is a **catenary**, described by the hyperbolic cosine $\\cosh x$. Hyperbolic functions are twins of $\\cos$ and $\\sin$ built from real exponentials $e^x$ and $e^{-x}$ rather than circles.\n\nIn this guide you will master exponential definitions of $\\sinh x, \\cosh x, \\tanh x$, **Osborn’s Rule** for converting trig identities instantly, logarithmic forms of inverse hyperbolic functions, Maclaurin series, and hyperbolic calculus.',
    sections: [
      {
        heading: '1. Definitions, Graphs & Exponential Identities',
        explanation:
          'Split $e^x$ into its **even** and **odd** parts to define the two core hyperbolic functions:\n- $\\cosh x = \\frac{e^x + e^{-x}}{2}$ (always $\\ge 1$, symmetric $U$-shape, $\\cosh 0 = 1$)\n- $\\sinh x = \\frac{e^x - e^{-x}}{2}$ (passes through $(0, 0)$, grows like $\\frac{1}{2}e^x$)\n- $\\tanh x = \\frac{\\sinh x}{\\cosh x} = \\frac{e^x - e^{-x}}{e^x + e^{-x}}$ (strictly between $-1$ and $+1$)\n\nUnlike $\\cos^2 x + \\sin^2 x = 1$ on the unit circle, $( \\cosh t, \\sinh t )$ lies on the **unit hyperbola** $x^2 - y^2 = 1$, giving:\n$$\\cosh^2 x - \\sinh^2 x = 1$$',
        formula: '\\cosh x = \\frac{e^x + e^{-x}}{2}, \\quad \\sinh x = \\frac{e^x - e^{-x}}{2}, \\quad \\cosh^2 x - \\sinh^2 x = 1',
      },
      {
        heading: '2. Osborn’s Rule (Instant Hyperbolic Identities)',
        explanation:
          '**Osborn’s Rule** converts *any* trigonometric identity into its hyperbolic twin in two steps:\n1. Replace $\\sin \\to \\sinh$, $\\cos \\to \\cosh$, $\\tan \\to \\tanh$.\n2. **Flip the sign** of every product (or implied product, like $\\tan^2$ or $\\sin^2$) of **two sines**!\n\n### Examples\n- $\\cos^2 x + \\sin^2 x = 1 \\implies \\cosh^2 x - \\sinh^2 x = 1$\n- $\\cos(2x) = \\cos^2 x - \\sin^2 x \\implies \\cosh(2x) = \\cosh^2 x + \\sinh^2 x = 2\\cosh^2 x - 1$\n- $\\sin(2x) = 2\\sin x\\cos x \\implies \\sinh(2x) = 2\\sinh x\\cosh x$ (only one $\\sin$, no sign flip!)',
        keyIdea: 'In Osborn’s Rule, negate every $\\sinh \\cdot \\sinh$ (or $\\sinh^2$ or $\\tanh^2 = \\sinh^2/\\cosh^2$) term!',
      },
      {
        heading: '3. Inverse Hyperbolic Functions & Logarithmic Forms',
        explanation:
          'Because hyperbolic functions are built from $e^x$, solving $y = \\sinh x$ for $x$ yields exact **natural logarithms** (which calculators and integration tables use directly!):\n- $\\operatorname{arsinh} x = \\ln\\left(x + \\sqrt{x^2 + 1}\\right)$ for all $x \\in \\mathbb{R}$\n- $\\operatorname{arcosh} x = \\ln\\left(x + \\sqrt{x^2 - 1}\\right)$ for $x \\ge 1$\n- $\\operatorname{artanh} x = \\frac{1}{2}\\ln\\left(\\frac{1 + x}{1 - x}\\right)$ for $|x| < 1$',
        formula: '\\operatorname{arsinh} x = \\ln\\left(x + \\sqrt{x^2 + 1}\\right), \\qquad \\operatorname{arcosh} x = \\ln\\left(x + \\sqrt{x^2 - 1}\\right)',
      },
      {
        heading: '4. Series & Calculus of Hyperbolic Functions',
        explanation:
          '- **Maclaurin Series:** Same as $\\cos x$ and $\\sin x$ but **all signs are `+`**!\n  - $\\cosh x = 1 + \\frac{x^2}{2!} + \\frac{x^4}{4!} + \\dots$\n  - $\\sinh x = x + \\frac{x^3}{3!} + \\frac{x^5}{5!} + \\dots$\n- **Derivatives (Notice NO minus sign on $\\cosh\'$!):**\n  - $\\frac{d}{dx}(\\sinh x) = \\cosh x$, $\\quad \\frac{d}{dx}(\\cosh x) = +\\sinh x$, $\\quad \\frac{d}{dx}(\\tanh x) = \\operatorname{sech}^2 x$\n  - $\\frac{d}{dx}(\\operatorname{arsinh} x) = \\frac{1}{\\sqrt{x^2 + 1}}$, $\\quad \\frac{d}{dx}(\\operatorname{arcosh} x) = \\frac{1}{\\sqrt{x^2 - 1}}$',
        keyIdea: 'Integrating $\\frac{1}{\\sqrt{x^2 + a^2}}$ gives $\\operatorname{arsinh}(x/a) + C$, while $\\frac{1}{\\sqrt{x^2 - a^2}}$ gives $\\operatorname{arcosh}(x/a) + C$!',
      },
    ],
    commonMistakes: [
      'Putting a minus sign on $\\frac{d}{dx}(\\cosh x)$—unlike $\\cos x$, $\\frac{d}{dx}(\\cosh x) = +\\sinh x$!',
      'Forgetting to flip the sign on $\\tanh^2 x = \\frac{\\sinh^2 x}{\\cosh^2 x}$ when applying Osborn’s Rule: $1 - \\tanh^2 x = \\operatorname{sech}^2 x$.',
      'Keeping the negative root $x - \\sqrt{x^2 + 1}$ in $\\operatorname{arsinh} x$; since $\\sqrt{x^2+1} > |x|$, $x - \\sqrt{x^2+1} < 0$, which breaks $\\ln(\\cdot)$.',
    ],
    workedExamples: [
      {
        id: 'math-hyp-ex1',
        title: 'Solving $2\\cosh(2x) - 5\\sinh x = 4$',
        problem: 'Find all real solutions of $2\\cosh(2x) - 5\\sinh x = 4$.',
        solution:
          '1. Use $\\cosh(2x) = 1 + 2\\sinh^2 x$ (Osborn on $\\cos 2x = 1 - 2\\sin^2 x$):\n   $2(1 + 2\\sinh^2 x) - 5\\sinh x = 4 \\implies 4\\sinh^2 x - 5\\sinh x - 2 = 0$? Wait—let’s check factoring or quadratic formula: $\\sinh x = \\frac{5 \\pm \\sqrt{25 + 32}}{8} = \\frac{5 \\pm \\sqrt{57}}{8}$.\n2. Apply logarithmic inverse: $x = \\ln\\left(u + \\sqrt{u^2 + 1}\\right)$ for each root $u_1, u_2$.',
      },
      {
        id: 'math-hyp-ex2',
        title: 'Deriving $\\operatorname{arcosh} x$ in Logarithmic Form',
        problem: 'Prove that for $x \\ge 1$, $\\operatorname{arcosh} x = \\ln(x + \\sqrt{x^2 - 1})$.',
        solution:
          '1. Let $y = \\operatorname{arcosh} x$ ($y \\ge 0$), so $x = \\frac{e^y + e^{-y}}{2}$.\n2. Multiply by $2e^y$: $e^{2y} - 2x e^y + 1 = 0$.\n3. Quadratic formula for $e^y$: $e^y = \\frac{2x \\pm \\sqrt{4x^2 - 4}}{2} = x \\pm \\sqrt{x^2 - 1}$.\n4. Since $y \\ge 0$, $e^y \\ge 1$, select the `+` root: $y = \\mathbf{\\ln(x + \\sqrt{x^2 - 1})}$.',
      },
      {
        id: 'math-hyp-ex3',
        title: 'Hyperbolic Substitution Integral',
        problem: 'Evaluate $\\int_0^3 \\frac{1}{\\sqrt{x^2 + 16}}\\,dx$ cleanly.',
        solution:
          'Substitute $x = 4\\sinh u \\implies dx = 4\\cosh u\\,du$ and $\\sqrt{x^2 + 16} = 4\\cosh u$.\nThe $4\\cosh u$ cancels completely! Thus $\\int \\frac{4\\cosh u}{4\\cosh u}\\,du = u = \\operatorname{arsinh}\\left(\\frac{x}{4}\\right)$.\nAt $x=3$: $\\operatorname{arsinh}(3/4) = \\ln\\left(\\frac{3}{4} + \\frac{5}{4}\\right) = \\mathbf{\\ln 2}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-hyp-q1',
        difficulty: 'Foundation',
        prompt: 'Evaluate $\\cosh(\\ln 3)$ and $\\sinh(\\ln 3)$ in exact fraction form.',
        hint: 'Substitute $e^{\\ln 3} = 3$ and $e^{-\\ln 3} = 1/3$ into the definitions.',
        answer: '$\\cosh(\\ln 3) = \\frac{3 + 1/3}{2} = \\mathbf{\\frac{5}{3}}$; $\\sinh(\\ln 3) = \\frac{3 - 1/3}{2} = \\mathbf{\\frac{4}{3}}$. (Notice $(5/3)^2 - (4/3)^2 = 1$!)',
      },
      {
        id: 'math-hyp-q2',
        difficulty: 'Standard',
        prompt: 'Solve $3\\sinh x + 4\\cosh x = 5$ in exact $\\ln$ form.',
        hint: 'Replace $\\sinh x$ and $\\cosh x$ with exponentials and multiply through by $2e^x$.',
        answer: '$\\frac{3(e^x - e^{-x})}{2} + \\frac{4(e^x + e^{-x})}{2} = 5 \\implies 7e^x + e^{-x} = 10 \\implies 7e^{2x} - 10e^x + 1 = 0$, giving $e^x = \\frac{5 \\pm 3\\sqrt{2}}{7}$, so **$x = \\ln\\left(\\frac{5 \\pm 3\\sqrt{2}}{7}\\right)$**.',
      },
      {
        id: 'math-hyp-q3',
        difficulty: 'Standard',
        prompt: 'Differentiate $y = \\operatorname{arsinh}(3x)$ and simplify.',
        hint: 'Use Chain Rule with $\\frac{d}{du}(\\operatorname{arsinh} u) = \\frac{1}{\\sqrt{u^2+1}}$.',
        answer: '$\\frac{dy}{dx} = \\mathbf{\\frac{3}{\\sqrt{9x^2 + 1}}}$.',
      },
      {
        id: 'math-hyp-q4',
        difficulty: 'Exam',
        prompt: 'Write the hyperbolic identity corresponding to $\\tan(A + B) = \\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B}$ and prove it from $\\sinh(A+B)/\\cosh(A+B)$.',
        hint: 'By Osborn’s Rule, $\\tan A\\tan B$ is a product of two sines over two cosines, so its sign flips to `+`.',
        answer: '$\\tanh(A+B) = \\frac{\\tanh A + \\tanh B}{1 + \\tanh A\\tanh B}$. Proof: divide $\\sinh A\\cosh B + \\cosh A\\sinh B$ over $\\cosh A\\cosh B + \\sinh A\\sinh B$ top and bottom by $\\cosh A\\cosh B$.',
      },
    ],
    quickRecap: [
      '$\\cosh x = \\frac{e^x + e^{-x}}{2}$ and $\\sinh x = \\frac{e^x - e^{-x}}{2}$ satisfy $\\cosh^2 x - \\sinh^2 x = 1$.',
      'Osborn’s Rule flips the sign of every $\\sinh\\cdot\\sinh$ product in trig identities.',
      '$\\frac{d}{dx}(\\cosh x) = +\\sinh x$ and $\\frac{d}{dx}(\\sinh x) = \\cosh x$.',
      'Inverse hyperbolic functions simplify directly to natural logarithms.',
    ],
  },

  'math-vi-probability': {
    topicId: 'math-vi-probability',
    overview:
      'Probability is the rigorous science of uncertainty—how insurance companies price risk, how meteorologists forecast rain, and how A/B testing validates medical vaccines. Form VI Probability combines **Combinatorics** (counting permutations & combinations cleanly) with **Conditional Probability / Bayes’ Theorem** and the three pillar distributions: **Binomial**, **Poisson**, and **Normal**.\n\nEvery formula below includes plain-language rules telling you *when* to pick each distribution.',
    sections: [
      {
        heading: '1. Permutations ($^nP_r$) vs Combinations ($^nC_r$)',
        explanation:
          '- **Fundamental Counting Principle:** If Step 1 has $m$ ways and Step 2 has $n$ ways, together there are $m \\times n$ ways.\n- **Permutations ($^nP_r = \\frac{n!}{(n-r)!}$):** **Order matters** (e.g. passwords, 1st/2nd/3rd race medals). With repeated identical items (e.g., `STATISTICS`): divide by $k_1!\\,k_2!\\dots$. Around a circular table: **$(n-1)!$**.\n- **Combinations ($^nC_r = \\binom{n}{r} = \\frac{n!}{r!(n-r)!}$):** **Order does NOT matter** (e.g. choosing a 4-person committee).',
        formula: '{^nP_r} = \\frac{n!}{(n-r)!}, \\qquad \\binom{n}{r} = \\frac{n!}{r!(n-r)!}',
        keyIdea: 'Ask first: "If I swap A and B, is it a different outcome?" Yes -> Permutation; No -> Combination.',
      },
      {
        heading: '2. Conditional Probability, Independence & Bayes’ Theorem',
        explanation:
          '- **Addition Rule:** $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.\n- **Conditional Probability ($A$ given $B$ already happened):**\n$$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$$\n- **Independence:** $A$ and $B$ are independent iff **$P(A \\cap B) = P(A)\\cdot P(B)$** (equivalently $P(A\\mid B) = P(A)$).\n- **Bayes’ Theorem** reverses conditional trees to update beliefs after new evidence $B$:\n$$P(A \\mid B) = \\frac{P(B \\mid A)\\,P(A)}{P(B \\mid A)P(A) + P(B \\mid A\')P(A\')}$$',
      },
      {
        heading: '3. Binomial & Poisson Discrete Distributions',
        explanation:
          '- **Binomial $X \\sim B(n, p)$:** Fixed number $n$ of independent pass/fail trials, each with probability $p$.\n  $$P(X = k) = \\binom{n}{k} p^k (1 - p)^{n-k}, \\quad \\mu = np, \\quad \\sigma^2 = np(1-p)$$\n- **Poisson $X \\sim \\text{Po}(\\lambda)$:** Rare events occurring randomly at average rate $\\lambda$ per interval (calls/min, typos/page).\n  $$P(X = k) = \\frac{e^{-\\lambda} \\lambda^k}{k!}, \\quad \\mu = \\lambda, \\quad \\sigma^2 = \\lambda$$\n\n**Approximation Rule:** When $n$ is large ($\\ge 50$) and $p$ is tiny ($np < 5$), $B(n, p) \\approx \\text{Po}(np)$!',
        formula: 'B(n,p):\\; P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k} \\qquad \\text{Po}(\\lambda):\\; P(X=k)=\\frac{e^{-\\lambda}\\lambda^k}{k!}',
      },
      {
        heading: '4. The Normal Distribution $N(\\mu, \\sigma^2)$ & Continuity Correction',
        explanation:
          'Heights, exam scores, and measurement errors follow the symmetric bell curve $X \\sim N(\\mu, \\sigma^2)$. Standardise any value $x$ into a **$z$-score** (number of standard deviations above the mean):\n\n$$Z = \\frac{X - \\mu}{\\sigma} \\sim N(0, 1)$$\n\nAbout **68%** lies within $\\pm 1\\sigma$, **95%** within $\\pm 2\\sigma$, and **99.7%** within $\\pm 3\\sigma$. When approximating discrete Binomial $B(n, p)$ with Normal $N(np, npq)$ (valid when $np > 5, nq > 5$), apply a **$\\pm 0.5$ Continuity Correction** (e.g. $P(X \\le 10) \\to P(Y < 10.5)$)!',
        keyIdea: 'Always sketch the bell curve and shade left/right before reading the standard normal $Z$-table!',
      },
    ],
    commonMistakes: [
      'Confusing **mutually exclusive** ($P(A \\cap B) = 0$) with **independent** ($P(A \\cap B) = P(A)P(B)$)—non-empty mutually exclusive events are actually *maximally dependent*!',
      'Using **Normal variance $\\sigma^2$** directly in the denominator of $Z = \\frac{X - \\mu}{\\sigma}$ instead of taking the square root $\\sigma$ first (e.g. $N(50, 16)$ has $\\sigma = 4$, NOT $16$!).',
      'Forgetting the $\\pm 0.5$ continuity correction when using Normal to approximate Binomial.',
    ],
    workedExamples: [
      {
        id: 'math-prob-ex1',
        title: 'Committee Selection with Restrictions',
        problem: 'From 5 girls and 4 boys, how many 4-member committees include *at least* 2 girls?',
        solution:
          'Add valid cases (2G+2B, 3G+1B, 4G+0B):\n- 2G, 2B: $\\binom{5}{2}\\binom{4}{2} = 10 \\times 6 = 60$\n- 3G, 1B: $\\binom{5}{3}\\binom{4}{1} = 10 \\times 4 = 40$\n- 4G, 0B: $\\binom{5}{4}\\binom{4}{0} = 5 \\times 1 = 5$\nTotal $= 60 + 40 + 5 = \\mathbf{105\\text{ committees}}$.',
      },
      {
        id: 'math-prob-ex2',
        title: 'Bayes’ Theorem: Medical Screening',
        problem: '1% of people have a disease ($D$). A test gives positive ($+$) for 98% of sick people and 4% false-positive for healthy people. If you test $+$, what is $P(D \\mid +)$?',
        solution:
          '1. $P(+) = P(+\\mid D)P(D) + P(+\\mid D\')P(D\') = (0.98)(0.01) + (0.04)(0.99) = 0.0098 + 0.0396 = 0.0494$.\n2. $P(D \\mid +) = \\frac{0.0098}{0.0494} \\approx \\mathbf{0.1984}$ (only ~19.8% despite 98% sensitivity, because the disease is rare!).',
      },
      {
        id: 'math-prob-ex3',
        title: 'Normal Standardisation',
        problem: 'Test scores follow $X \\sim N(64, 8^2)$. What fraction of students score above $76$?',
        solution:
          '1. Compute $Z = \\frac{76 - 64}{8} = 1.50$.\n2. From standard normal table, $P(Z \\le 1.50) \\approx 0.9332$.\n3. $P(X > 76) = 1 - 0.9332 = \\mathbf{0.0668}$ (**6.68%**).',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-prob-q1',
        difficulty: 'Foundation',
        prompt: 'In how many distinct ways can the letters of the word `DODOMA` be arranged?',
        hint: '6 total letters with repeated `D` (2) and `O` (2).',
        answer: '$\\frac{6!}{2!\\,2!} = \\frac{720}{4} = \\mathbf{180\\text{ ways}}$.',
      },
      {
        id: 'math-prob-q2',
        difficulty: 'Standard',
        prompt: 'A coin with $P(\\text{Head}) = 0.6$ is tossed 5 times. Find the probability of getting exactly 3 Heads.',
        hint: 'Apply $X \\sim B(5, 0.6)$ formula.',
        answer: '$\\binom{5}{3}(0.6)^3(0.4)^2 = 10(0.216)(0.16) = \\mathbf{0.3456}$.',
      },
      {
        id: 'math-prob-q3',
        difficulty: 'Standard',
        prompt: 'A helpdesk receives on average $\\lambda = 2.5$ calls per hour. Find the probability of receiving *at least 1* call in a randomly chosen hour.',
        hint: 'Use the complement: $P(X \\ge 1) = 1 - P(X = 0)$ with Poisson.',
        answer: '$P(X=0) = e^{-2.5}\\frac{2.5^0}{0!} = e^{-2.5} \\approx 0.0821$. So $P(X \\ge 1) = 1 - 0.0821 = \\mathbf{0.9179}$.',
      },
      {
        id: 'math-prob-q4',
        difficulty: 'Exam',
        prompt: 'Given $P(A) = 0.5$, $P(B) = 0.4$, and $P(A \\cup B) = 0.7$, find $P(A \\mid B)$ and determine whether $A$ and $B$ are independent.',
        hint: 'First find $P(A \\cap B)$ from the addition rule, then check $P(A\\cap B) \\stackrel{?}{=} P(A)P(B)$.',
        answer: '$P(A\\cap B) = 0.5 + 0.4 - 0.7 = 0.2$. Then $P(A\\mid B) = \\frac{0.2}{0.4} = \\mathbf{0.5}$. Since $P(A\\cap B) = 0.2 = (0.5)(0.4) = P(A)P(B)$, $A$ and $B$ **are independent**.',
      },
    ],
    quickRecap: [
      'Permutations count ordered arrangements; Combinations count unordered selections.',
      'Independent events satisfy $P(A \\cap B) = P(A)P(B)$; Bayes’ theorem inverts conditional probabilities.',
      'Binomial models fixed $n$ independent trials; Poisson models rare events at average rate $\\lambda$.',
      'Standardise Normal $N(\\mu, \\sigma^2)$ via $Z = (X - \\mu)/\\sigma$ (watch variance $\\sigma^2$ vs SD $\\sigma$!).',
    ],
  },

  'math-vi-random-variables': {
    topicId: 'math-vi-random-variables',
    overview:
      'A random variable $X$ translates outcomes of a random experiment into numbers—such as the payout of an insurance policy, the lifetime of a solar battery, or the number of faulty bulbs in a crate. Moving from Form VI Probability into Random Variables formalises **Probability Mass Functions (PMF)** for discrete values, **Probability Density Functions (PDF)** for continuous ranges, **Cumulative Distribution Functions (CDF)**, **Expectation $E(X)$**, and **Variance $\\text{Var}(X)$**.',
    sections: [
      {
        heading: '1. Discrete Random Variables (PMF & CDF)',
        explanation:
          'A **discrete random variable** takes countable values $x_1, x_2, \\dots$ with probabilities $p_i = P(X = x_i)$. Every valid PMF obeys two ironclad laws:\n1. $0 \\le p_i \\le 1$ for every $i$.\n2. **$\\sum p_i = 1$** (total probability equals 100%!).\n\nThe **Cumulative Distribution Function** accumulates probability up to $x$: $F(x) = P(X \\le x) = \\sum_{x_i \\le x} p_i$.',
      },
      {
        heading: '2. Continuous Random Variables (PDF & Area = 1)',
        explanation:
          'For continuous measurements (height, time, voltage), probability at an exact point is zero ($P(X = c) = 0$); probability is the **area under the density curve $f(x)$**:\n\n$$P(a \\le X \\le b) = \\int_a^b f(x)\\,dx, \\qquad \\text{with } f(x) \\ge 0 \\text{ and } \\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$$\n\nThe CDF is $F(x) = \\int_{-\\infty}^x f(t)\\,dt$, and conversely **$f(x) = F\'(x)$**. The **median $m$** solves $F(m) = 0.5$, while the **mode** is the peak where $f(x)$ is largest!',
        formula: '\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1, \\qquad F(m) = 0.5 \\text{ (Median)}',
        keyIdea: 'Step 1 of almost every continuous RV problem: integrate $f(x)$ over its support and set equal to `1` to find the unknown constant $k$!',
      },
      {
        heading: '3. Expectation $E(X)$ and Variance $\\text{Var}(X)$',
        explanation:
          'The **mean (expected value) $\\mu = E(X)$** is the long-run balance point; the **variance $\\sigma^2 = \\text{Var}(X)$** measures average squared spread around $\\mu$:\n- **Discrete:** $E(X) = \\sum x_i p_i$ and $E(X^2) = \\sum x_i^2 p_i$.\n- **Continuous:** $E(X) = \\int_{-\\infty}^{\\infty} x f(x)\\,dx$ and $E(X^2) = \\int_{-\\infty}^{\\infty} x^2 f(x)\\,dx$.\n\nAlways use the fast computational variance shortcut:\n$$\\text{Var}(X) = E(X^2) - [E(X)]^2, \\qquad \\sigma = \\sqrt{\\text{Var}(X)}$$',
        formula: '\\text{Var}(X) = E(X^2) - [E(X)]^2',
      },
      {
        heading: '4. Linear Scaling Rules $E(aX + b)$ & $\\text{Var}(aX + b)$',
        explanation:
          'If you rescale measurements (e.g. converting Celsius to Fahrenheit, or multiplying wages by $a$ and adding bonus $b$):\n- **$E(aX + b) = a\\,E(X) + b$** (shifts and scales)\n- **$\\text{Var}(aX + b) = a^2\\,\\text{Var}(X)$** (adding $+b$ shifts the curve without changing its spread, so $b$ vanishes!)\n- For independent $X, Y$: $\\text{Var}(X \\pm Y) = \\text{Var}(X) + \\text{Var}(Y)$ (**variances ALWAYS add**, even when subtracting $X - Y$!).',
        keyIdea: 'Constant shift $+b$ changes $E(X)$ by $+b$, has ZERO effect on Variance, and $\\text{Var}(X - Y) = \\text{Var}(X) + \\text{Var}(Y)$!',
      },
    ],
    commonMistakes: [
      'Computing $\\text{Var}(aX + b)$ as $a\\,\\text{Var}(X) + b$ instead of $a^2\\,\\text{Var}(X)$ (forgetting to square $a$ and drop $b$).',
      'Subtracting variances in $\\text{Var}(X - Y)$ instead of adding them ($\\text{Var}(X) + \\text{Var}(Y)$).',
      'Evaluating $E(X^2)$ as $[E(X)]^2$—that would make variance zero for every random variable!',
    ],
    workedExamples: [
      {
        id: 'math-rv-ex1',
        title: 'Finding $k$, $E(X)$, and $\\text{Var}(X)$ for a Discrete PMF',
        problem: 'A discrete RV $X \\in \\{1, 2, 3\\}$ has $P(X = x) = k x^2$. Find $k$, $E(X)$, and $\\text{Var}(X)$.',
        solution:
          '1. Sum probabilities to 1: $k(1^2 + 2^2 + 3^2) = 14k = 1 \\implies k = \\mathbf{\\frac{1}{14}}$.\n2. $E(X) = 1\\left(\\frac{1}{14}\\right) + 2\\left(\\frac{4}{14}\\right) + 3\\left(\\frac{9}{14}\\right) = \\frac{1 + 8 + 27}{14} = \\frac{36}{14} = \\mathbf{\\frac{18}{7}}$.\n3. $E(X^2) = 1\\left(\\frac{1}{14}\\right) + 4\\left(\\frac{4}{14}\\right) + 9\\left(\\frac{9}{14}\\right) = \\frac{98}{14} = 7$.\n4. $\\text{Var}(X) = 7 - \\left(\\frac{18}{7}\\right)^2 = 7 - \\frac{324}{49} = \\mathbf{\\frac{19}{49}}$.',
      },
      {
        id: 'math-rv-ex2',
        title: 'Continuous PDF Constant, Probability & Median',
        problem: 'Let $f(x) = k(4 - x^2)$ for $0 \\le x \\le 2$ (and $0$ elsewhere). Find $k$, $P(X > 1)$, and $E(X)$.',
        solution:
          '1. $\\int_0^2 k(4 - x^2)\\,dx = k\\left[4x - \\frac{x^3}{3}\\right]_0^2 = k\\left(8 - \\frac{8}{3}\\right) = \\frac{16}{3}k = 1 \\implies \\mathbf{k = \\frac{3}{16}}$.\n2. $P(X > 1) = \\frac{3}{16}\\left[4x - \\frac{x^3}{3}\\right]_1^2 = \\frac{3}{16}\\left(\\frac{16}{3} - \\frac{11}{3}\\right) = \\mathbf{\\frac{5}{16}}$.\n3. $E(X) = \\frac{3}{16}\\int_0^2 (4x - x^3)\\,dx = \\frac{3}{16}\\left[2x^2 - \\frac{x^4}{4}\\right]_0^2 = \\frac{3}{16}(8 - 4) = \\mathbf{\\frac{3}{4}}$.',
      },
      {
        id: 'math-rv-ex3',
        title: 'Linear Scaling of Mean and Standard Deviation',
        problem: 'If $E(X) = 10$ and $\\text{Var}(X) = 9$, find $E(3X - 4)$ and $\\text{SD}(3X - 4)$.',
        solution:
          '1. $E(3X - 4) = 3(10) - 4 = \\mathbf{26}$.\n2. $\\text{Var}(3X - 4) = 3^2 \\text{Var}(X) = 9 \\times 9 = 81 \\implies \\text{SD} = \\sqrt{81} = \\mathbf{9}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-rv-q1',
        difficulty: 'Foundation',
        prompt: 'A continuous RV has PDF $f(x) = \\frac{1}{4}$ for $1 \\le x \\le 5$ (Uniform distribution). Find $E(X)$ and $P(2 \\le X \\le 3.5)$.',
        hint: 'Integrate $\\frac{1}{4}$ from $2$ to $3.5$; by symmetry, $E(X)$ is the midpoint.',
        answer: '$P(2\\le X\\le 3.5) = \\frac{3.5 - 2}{4} = \\mathbf{0.375}$; $E(X) = \\int_1^5 \\frac{x}{4}\\,dx = \\mathbf{3}$.',
      },
      {
        id: 'math-rv-q2',
        difficulty: 'Standard',
        prompt: 'Find the constant $c$ and the median $m$ for $f(x) = c x$ on $0 \\le x \\le 4$ ($0$ elsewhere).',
        hint: 'Solve $\\int_0^4 cx\\,dx = 1$, then solve $\\int_0^m cx\\,dx = 0.5$.',
        answer: '$c\\left[\\frac{x^2}{2}\\right]_0^4 = 8c = 1 \\implies \\mathbf{c = \\frac{1}{8}}$. Median: $\\frac{1}{8}\\cdot\\frac{m^2}{2} = \\frac{1}{2} \\implies m^2 = 8 \\implies \\mathbf{m = 2\\sqrt{2}}$.',
      },
      {
        id: 'math-rv-q3',
        difficulty: 'Standard',
        prompt: 'If $F(x) = 1 - e^{-2x}$ for $x \\ge 0$, find the PDF $f(x)$ and $P(X > 1)$.',
        hint: 'Differentiate the CDF $F(x)$ to get $f(x)$, and recall $P(X > 1) = 1 - F(1)$.',
        answer: '$f(x) = F\'(x) = \\mathbf{2e^{-2x}}$ ($x \\ge 0$); $P(X > 1) = 1 - (1 - e^{-2}) = \\mathbf{e^{-2} \\approx 0.1353}$.',
      },
      {
        id: 'math-rv-q4',
        difficulty: 'Exam',
        prompt: 'Independent bags have masses $X \\sim N(50, 2^2)\\,\\text{kg}$ and $Y \\sim N(48, 1.5^2)\\,\\text{kg}$. Find the mean and standard deviation of the difference $D = X - Y$.',
        hint: 'Means subtract ($E(X) - E(Y)$), while independent variances ADD!',
        answer: '$E(D) = 50 - 48 = \\mathbf{2\\text{ kg}}$. $\\text{Var}(D) = 2^2 + 1.5^2 = 4 + 2.25 = 6.25 \\implies \\text{SD}(D) = \\sqrt{6.25} = \\mathbf{2.5\\text{ kg}}$.',
      },
    ],
    quickRecap: [
      'Discrete PMFs sum to 1; continuous PDFs integrate to 1.',
      'CDF $F(x) = P(X \\le x)$ satisfies $F(m) = 0.5$ at the median and $F\'(x) = f(x)$.',
      'Always use $\\text{Var}(X) = E(X^2) - [E(X)]^2$.',
      '$E(aX+b) = aE(X)+b$, while $\\text{Var}(aX+b) = a^2\\text{Var}(X)$.',
    ],
  },

  'math-vi-differential-equations': {
    topicId: 'math-vi-differential-equations',
    overview:
      'Most laws of physics, chemistry, and biology are written NOT as static equations, but as **Differential Equations (DEs)**—equations linking a quantity to its rates of change ($y\', y\'\'$). Solving a DE recovers the hidden function $y(x)$ that obeys the law.\n\nIn this guide you will classify DEs by order and linearity, solve all four Form VI first-order types (**Separable**, **Homogeneous**, **Exact**, and **Integrating Factor**), and master **Second-Order Constant-Coefficient ODEs** including Method of Undetermined Coefficients.',
    sections: [
      {
        heading: '1. Order, Degree & Classification',
        explanation:
          '- **Order:** Highest derivative present ($\\frac{d^2y}{dx^2}$ is 2nd order).\n- **Degree:** Power of that highest derivative once radicals/fractions are cleared.\n- **Linear:** $y$ and all its derivatives appear only to power $1$ with no products like $y\\,y\'$.\n- **General Solution** contains arbitrary constants ($C$, or $A, B$ for 2nd order); **Particular Solution** pins down constants using initial conditions like $y(0) = 2$.',
      },
      {
        heading: '2. First-Order DEs: Separable, Homogeneous, Exact & Linear',
        explanation:
          'Check these four methods in order:\n1. **Separable ($\\frac{dy}{dx} = f(x)g(y)$):** Move all $y$ to LHS and $x$ to RHS: $\\int \\frac{1}{g(y)}\\,dy = \\int f(x)\\,dx$.\n2. **Homogeneous ($\\frac{dy}{dx} = F(y/x)$):** Substitute **$y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}$**, which turns it separable!\n3. **Exact ($M\\,dx + N\\,dy = 0$):** Exact if **$\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$**; integrate $M$ w.r.t $x$ and match $y$-terms with $N$.\n4. **First-Order Linear ($\\frac{dy}{dx} + P(x)y = Q(x)$):** Multiply both sides by **Integrating Factor $\\mu(x) = e^{\\int P(x)\\,dx}$** so LHS collapses to $\\frac{d}{dx}[\\mu(x)y]$!',
        formula: '\\mu(x) = e^{\\int P(x)\\,dx} \\implies \\mu(x)y = \\int \\mu(x)Q(x)\\,dx',
        keyIdea: 'For Integrating Factor, make sure the coefficient of $\\frac{dy}{dx}$ is `1` BEFORE reading off $P(x)$!',
      },
      {
        heading: '3. Second-Order Homogeneous DEs ($a y\'\' + b y\' + c y = 0$)',
        explanation:
          'Try $y = e^{mx}$ to get the **Auxiliary (Characteristic) Quadratic Equation** $am^2 + bm + c = 0$:\n1. **Two real distinct roots $m_1 \\neq m_2$:** $y_c = A e^{m_1 x} + B e^{m_2 x}$.\n2. **Repeated root $m_1 = m_2 = m$:** $y_c = (A + Bx) e^{m x}$.\n3. **Complex conjugate roots $\\alpha \\pm i\\beta$:** $y_c = e^{\\alpha x}(A\\cos\\beta x + B\\sin\\beta x)$ (**oscillations!**).',
        formula: 'am^2 + bm + c = 0 \\implies y_c(x)',
      },
      {
        heading: '4. Non-Homogeneous 2nd-Order DEs ($a y\'\' + b y\' + c y = f(x)$)',
        explanation:
          'The full general solution adds the Complementary Function $y_c$ (solving RHS $= 0$) and a Particular Integral $y_p$ matching $f(x)$:\n$$y(x) = y_c(x) + y_p(x)$$\nTry $y_p$ with undetermined coefficients: polynomial for polynomial $f(x)$, $k e^{rx}$ for $e^{rx}$, and $P\\cos\\omega x + Q\\sin\\omega x$ for trig. **Resonance Rule:** If your trial $y_p$ already duplicates a term in $y_c$, multiply the trial by **$x$** (or $x^2$ if still duplicated)!',
      },
    ],
    commonMistakes: [
      'Reading $P(x)$ from $x\\frac{dy}{dx} + 2y = x^3$ as $2$ instead of dividing by $x$ first to get $P(x) = \\frac{2}{x}$.',
      'Writing repeated-root solution as $A e^{mx} + B e^{mx}$ (which collapses to one constant!) instead of $(A + Bx)e^{mx}$.',
      'Forgetting to multiply the trial $y_p$ by $x$ when $e^{rx}$ already appears inside $y_c$.',
    ],
    workedExamples: [
      {
        id: 'math-de-ex1',
        title: 'First-Order Linear DE via Integrating Factor',
        problem: 'Solve $\\frac{dy}{dx} + \\frac{2}{x}y = 6x^3$ ($x > 0$) given $y(1) = 2$.',
        solution:
          '1. $P(x) = \\frac{2}{x} \\implies \\mu(x) = e^{\\int (2/x)\\,dx} = e^{2\\ln x} = x^2$.\n2. Multiply through: $\\frac{d}{dx}(x^2 y) = 6x^5$.\n3. Integrate: $x^2 y = x^6 + C \\implies y = x^4 + \\frac{C}{x^2}$.\n4. Apply $y(1) = 2$: $2 = 1 + C \\implies C = 1 \\implies \\mathbf{y = x^4 + x^{-2}}$.',
      },
      {
        id: 'math-de-ex2',
        title: 'Homogeneous Substitution $y = vx$',
        problem: 'Solve $\\frac{dy}{dx} = \\frac{x + y}{x}$.',
        solution:
          '1. Let $y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}$.\n2. $v + x\\frac{dv}{dx} = 1 + v \\implies x\\frac{dv}{dx} = 1 \\implies dv = \\frac{dx}{x}$.\n3. Integrate: $v = \\ln|x| + C \\implies \\mathbf{y = x(\\ln|x| + C)}$.',
      },
      {
        id: 'math-de-ex3',
        title: 'Second-Order Non-Homogeneous DE',
        problem: 'Find the general solution of $y\'\' - 5y\' + 6y = 4e^x$.',
        solution:
          '1. Auxiliary equation: $m^2 - 5m + 6 = (m-2)(m-3) = 0 \\implies y_c = A e^{2x} + B e^{3x}$.\n2. Trial $y_p = k e^x$ (not in $y_c$): $y_p\' = k e^x, y_p\'\' = k e^x$.\n3. Substitute: $(1 - 5 + 6)k e^x = 4e^x \\implies 2k = 4 \\implies k = 2$.\n4. General solution: **$y = A e^{2x} + B e^{3x} + 2e^x$**.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-de-q1',
        difficulty: 'Foundation',
        prompt: 'Solve the separable equation $\\frac{dy}{dx} = 2xy$ with $y(0) = 3$.',
        hint: 'Separate into $\\frac{1}{y}\\,dy = 2x\\,dx$ and integrate.',
        answer: '$\\ln|y| = x^2 + C \\implies y = A e^{x^2}$. At $x=0$, $A = 3$, so **$y = 3e^{x^2}$**.',
      },
      {
        id: 'math-de-q2',
        difficulty: 'Standard',
        prompt: 'Test whether $(2xy + 3)\\,dx + (x^2 + 4y)\\,dy = 0$ is exact, and solve it.',
        hint: 'Check $\\frac{\\partial M}{\\partial y}$ vs $\\frac{\\partial N}{\\partial x}$.',
        answer: '$\\frac{\\partial M}{\\partial y} = 2x$ and $\\frac{\\partial N}{\\partial x} = 2x$, so it is **Exact**. Integrating $M$ w.r.t $x$ gives $x^2 y + 3x + g(y)$; matching $\\partial/\\partial y$ with $N = x^2 + 4y$ gives $g\'(y) = 4y \\implies g(y) = 2y^2$. Solution: **$x^2 y + 3x + 2y^2 = C$**.',
      },
      {
        id: 'math-de-q3',
        difficulty: 'Standard',
        prompt: 'Find the general solution of $y\'\' + 4y\' + 13y = 0$.',
        hint: 'Solve $m^2 + 4m + 13 = 0$ using the quadratic formula.',
        answer: '$m = \\frac{-4 \\pm \\sqrt{16 - 52}}{2} = -2 \\pm 3i$. Thus **$y = e^{-2x}(A\\cos 3x + B\\sin 3x)$**.',
      },
      {
        id: 'math-de-q4',
        difficulty: 'Exam',
        prompt: 'Solve $y\'\' - 4y\' + 4y = 6e^{2x}$ given $y(0) = 1$ and $y\'(0) = 0$.',
        hint: 'Notice $m = 2$ is a repeated root, so $y_c = (A + Bx)e^{2x}$ and the trial particular integral must be $y_p = k x^2 e^{2x}$!',
        answer: 'Substituting $y_p = kx^2 e^{2x}$ gives $2k e^{2x} = 6e^{2x} \\implies k = 3$. With $y = (A + Bx + 3x^2)e^{2x}$: $y(0)=1 \\implies A=1$; $y\'(0) = 2A + B = 0 \\implies B = -2$. Particular solution: **$y = (1 - 2x + 3x^2)e^{2x}$**.',
      },
    ],
    quickRecap: [
      'Always normalise $\\frac{dy}{dx} + P(x)y = Q(x)$ before computing $\\mu(x) = e^{\\int P\\,dx}$.',
      'Homogeneous $F(y/x)$ uses $y = vx$; Exact DEs satisfy $M_y = N_x$.',
      'Auxiliary roots of $ay\'\'+by\'+cy=0$ dictate exponentials, $(A+Bx)e^{mx}$, or damped sine/cosine waves.',
      'General solution is $y = y_c + y_p$; multiply trial $y_p$ by $x$ whenever it overlaps $y_c$.',
    ],
  },

  'math-vi-de-applications': {
    topicId: 'math-vi-de-applications',
    overview:
      'Differential equations become magical when you see them predicting the real world: how fast coffee cools on a table, when a parachutist hits terminal velocity, how populations hit carrying capacity, how capacitors charge in circuits, and how car shock absorbers prevent bouncing.\n\nIn this TIE Form VI unit, you turn word descriptions into DEs, solve them with initial conditions, and interpret long-term steady states.',
    sections: [
      {
        heading: '1. Population Growth, Radioactive Decay & Newton’s Cooling',
        explanation:
          '- **Exponential Growth/Decay ($\\frac{dN}{dt} = kN$):** Solution $N(t) = N_0 e^{kt}$. Half-life $t_{1/2} = \\frac{\\ln 2}{|k|}$.\n- **Logistic Growth (limited resources, carrying capacity $M$):**\n  $$\\frac{dP}{dt} = k P(M - P)$$\n  Solved via partial fractions, $P(t)$ starts exponential and flattens smoothly at $M$.\n- **Newton’s Law of Cooling:** Rate of temperature drop is proportional to temperature excess above room ambient $T_a$:\n  $$\\frac{dT}{dt} = -k(T - T_a) \\implies T(t) = T_a + (T_0 - T_a)e^{-kt}$$',
        formula: '\\frac{dT}{dt} = -k(T - T_a) \\implies T(t) = T_a + (T_0 - T_a)e^{-kt}',
      },
      {
        heading: '2. Mechanics: Falling Bodies with Air Resistance',
        explanation:
          'A falling skydiver of mass $m$ experiences downward gravity $mg$ and upward drag (either linear $-kv$ or quadratic $-kv^2$). By Newton’s 2nd Law:\n$$m\\frac{dv}{dt} = mg - kv$$\nSeparate variables to get $v(t) = v_T\\left(1 - e^{-(k/m)t}\\right)$, where **terminal velocity $v_T = \\frac{mg}{k}$** occurs when acceleration $\\frac{dv}{dt} = 0$!',
        keyIdea: 'Find terminal velocity or steady-state current in one second simply by setting the derivative ($dv/dt$ or $dI/dt$) to zero!',
      },
      {
        heading: '3. Vibrating Springs (SHM & Damped Oscillations)',
        explanation:
          'Hooke’s law ($-kx$) plus friction damping ($-c\\dot{x}$) gives the universal spring equation:\n$$m\\frac{d^2x}{dt^2} + c\\frac{dx}{dt} + kx = 0$$\n- **Undamped ($c=0$):** Pure SHM $x(t) = A\\cos(\\omega_0 t + \\phi)$ with $\\omega_0 = \\sqrt{k/m}$.\n- **Underdamped ($c^2 < 4mk$):** Complex roots give decaying oscillations $e^{-\\alpha t}(A\\cos\\beta t + B\\sin\\beta t)$.\n- **Critically/Overdamped ($c^2 \\ge 4mk$):** Returns to rest smoothly with no oscillation (ideal for car suspension!).',
      },
      {
        heading: '4. Electrical Circuits ($RL$, $RC$, and $RLC$)',
        explanation:
          'Kirchhoff’s Voltage Law around a single loop gives exact first- and second-order DEs:\n- **$RC$ Charging Circuit ($R\\frac{dq}{dt} + \\frac{1}{C}q = V_0$):**\n  $$q(t) = C V_0\\left(1 - e^{-t/(RC)}\\right), \\quad \\tau = RC$$\n- **$RL$ Circuit ($L\\frac{dI}{dt} + R I = V_0$):**\n  $$I(t) = \\frac{V_0}{R}\\left(1 - e^{-(R/L)t}\\right), \\quad \\tau = \\frac{L}{R}$$',
        formula: 'V_C(t) = V_0\\left(1 - e^{-t/(RC)}\\right), \\qquad I_{RL}(t) = \\frac{V_0}{R}\\left(1 - e^{-Rt/L}\\right)',
      },
    ],
    commonMistakes: [
      'Writing Newton’s Cooling as $\\frac{dT}{dt} = -k T$ instead of $-k(T - T_a)$, which predicts the tea cools down to $0^\\circ\\text{C}$ instead of room temperature $T_a$!',
      'Using the wrong sign for $k$ in decay vs growth when integrating $\\frac{dN}{dt} = kN$.',
      'Forgetting that $I = \\frac{dq}{dt}$ when translating a capacitor-inductor $RLC$ circuit into a 2nd-order DE $L q\'\' + R q\' + \\frac{1}{C}q = V(t)$.',
    ],
    workedExamples: [
      {
        id: 'math-appde-ex1',
        title: 'Newton’s Law of Cooling (Two-Point Calibration)',
        problem: 'Tea at $90^\\circ\\text{C}$ sits in a $20^\\circ\\text{C}$ room. After $5\\,\\text{min}$ it cools to $55^\\circ\\text{C}$. When will it reach $37.5^\\circ\\text{C}$?',
        solution:
          '1. $T(t) = 20 + (90 - 20)e^{-kt} = 20 + 70e^{-kt}$.\n2. At $t = 5$: $55 = 20 + 70e^{-5k} \\implies e^{-5k} = \\frac{35}{70} = \\frac{1}{2}$.\n3. Want $T = 37.5$: $37.5 = 20 + 70e^{-kt} \\implies e^{-kt} = \\frac{17.5}{70} = \\frac{1}{4} = \\left(\\frac{1}{2}\\right)^2 = (e^{-5k})^2 = e^{-10k}$.\n4. Therefore $t = \\mathbf{10\\text{ minutes}}$.',
      },
      {
        id: 'math-appde-ex2',
        title: 'Terminal Velocity & Speed vs Time',
        problem: 'A $2\\,\\text{kg}$ ball falls from rest with air resistance $0.4v$ ($g = 10\\,\\text{m/s}^2$). Find $v(t)$ and its terminal velocity.',
        solution:
          '1. $2\\frac{dv}{dt} = 20 - 0.4v \\implies \\frac{dv}{dt} + 0.2v = 10$.\n2. Integrating factor $e^{0.2t}$ (or separating): $v(t) = 50(1 - e^{-0.2t})$ since $v(0) = 0$.\n3. As $t \\to \\infty$, $e^{-0.2t} \\to 0 \\implies v_{\\text{terminal}} = \\mathbf{50\\text{ m/s}}$.',
      },
      {
        id: 'math-appde-ex3',
        title: 'RC Circuit Charging Time Constant',
        problem: 'A $12\\,\\text{V}$ battery charges a $500\\,\\mu\\text{F}$ capacitor through a $4\\,\\text{k}\\Omega$ resistor. Find the time constant $\\tau$ and capacitor voltage at $t = 4\\,\\text{s}$.',
        solution:
          '1. $\\tau = RC = (4000)(500 \\times 10^{-6}) = \\mathbf{2.0\\text{ s}}$.\n2. $V_C(4) = 12(1 - e^{-4/2}) = 12(1 - e^{-2}) \\approx 12(0.8647) = \\mathbf{10.38\\text{ V}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-appde-q1',
        difficulty: 'Foundation',
        prompt: 'A bacterial population triples in $4\\,\\text{hours}$ under $\\frac{dP}{dt} = kP$. Find the exact growth constant $k$.',
        hint: 'Solve $3P_0 = P_0 e^{4k}$.',
        answer: '$e^{4k} = 3 \\implies k = \\mathbf{\\frac{\\ln 3}{4} \\approx 0.2747\\text{ hr}^{-1}}$.',
      },
      {
        id: 'math-appde-q2',
        difficulty: 'Standard',
        prompt: 'Solve the tank draining model $\\frac{dh}{dt} = -0.1\\sqrt{h}$ with $h(0) = 16\\,\\text{m}$. When is the tank empty ($h = 0$)?',
        hint: 'Separate variables as $h^{-1/2}\\,dh = -0.1\\,dt$.',
        answer: '$2\\sqrt{h} = -0.1t + C$. At $t=0, h=16 \\implies C = 8$. Setting $h=0$: $0.1t = 8 \\implies t = \\mathbf{80\\text{ s}}$.',
      },
      {
        id: 'math-appde-q3',
        difficulty: 'Standard',
        prompt: 'An $RL$ circuit has $L = 2\\,\\text{H}$, $R = 10\\,\\Omega$, and battery $30\\,\\text{V}$, starting from $I(0) = 0$. Write $I(t)$ and find the steady-state current.',
        hint: 'Solve $2\\frac{dI}{dt} + 10I = 30$.',
        answer: '$\\frac{dI}{dt} + 5I = 15 \\implies I(t) = \\mathbf{3(1 - e^{-5t})\\text{ A}}$. Steady-state current as $t \\to \\infty$ is **$3\\text{ A}$**.',
      },
      {
        id: 'math-appde-q4',
        difficulty: 'Exam',
        prompt: 'A mass $m = 1\\,\\text{kg}$ hangs on a spring ($k = 25\\,\\text{N/m}$) with damper $c = 6\\,\\text{N}\\cdot\\text{s/m}$. Classify the damping and find $x(t)$ if $x(0) = 1, x\'(0) = 0$.',
        hint: 'Solve $x\'\' + 6x\' + 25x = 0$.',
        answer: 'Roots $m = \\frac{-6 \\pm \\sqrt{36 - 100}}{2} = -3 \\pm 4i$ (**underdamped**). $x(t) = e^{-3t}(A\\cos 4t + B\\sin 4t)$. $x(0)=1 \\implies A=1$; $x\'(0) = -3A + 4B = 0 \\implies B = 3/4$. Thus **$x(t) = e^{-3t}(\\cos 4t + 0.75\\sin 4t)$**.',
      },
    ],
    quickRecap: [
      'Newton’s Cooling always references excess temperature $(T - T_a)$ above ambient.',
      'Find terminal velocity or steady-state circuit current quickly by setting time derivatives to 0.',
      'In $RC$ and $RL$ circuits, after $1\\tau$ the step response reaches $63.2\\%$; after $5\\tau$ it reaches $>99\\%$.',
      'Spring damping ($c^2$ vs $4mk$) splits motion into underdamped oscillations or smooth decay.',
    ],
  },

  'math-vi-numerical-methods': {
    topicId: 'math-vi-numerical-methods',
    overview:
      'In the real world, most equations like $e^x = 5x$ or integrals like $\\int_0^1 e^{-x^2}\\,dx$ have **no closed-form algebraic answer**. Calculators, weather models, and engineering software solve them in milliseconds using **Numerical Methods**.\n\nThis Form VI topic equips you with **Error Analysis** (absolute & relative error bounds), fast root-finding via **Secant** and **Newton–Raphson** iterations, and numerical integration using **Trapezoidal** and **Simpson’s Rules**.',
    sections: [
      {
        heading: '1. Absolute, Relative & Percentage Errors',
        explanation:
          'When an exact value $x$ is approximated by $\\tilde{x}$:\n- **Absolute Error:** $\\Delta x = |x - \\tilde{x}|$\n- **Relative Error:** $\\frac{|x - \\tilde{x}|}{|x|}$ (Percentage error $= \\text{Relative} \\times 100\\%$)\n\nIf a number is rounded to $k$ decimal places, its maximum rounding error is **$0.5 \\times 10^{-k}$**. For arithmetic combinations: errors in sums/differences **add absolute errors** ($\\Delta(a \\pm b) = \\Delta a + \\Delta b$), while products/quotients **add relative errors**.',
        formula: '\\text{Max rounding error (to } k\\text{ d.p.)} = 0.5 \\times 10^{-k}',
      },
      {
        heading: '2. Root-Finding: Secant & Newton–Raphson Methods',
        explanation:
          'To solve $f(x) = 0$ numerically:\n- **Sign-Change Check:** If $f$ is continuous and $f(a)$ and $f(b)$ have **opposite signs**, at least one root lies inside $(a, b)$.\n- **Secant Method** (uses 2 points $x_{n-1}, x_n$, no derivative needed):\n  $$x_{n+1} = x_n - f(x_n)\\frac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}$$\n- **Newton–Raphson Method** (slides down the tangent line—**quadratic convergence**, doubling correct digits every step!):\n  $$x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$$',
        formula: 'x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)} \\qquad (\\text{Newton–Raphson})',
        keyIdea: 'Always switch your calculator to RADIANS when $f(x)$ contains $\\sin x, \\cos x$, or $\\tan x$ in Newton–Raphson!',
      },
      {
        heading: '3. Trapezoidal Rule & Simpson’s Rule',
        explanation:
          'Slice $[a, b]$ into $n$ equal strips of width $h = \\frac{b - a}{n}$ with ordinates $y_0, y_1, \\dots, y_n$:\n- **Trapezoidal Rule (any $n$):** Connects points with straight tops:\n  $$\\int_a^b y\\,dx \\approx \\frac{h}{2}\\left[(y_0 + y_n) + 2(y_1 + y_2 + \\dots + y_{n-1})\\right]$$\n- **Simpson’s Rule ($n$ MUST be EVEN!):** Fits smooth parabolas across pairs of strips (far more accurate!):\n  $$\\int_a^b y\\,dx \\approx \\frac{h}{3}\\left[(y_0 + y_n) + 4(y_1 + y_3 + \\dots) + 2(y_2 + y_4 + \\dots)\\right]$$',
        formula: '\\text{Simpson } (n\\text{ even}):\\; \\frac{h}{3}\\left[(y_0 + y_n) + 4(\\text{odds}) + 2(\\text{evens})\\right]',
        keyIdea: 'Remember Simpson’s weights: `1, 4, 2, 4, 2, ..., 4, 1` — and remember $n$ strips means $n + 1$ data points!',
      },
    ],
    commonMistakes: [
      'Dividing by the wrong number of strips: $5$ ordinates ($y_0$ to $y_4$) means **$n = 4$ strips**, NOT $5$!',
      'Using Simpson’s Rule with an **odd** number of strips $n$.',
      'Forgetting to switch calculators to **Radians** when differentiating trig functions in Newton–Raphson.',
    ],
    workedExamples: [
      {
        id: 'math-num-ex1',
        title: 'Two Iterations of Newton–Raphson on $x^3 - x - 2 = 0$',
        problem: 'Starting with $x_0 = 1.5$, perform 2 Newton–Raphson steps for $f(x) = x^3 - x - 2$.',
        solution:
          '1. $f\'(x) = 3x^2 - 1$.\n2. Step 1 ($x_0 = 1.5$): $f(1.5) = 3.375 - 1.5 - 2 = -0.125$; $f\'(1.5) = 5.75$.\n   $x_1 = 1.5 - \\frac{-0.125}{5.75} \\approx \\mathbf{1.52174}$.\n3. Step 2: $f(1.52174) \\approx 0.00215$; $f\'(1.52174) \\approx 5.9471$.\n   $x_2 = 1.52174 - \\frac{0.00215}{5.9471} \\approx \\mathbf{1.52138}$ (already accurate to 5 d.p.!).',
      },
      {
        id: 'math-num-ex2',
        title: 'Simpson’s Rule with $n = 4$ Strips',
        problem: 'Approximate $\\int_0^2 \\frac{1}{1 + x^2}\\,dx$ using Simpson’s Rule with $n = 4$ strips.',
        solution:
          '1. $h = \\frac{2 - 0}{4} = 0.5$. Ordinates at $x = 0, 0.5, 1, 1.5, 2$:\n   $y_0 = 1$, $y_1 = 0.8$, $y_2 = 0.5$, $y_3 = \\frac{1}{3.25} \\approx 0.30769$, $y_4 = 0.2$.\n2. $S = \\frac{0.5}{3}[(1 + 0.2) + 4(0.8 + 0.30769) + 2(0.5)] = \\frac{1}{6}[1.2 + 4.43077 + 1] \\approx \\mathbf{1.1051}$ (exact $\\arctan 2 \\approx 1.1071$).',
      },
      {
        id: 'math-num-ex3',
        title: 'One Step of Secant Method',
        problem: 'For $f(x) = x^2 - 5$ with $x_0 = 2$ and $x_1 = 2.5$, find $x_2$ via the Secant Method.',
        solution:
          '$f(2) = -1$, $f(2.5) = 1.25$.\n$x_2 = 2.5 - 1.25\\cdot\\frac{2.5 - 2}{1.25 - (-1)} = 2.5 - \\frac{0.625}{2.25} \\approx \\mathbf{2.2222}$ (exact $\\sqrt{5} \\approx 2.2361$).',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-num-q1',
        difficulty: 'Foundation',
        prompt: 'A student approximates $\\pi \\approx 3.14$ (exact $3.14159\\dots$). Calculate the absolute error and percentage relative error.',
        hint: 'Subtract for absolute error; divide by true $\\pi$ and multiply by 100 for percentage.',
        answer: 'Absolute error $\\approx |3.14159 - 3.14| = \\mathbf{0.00159}$; Relative $\\approx \\frac{0.00159}{3.14159}\\times 100\\% \\approx \\mathbf{0.051\\%}$.',
      },
      {
        id: 'math-num-q2',
        difficulty: 'Standard',
        prompt: 'Use Trapezoidal Rule with $n = 4$ strips to estimate $\\int_1^3 \\frac{1}{x}\\,dx$ (compare with exact $\\ln 3 \\approx 1.0986$).',
        hint: '$h = 0.5$; evaluate $1/x$ at $1, 1.5, 2, 2.5, 3$.',
        answer: '$T = \\frac{0.5}{2}[(1 + 1/3) + 2(2/3 + 0.5 + 0.4)] = 0.25[1.3333 + 3.1333] = \\mathbf{1.1167}$ (slight overestimate because $1/x$ is concave up).',
      },
      {
        id: 'math-num-q3',
        difficulty: 'Standard',
        prompt: 'Derive the Newton–Raphson iteration formula specifically for computing $\\sqrt{N}$ without a square-root button.',
        hint: 'Set $f(x) = x^2 - N$ so $f\'(x) = 2x$, and simplify $x - \\frac{x^2 - N}{2x}$.',
        answer: '$x_{n+1} = x_n - \\frac{x_n^2 - N}{2x_n} = \\mathbf{\\frac{1}{2}\\left(x_n + \\frac{N}{x_n}\\right)}$ (the ancient Babylonian method!).',
      },
      {
        id: 'math-num-q4',
        difficulty: 'Exam',
        prompt: 'Show that $x = \\cos x$ has a root in $(0.5, 1.0)$ and perform 1 Newton–Raphson step from $x_0 = 0.7$.',
        hint: 'Set $f(x) = x - \\cos x$ in radians ($f\'(x) = 1 + \\sin x$).',
        answer: '$f(0.5) \\approx -0.3776 < 0$ and $f(1) \\approx +0.4597 > 0 \\implies$ root exists. At $x_0 = 0.7$: $f(0.7) = 0.7 - 0.76484 = -0.06484$, $f\'(0.7) = 1 + 0.64422 = 1.64422 \\implies x_1 = 0.7 - \\frac{-0.06484}{1.64422} \\approx \\mathbf{0.7394}$.',
      },
    ],
    quickRecap: [
      'Sums add absolute errors; products/quotients add relative errors.',
      'Newton–Raphson $x_{n+1} = x_n - f(x_n)/f\'(x_n)$ converges rapidly; fails if $f\'(x_n) = 0$.',
      'Trapezoidal uses $\\frac{h}{2}[\\text{ends} + 2\\text{middles}]$; Simpson ($n$ even!) uses $\\frac{h}{3}[\\text{ends} + 4\\text{odds} + 2\\text{evens}]$.',
      '$n$ strips correspond to $n + 1$ tabulated $(x, y)$ points.',
    ],
  },

  'math-vi-conics-polar': {
    topicId: 'math-vi-conics-polar',
    overview:
      'Slice a double cone with a flat plane at different angles and you produce the three celebrated **Conic Sections**: the **Parabola** (satellite dishes, bridge arches), the **Ellipse** (planetary orbits), and the **Hyperbola** (cooling towers, GPS hyperbolic navigation). Alongside Cartesian equations, **Polar Coordinates $(r, \\theta)$** describe spiral galaxies, radar sweeps, and petals ($r = a\\cos 3\\theta$) effortlessly.\n\nMaster eccentricities, foci, directrices, tangents, normals, and Cartesian–Polar conversions here.',
    sections: [
      {
        heading: '1. Focus–Directrix Definition & Eccentricity $e$',
        explanation:
          'Every conic section is defined by a single rule: the ratio of distance from a fixed point (**Focus $S$**) to perpendicular distance from a fixed line (**Directrix**) is constant, called **Eccentricity $e$**:\n$$PS = e \\cdot PM$$\n- **$e = 1$:** **Parabola**\n- **$0 < e < 1$:** **Ellipse**\n- **$e > 1$:** **Hyperbola**',
        formula: 'e = \\frac{PS}{PM}:\\quad e=1 \\text{ (Parabola)},\\quad 0<e<1 \\text{ (Ellipse)},\\quad e>1 \\text{ (Hyperbola)}',
      },
      {
        heading: '2. Parabola, Ellipse & Hyperbola Standard Equations',
        explanation:
          '- **Parabola ($y^2 = 4ax$):** Focus $(a, 0)$, Directrix $x = -a$, Parametric $(at^2, 2at)$, Tangent at $(x_1, y_1)$: **$y y_1 = 2a(x + x_1)$**.\n- **Ellipse ($\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, $a > b$):** Relation **$b^2 = a^2(1 - e^2)$**; Foci $(\\pm ae, 0)$; Directrices $x = \\pm \\frac{a}{e}$; Parametric $(a\\cos\\theta, b\\sin\\theta)$.\n- **Hyperbola ($\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$):** Relation **$b^2 = a^2(e^2 - 1)$**; Foci $(\\pm ae, 0)$; Directrices $x = \\pm \\frac{a}{e}$; **Asymptotes $y = \\pm\\frac{b}{a}x$**.\n\nNotice the universal **Tangent at $(x_1, y_1)$** rule: replace $x^2 \\to xx_1$ and $y^2 \\to yy_1$!',
        keyIdea: 'Watch the sign inside $b^2$: for Ellipse $b^2 = a^2(1 - e^2)$ ($e < 1$); for Hyperbola $b^2 = a^2(e^2 - 1)$ ($e > 1$).',
      },
      {
        heading: '3. Rectangular Hyperbola ($xy = c^2$)',
        explanation:
          'Rotating a hyperbola with $a = b$ ($e = \\sqrt{2}$) by $45^\\circ$ aligns its asymptotes with the coordinate axes: **$xy = c^2$**, parameterised neatly as **$(ct,\\; c/t)$** for $t \\neq 0$.',
      },
      {
        heading: '4. Polar Coordinates $(r, \\theta)$',
        explanation:
          'Locate any point by radial distance $r$ from the pole and angle $\\theta$ from the initial line:\n- **Polar $\\to$ Cartesian:** $x = r\\cos\\theta$, $y = r\\sin\\theta$\n- **Cartesian $\\to$ Polar:** $r^2 = x^2 + y^2$, $\\tan\\theta = \\frac{y}{x}$ (check quadrant!)\n\nClassic polar curves: $r = a$ (circle), $r = 2a\\cos\\theta$ (circle through origin), $r = a(1 + \\cos\\theta)$ (heart-shaped **cardioid**), $r = a\\sin(n\\theta)$ (rose petals).',
        formula: 'x = r\\cos\\theta, \\quad y = r\\sin\\theta, \\quad r^2 = x^2 + y^2',
      },
    ],
    commonMistakes: [
      'Swapping $1 - e^2$ and $e^2 - 1$ between Ellipse and Hyperbola.',
      'Finding polar angle $\\theta = \\arctan(y/x)$ without checking the quadrant—for $(-1, -1)$ in Q3, $\\arctan(1) = \\pi/4$, so add $\\pi$ to get $\\frac{5\\pi}{4}$ (or $-\\frac{3\\pi}{4}$)!',
      'Assuming $a$ is always under $x^2$ in an ellipse: whichever denominator is *larger* gives the major semi-axis $a^2$!',
    ],
    workedExamples: [
      {
        id: 'math-con-ex1',
        title: 'Eccentricity, Foci & Directrices of an Ellipse',
        problem: 'For $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$, find eccentricity $e$, foci, and directrices.',
        solution:
          '1. $a = 5, b = 4$. From $b^2 = a^2(1 - e^2)$: $16 = 25(1 - e^2) \\implies e^2 = \\frac{9}{25} \\implies \\mathbf{e = \\frac{3}{5}}$.\n2. **Foci:** $(\\pm ae, 0) = \\mathbf{(\\pm 3, 0)}$.\n3. **Directrices:** $x = \\pm\\frac{a}{e} = \\mathbf{\\pm\\frac{25}{3}}$.',
      },
      {
        id: 'math-con-ex2',
        title: 'Hyperbola Asymptotes & Tangent at $(6, 4)$',
        problem: 'Find the asymptotes of $\\frac{x^2}{18} - \\frac{y^2}{16} = 1$ and the tangent at $(6, 4)$.',
        solution:
          '1. **Asymptotes:** $y = \\pm\\frac{b}{a}x = \\pm\\frac{4}{\\sqrt{18}}x = \\mathbf{\\pm\\frac{2\\sqrt{2}}{3}x}$.\n2. **Tangent at $(6, 4)$:** Replace $x^2 \\to 6x$, $y^2 \\to 4y$: $\\frac{6x}{18} - \\frac{4y}{16} = 1 \\implies \\mathbf{\\frac{x}{3} - \\frac{y}{4} = 1}$ (i.e. $4x - 3y = 12$).',
      },
      {
        id: 'math-con-ex3',
        title: 'Converting Between Polar & Cartesian Equations',
        problem: 'Convert the polar equation $r = 6\\cos\\theta + 8\\sin\\theta$ to Cartesian form and identify the curve.',
        solution:
          '1. Multiply both sides by $r$: $r^2 = 6(r\\cos\\theta) + 8(r\\sin\\theta)$.\n2. Substitute $r^2 = x^2+y^2, x = r\\cos\\theta, y = r\\sin\\theta$:\n   $x^2 + y^2 = 6x + 8y \\implies (x - 3)^2 + (y - 4)^2 = 25$.\n3. It is a **circle centred at $(3, 4)$ of radius $5$**!',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-con-q1',
        difficulty: 'Foundation',
        prompt: 'Find the focus, directrix, and tangent at $(3, 6)$ for the parabola $y^2 = 12x$.',
        hint: 'Match with $y^2 = 4ax$ to find $a = 3$, and use $y y_1 = 2a(x + x_1)$.',
        answer: '$a = 3 \\implies$ Focus **$(3, 0)$**, Directrix **$x = -3$**. Tangent at $(3, 6)$: $6y = 6(x + 3) \\implies \\mathbf{y = x + 3}$.',
      },
      {
        id: 'math-con-q2',
        difficulty: 'Standard',
        prompt: 'Find the Cartesian coordinates of $(r, \\theta) = \\left(4, \\frac{2\\pi}{3}\\right)$ and the polar coordinates ($r > 0, 0 \\le \\theta < 2\\pi$) of $(-\\sqrt{3}, -1)$.',
        hint: 'Recall $(-\\sqrt{3}, -1)$ lies in Quadrant III.',
        answer: '1. $(4\\cos\\frac{2\\pi}{3}, 4\\sin\\frac{2\\pi}{3}) = \\mathbf{(-2,\\; 2\\sqrt{3})}$.\n2. $r = \\sqrt{3+1} = 2$; $\\tan\\theta = \\frac{1}{\\sqrt{3}}$ in Q3 $\\implies \\theta = \\pi + \\frac{\\pi}{6} = \\frac{7\\pi}{6}$. Polar: **$\\left(2,\\; \\frac{7\\pi}{6}\\right)$**.',
      },
      {
        id: 'math-con-q3',
        difficulty: 'Standard',
        prompt: 'A hyperbola has vertices $(\\pm 4, 0)$ and foci $(\\pm 5, 0)$. Write its standard Cartesian equation.',
        hint: 'Here $a = 4$ and $ae = 5$; compute $b^2 = a^2(e^2 - 1) = (ae)^2 - a^2$.',
        answer: '$b^2 = 5^2 - 4^2 = 9$. Equation: **$\\frac{x^2}{16} - \\frac{y^2}{9} = 1$**.',
      },
      {
        id: 'math-con-q4',
        difficulty: 'Exam',
        prompt: 'Derive the condition for the line $y = mx + c$ to be tangent to the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.',
        hint: 'Substitute $y = mx + c$ into the ellipse equation and set the quadratic discriminant $\\Delta = B^2 - 4AC = 0$.',
        answer: '$(b^2 + a^2 m^2)x^2 + 2a^2 m c x + a^2(c^2 - b^2) = 0$. Setting $\\Delta = 0$ simplifies directly to **$c^2 = a^2 m^2 + b^2$**.',
      },
    ],
    quickRecap: [
      'Eccentricity $e$: $= 1$ parabola, $< 1$ ellipse ($b^2 = a^2(1-e^2)$), $> 1$ hyperbola ($b^2 = a^2(e^2-1)$).',
      'Hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ approaches asymptotes $y = \\pm\\frac{b}{a}x$.',
      'Tangent at $(x_1, y_1)$ substitutes $x^2 \\to xx_1, y^2 \\to yy_1, 2x \\to x+x_1$.',
      'Polar conversion: $x = r\\cos\\theta$, $y = r\\sin\\theta$, $r^2 = x^2+y^2$.',
    ],
  },

  'math-vi-vectors': {
    topicId: 'math-vi-vectors',
    overview:
      'While scalars only measure size (mass, temperature), **Vectors** encode both magnitude and direction in 3D space. Everything from 3D video-game lighting and robotic arms to magnetic forces and aircraft navigation runs on vector algebra and vector calculus.\n\nIn this topic you will master 3D vector ratio theorems, the **Dot Product** (angles & perpendicularity), the **Cross Product** (area, torque & surface normals), 3D lines & planes, and **Vector Differentiation & Integration**.',
    sections: [
      {
        heading: '1. Position Vectors & The Vector Ratio Theorem',
        explanation:
          'Every 3D vector $\\mathbf{a} = a_1\\mathbf{i} + a_2\\mathbf{j} + a_3\\mathbf{k}$ has length $|\\mathbf{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$ and unit direction $\\hat{\\mathbf{a}} = \\frac{\\mathbf{a}}{|\\mathbf{a}|}$.\n\nIf $P$ divides segment $AB$ in ratio $m : n$, its position vector $\\mathbf{p}$ is:\n$$\\mathbf{p} = \\frac{m\\mathbf{b} + n\\mathbf{a}}{m + n}$$',
      },
      {
        heading: '2. Dot Product ($\\mathbf{a}\\cdot\\mathbf{b}$) & Cross Product ($\\mathbf{a}\\times\\mathbf{b}$)',
        explanation:
          'Two completely different vector products serve complementary roles:\n- **Dot (Scalar) Product:** Outputs a single number measuring alignment:\n  $$\\mathbf{a}\\cdot\\mathbf{b} = a_1 b_1 + a_2 b_2 + a_3 b_3 = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$$\n  **Perpendicular test:** $\\mathbf{a} \\perp \\mathbf{b} \\iff \\mathbf{a}\\cdot\\mathbf{b} = 0$.\n- **Cross (Vector) Product:** Outputs a 3D **vector perpendicular to both $\\mathbf{a}$ and $\\mathbf{b}$**:\n  $$\\mathbf{a}\\times\\mathbf{b} = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\end{vmatrix}, \\qquad |\\mathbf{a}\\times\\mathbf{b}| = |\\mathbf{a}||\\mathbf{b}|\\sin\\theta$$\n  - **Area of parallelogram** spanned by $\\mathbf{a}, \\mathbf{b}$ $= |\\mathbf{a}\\times\\mathbf{b}|$ (triangle area $= \\frac{1}{2}|\\mathbf{a}\\times\\mathbf{b}|$).',
        formula: '\\cos\\theta = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}, \\qquad \\text{Area}_{\\triangle} = \\frac{1}{2}|\\mathbf{a}\\times\\mathbf{b}|',
        keyIdea: 'Remember order matters in cross product: $\\mathbf{b} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{b})$!',
      },
      {
        heading: '3. Lines & Planes in 3D Space',
        explanation:
          '- **Line through $\\mathbf{a}$ along direction $\\mathbf{d}$:** $\\mathbf{r} = \\mathbf{a} + t\\mathbf{d}$.\n- **Plane through $\\mathbf{a}$ with normal $\\mathbf{n}$:** $(\\mathbf{r} - \\mathbf{a})\\cdot\\mathbf{n} = 0 \\implies ax + by + cz = d$.\nNote that the cross product of two vectors lying inside a plane instantly gives its **normal $\\mathbf{n}$**!',
      },
      {
        heading: '4. Vector Differentiation & Integration',
        explanation:
          'When a vector depends on a parameter $t$ (usually time), differentiate and integrate **component-by-component**:\n$$\\mathbf{r}(t) = x(t)\\mathbf{i} + y(t)\\mathbf{j} + z(t)\\mathbf{k} \\implies \\frac{d\\mathbf{r}}{dt} = x\'(t)\\mathbf{i} + y\'(t)\\mathbf{j} + z\'(t)\\mathbf{k}$$\nProduct rules still apply cleanly: $\\frac{d}{dt}(\\mathbf{u}\\cdot\\mathbf{v}) = \\mathbf{u}\'\\cdot\\mathbf{v} + \\mathbf{u}\\cdot\\mathbf{v}\'$ and $\\frac{d}{dt}(\\mathbf{u}\\times\\mathbf{v}) = \\mathbf{u}\'\\times\\mathbf{v} + \\mathbf{u}\\times\\mathbf{v}\'$ (keep the cross-product order!).',
      },
    ],
    commonMistakes: [
      'Reversing cross-product order: $\\mathbf{a}\\times\\mathbf{b} \\neq \\mathbf{b}\\times\\mathbf{a}$—it flips sign!',
      'Using $\\mathbf{a}\\cdot\\mathbf{b} = 0$ to check *parallelism*—zero dot product means **perpendicular**; parallel means $\\mathbf{a} = k\\mathbf{b}$ or $\\mathbf{a}\\times\\mathbf{b} = \\mathbf{0}$.',
      'Forgetting the arbitrary constant **vector $\\mathbf{c}$** (with 3 components!) when integrating a vector function.',
    ],
    workedExamples: [
      {
        id: 'math-vec-ex1',
        title: 'Angle Between Two Vectors & Perpendicular Check',
        problem: 'Given $\\mathbf{a} = (2, -1, 2)$ and $\\mathbf{b} = (1, 4, 1)$, check orthogonality and find the angle $\\theta$ between them.',
        solution:
          '1. $\\mathbf{a}\\cdot\\mathbf{b} = 2(1) + (-1)(4) + 2(1) = 2 - 4 + 2 = \\mathbf{0}$.\n2. Because the dot product is $0$ (and neither vector is zero), they are **orthogonal ($\\theta = 90^\\circ$)**!',
      },
      {
        id: 'math-vec-ex2',
        title: 'Cross Product, Normal Vector & Triangle Area',
        problem: 'Find $\\mathbf{a}\\times\\mathbf{b}$ and the area of the triangle with edges $\\mathbf{a} = (1, 2, 0)$ and $\\mathbf{b} = (0, 1, 3)$.',
        solution:
          '1. $\\mathbf{a}\\times\\mathbf{b} = (2\\cdot 3 - 0\\cdot 1)\\mathbf{i} - (1\\cdot 3 - 0\\cdot 0)\\mathbf{j} + (1\\cdot 1 - 2\\cdot 0)\\mathbf{k} = \\mathbf{6\\mathbf{i} - 3\\mathbf{j} + \\mathbf{k}}$.\n2. $|\\mathbf{a}\\times\\mathbf{b}| = \\sqrt{36 + 9 + 1} = \\sqrt{46}$.\n3. Triangle area $= \\mathbf{\\frac{\\sqrt{46}}{2}\\text{ sq units}}$.',
      },
      {
        id: 'math-vec-ex3',
        title: 'Vector Integration with Initial Condition',
        problem: 'Given $\\frac{d\\mathbf{v}}{dt} = 6t\\mathbf{i} + \\cos t\\,\\mathbf{j} - 2\\mathbf{k}$ and $\\mathbf{v}(0) = \\mathbf{i} + 4\\mathbf{k}$, find $\\mathbf{v}(t)$.',
        solution:
          'Integrate componentwise: $\\mathbf{v}(t) = 3t^2\\mathbf{i} + \\sin t\\,\\mathbf{j} - 2t\\mathbf{k} + \\mathbf{c}$.\nSet $t = 0$: $\\mathbf{v}(0) = \\mathbf{c} = \\mathbf{i} + 4\\mathbf{k}$.\nHence **$\\mathbf{v}(t) = (3t^2 + 1)\\mathbf{i} + \\sin t\\,\\mathbf{j} + (4 - 2t)\\mathbf{k}$**.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-vec-q1',
        difficulty: 'Foundation',
        prompt: 'Find the unit vector in the direction of $\\mathbf{u} = 3\\mathbf{i} - 4\\mathbf{j} + 12\\mathbf{k}$.',
        hint: 'Compute magnitude $|\\mathbf{u}| = \\sqrt{3^2 + (-4)^2 + 12^2}$ and divide each component by it.',
        answer: '$|\\mathbf{u}| = \\sqrt{9 + 16 + 144} = \\sqrt{169} = 13$. Unit vector $\\hat{\\mathbf{u}} = \\mathbf{\\frac{3}{13}\\mathbf{i} - \\frac{4}{13}\\mathbf{j} + \\frac{12}{13}\\mathbf{k}}$.',
      },
      {
        id: 'math-vec-q2',
        difficulty: 'Standard',
        prompt: 'For what value of $k$ are $\\mathbf{p} = 2\\mathbf{i} + k\\mathbf{j} - \\mathbf{k}$ and $\\mathbf{q} = 4\\mathbf{i} - 2\\mathbf{j} + 6\\mathbf{k}$ perpendicular?',
        hint: 'Set $\\mathbf{p}\\cdot\\mathbf{q} = 0$.',
        answer: '$2(4) + k(-2) + (-1)(6) = 8 - 2k - 6 = 0 \\implies 2 = 2k \\implies \\mathbf{k = 1}$.',
      },
      {
        id: 'math-vec-q3',
        difficulty: 'Standard',
        prompt: 'If $\\mathbf{r}(t) = (\\cos 2t)\\mathbf{i} + (\\sin 2t)\\mathbf{j} + 3t\\mathbf{k}$, prove that $\\mathbf{r}\'(t)$ is perpendicular to $\\mathbf{r}\'\'(t)$.',
        hint: 'Differentiate twice and compute the dot product $\\mathbf{r}\'\\cdot\\mathbf{r}\'\'$.',
        answer: '$\\mathbf{r}\'(t) = (-2\\sin 2t)\\mathbf{i} + (2\\cos 2t)\\mathbf{j} + 3\\mathbf{k}$; $\\mathbf{r}\'\'(t) = (-4\\cos 2t)\\mathbf{i} + (-4\\sin 2t)\\mathbf{j} + 0\\mathbf{k}$. Dot product $= 8\\sin 2t\\cos 2t - 8\\cos 2t\\sin 2t + 0 = \\mathbf{0}$.',
      },
      {
        id: 'math-vec-q4',
        difficulty: 'Exam',
        prompt: 'Find the Cartesian equation of the plane passing through $A(1, 0, 2)$, $B(2, 1, 1)$, and $C(0, 2, 3)$.',
        hint: 'Compute normal $\\mathbf{n} = \\overrightarrow{AB} \\times \\overrightarrow{AC}$, then enforce $(\\mathbf{r} - \\mathbf{a})\\cdot\\mathbf{n} = 0$.',
        answer: '$\\overrightarrow{AB} = (1, 1, -1)$, $\\overrightarrow{AC} = (-1, 2, 1)$. $\\mathbf{n} = \\overrightarrow{AB}\\times\\overrightarrow{AC} = (3, 0, 3) \\parallel (1, 0, 1)$. Using $A(1, 0, 2)$: $1(x) + 0(y) + 1(z) = 1 + 0 + 2 \\implies \\mathbf{x + z = 3}$.',
      },
    ],
    quickRecap: [
      'Dot product $\\mathbf{a}\\cdot\\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$ is 0 when vectors are perpendicular.',
      'Cross product $\\mathbf{a}\\times\\mathbf{b}$ gives a normal vector whose length equals the parallelogram area.',
      'Vector calculus differentiates and integrates each $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ component independently.',
      'Plane equation: $\\mathbf{r}\\cdot\\mathbf{n} = \\mathbf{a}\\cdot\\mathbf{n}$.',
    ],
  },

  'math-vi-vector-applications': {
    topicId: 'math-vi-vector-applications',
    overview:
      'Here Vectors meet Physics and Engineering head-on! Instead of solving $x, y, z$ equations separately, vector kinematics handles 3D trajectories in one unified symbol $\\mathbf{r}(t)$, dot products compute mechanical **Work Done** by slanted forces ($W = \\mathbf{F}\\cdot\\mathbf{d}$), and **Vector Projections** break any force cleanly into useful push vs sideways components.\n\nThis guide links directly to our 2D Physics Rigid-Body Lab.',
    sections: [
      {
        heading: '1. Vector Kinematics (Displacement, Velocity & Acceleration)',
        explanation:
          'If a particle’s position at time $t$ is $\\mathbf{r}(t)$:\n- **Displacement** from $t_1$ to $t_2$: $\\Delta\\mathbf{r} = \\mathbf{r}(t_2) - \\mathbf{r}(t_1)$.\n- **Velocity:** $\\mathbf{v}(t) = \\frac{d\\mathbf{r}}{dt}$ (Speed is the scalar magnitude $|\\mathbf{v}(t)|$!).\n- **Acceleration:** $\\mathbf{a}(t) = \\frac{d\\mathbf{v}}{dt} = \\frac{d^2\\mathbf{r}}{dt^2}$.\n\nGoing backwards: $\\mathbf{v}(t) = \\int \\mathbf{a}(t)\\,dt$ and $\\mathbf{r}(t) = \\int \\mathbf{v}(t)\\,dt$. Notice that circular motion has constant *speed* $|\\mathbf{v}|$, yet non-zero *centripetal acceleration* $\\mathbf{a}$ because $\\mathbf{v}$ changes direction!',
        formula: '\\mathbf{v}(t) = \\dot{\\mathbf{r}}(t), \\quad \\text{Speed} = |\\mathbf{v}|, \\quad \\mathbf{a}(t) = \\ddot{\\mathbf{r}}(t)',
      },
      {
        heading: '2. Work Done by a Force ($W = \\mathbf{F}\\cdot\\mathbf{d}$) & Power',
        explanation:
          'Only the component of force **along** the direction of motion does work! The Dot Product captures this automatically:\n$$W = \\mathbf{F}\\cdot\\mathbf{d} = |\\mathbf{F}||\\mathbf{d}|\\cos\\theta$$\nIf a force $\\mathbf{F}$ pushes an object moving at velocity $\\mathbf{v}$, the instantaneous **Power** delivered is $P = \\frac{dW}{dt} = \\mathbf{F}\\cdot\\mathbf{v}$. If $\\mathbf{F} \\perp \\mathbf{d}$, Work Done $= 0$ (e.g. gravity on a horizontal floor or magnetic force on a charge!).',
        formula: 'W = \\mathbf{F}\\cdot\\mathbf{d}, \\qquad P = \\mathbf{F}\\cdot\\mathbf{v}',
      },
      {
        heading: '3. Projection of a Vector onto Another',
        explanation:
          'How much of vector $\\mathbf{a}$ points in the direction of $\\mathbf{b}$?\n- **Scalar projection** (signed length along $\\hat{\\mathbf{b}}$): $\\text{comp}_{\\mathbf{b}}(\\mathbf{a}) = \\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{b}|} = \\mathbf{a}\\cdot\\hat{\\mathbf{b}}$.\n- **Vector projection** (actual shadow vector along $\\mathbf{b}$):\n  $$\\text{proj}_{\\mathbf{b}}(\\mathbf{a}) = \\left(\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{b}|^2}\\right)\\mathbf{b} = (\\mathbf{a}\\cdot\\hat{\\mathbf{b}})\\hat{\\mathbf{b}}$$',
        formula: '\\text{proj}_{\\mathbf{b}}(\\mathbf{a}) = \\left(\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\right)\\mathbf{b}',
        keyIdea: 'Watch the denominator of vector projection: it is $|\\mathbf{b}|^2 = \\mathbf{b}\\cdot\\mathbf{b}$ (no square root!), because one $|\\mathbf{b}|$ normalises the dot product and the second normalises $\\mathbf{b}$!',
      },
      {
        heading: '4. Relative Velocity & Closest Approach',
        explanation:
          'If ship $A$ has velocity $\\mathbf{v}_A$ and ship $B$ has $\\mathbf{v}_B$, the velocity of $A$ *relative to $B$* is $\\mathbf{v}_{A/B} = \\mathbf{v}_A - \\mathbf{v}_B$. Minimum separation occurs at the instant $t$ when the relative position vector $\\mathbf{r}_{A/B}(t)$ is perpendicular to $\\mathbf{v}_{A/B}$ (i.e. $\\mathbf{r}_{A/B}(t)\\cdot\\mathbf{v}_{A/B} = 0$, or simply minimise $|\\mathbf{r}_{A/B}(t)|^2$!).',
      },
    ],
    commonMistakes: [
      'Dividing by $|\\mathbf{b}|$ instead of $|\\mathbf{b}|^2$ when calculating the *vector* projection of $\\mathbf{a}$ onto $\\mathbf{b}$.',
      'Computing **displacement** as $\\mathbf{F}\\cdot(\\text{start point})$ instead of $\\mathbf{F}\\cdot(\\text{end} - \\text{start})$ when calculating Work Done.',
      'Confusing **velocity** (a vector) with **speed** (its scalar magnitude $|\\mathbf{v}|$).',
    ],
    workedExamples: [
      {
        id: 'math-appvec-ex1',
        title: 'Work Done Moving Between Two 3D Coordinates',
        problem: 'A force $\\mathbf{F} = 4\\mathbf{i} - 2\\mathbf{j} + 5\\mathbf{k}\\,\\text{N}$ moves a crate from $A(1, 2, 0)$ to $B(4, 5, -2)$ (in metres). Calculate the work done.',
        solution:
          '1. Displacement vector $\\mathbf{d} = \\overrightarrow{AB} = (4-1)\\mathbf{i} + (5-2)\\mathbf{j} + (-2-0)\\mathbf{k} = 3\\mathbf{i} + 3\\mathbf{j} - 2\\mathbf{k}$.\n2. Work $W = \\mathbf{F}\\cdot\\mathbf{d} = 4(3) + (-2)(3) + 5(-2) = 12 - 6 - 10 = \\mathbf{-4\\text{ J}}$ (force opposes motion slightly).',
      },
      {
        id: 'math-appvec-ex2',
        title: 'Vector Projection of $\\mathbf{a}$ onto $\\mathbf{b}$',
        problem: 'Find the vector projection of $\\mathbf{a} = (3, 4, 1)$ onto $\\mathbf{b} = (2, 1, -2)$.',
        solution:
          '1. $\\mathbf{a}\\cdot\\mathbf{b} = 3(2) + 4(1) + 1(-2) = 6 + 4 - 2 = 8$.\n2. $|\\mathbf{b}|^2 = 2^2 + 1^2 + (-2)^2 = 9$.\n3. $\\text{proj}_{\\mathbf{b}}(\\mathbf{a}) = \\frac{8}{9}(2\\mathbf{i} + \\mathbf{j} - 2\\mathbf{k}) = \\mathbf{\\left(\\frac{16}{9},\\; \\frac{8}{9},\\; -\\frac{16}{9}\\right)}$.',
      },
      {
        id: 'math-appvec-ex3',
        title: 'Integrating Acceleration to Find Position',
        problem: 'A drone has acceleration $\\mathbf{a}(t) = 2\\mathbf{i} - 6t\\mathbf{j}\\,\\text{m/s}^2$, $\\mathbf{v}(0) = 4\\mathbf{k}$, and $\\mathbf{r}(0) = \\mathbf{i}$. Find speed at $t = 1\\,\\text{s}$ and position $\\mathbf{r}(1)$.',
        solution:
          '1. $\\mathbf{v}(t) = 2t\\mathbf{i} - 3t^2\\mathbf{j} + 4\\mathbf{k}$. At $t = 1$: $\\mathbf{v}(1) = (2, -3, 4)$, so speed $= \\sqrt{4 + 9 + 16} = \\mathbf{\\sqrt{29}\\text{ m/s}}$.\n2. $\\mathbf{r}(t) = (t^2 + 1)\\mathbf{i} - t^3\\mathbf{j} + 4t\\mathbf{k} \\implies \\mathbf{r}(1) = \\mathbf{2\\mathbf{i} - \\mathbf{j} + 4\\mathbf{k}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-appvec-q1',
        difficulty: 'Foundation',
        prompt: 'A constant force $\\mathbf{F} = 10\\mathbf{i} + 4\\mathbf{j}\\,\\text{N}$ acts on a trolley moving with velocity $\\mathbf{v} = 3\\mathbf{i} - 2\\mathbf{j}\\,\\text{m/s}$. Find the instantaneous power $P$.',
        hint: 'Compute $P = \\mathbf{F}\\cdot\\mathbf{v}$.',
        answer: '$P = 10(3) + 4(-2) = 30 - 8 = \\mathbf{22\\text{ W}}$.',
      },
      {
        id: 'math-appvec-q2',
        difficulty: 'Standard',
        prompt: 'Find the scalar projection (component) of $\\mathbf{F} = (6, -3, 2)$ along $\\mathbf{d} = (4, 0, 3)$.',
        hint: 'Compute $\\frac{\\mathbf{F}\\cdot\\mathbf{d}}{|\\mathbf{d}|}$.',
        answer: '$\\mathbf{F}\\cdot\\mathbf{d} = 24 + 0 + 6 = 30$; $|\\mathbf{d}| = \\sqrt{16 + 9} = 5$. Scalar projection $= \\frac{30}{5} = \\mathbf{6}$.',
      },
      {
        id: 'math-appvec-q3',
        difficulty: 'Standard',
        prompt: 'Forces $\\mathbf{F}_1 = 3\\mathbf{i} - \\mathbf{j} + 2\\mathbf{k}$ and $\\mathbf{F}_2 = \\mathbf{i} + 5\\mathbf{j} + 4\\mathbf{k}$ act together to displace an object by $\\mathbf{d} = 2\\mathbf{i} + \\mathbf{j} - \\mathbf{k}$. Find the total work done.',
        hint: 'Compute resultant force $\\mathbf{F} = \\mathbf{F}_1 + \\mathbf{F}_2$, then dot with $\\mathbf{d}$.',
        answer: '$\\mathbf{F} = 4\\mathbf{i} + 4\\mathbf{j} + 6\\mathbf{k}$. $W = 4(2) + 4(1) + 6(-1) = 8 + 4 - 6 = \\mathbf{6\\text{ J}}$.',
      },
      {
        id: 'math-appvec-q4',
        difficulty: 'Exam',
        prompt: 'Ship $A$ starts at $(0, 10)\\,\\text{km}$ moving with $\\mathbf{v}_A = (6, 0)\\,\\text{km/h}$, while ship $B$ starts at $(0, 0)$ with $\\mathbf{v}_B = (0, 8)\\,\\text{km/h}$. Find the time $t$ and distance of closest approach.',
        hint: 'Write relative separation $\\mathbf{r}(t) = \\mathbf{r}_A(t) - \\mathbf{r}_B(t) = (6t,\\; 10 - 8t)$ and minimise $|\\mathbf{r}(t)|^2$.',
        answer: '$D^2(t) = 36t^2 + (10 - 8t)^2 = 100t^2 - 160t + 100$. Derivative $200t - 160 = 0 \\implies t = \\mathbf{0.8\\text{ h}}$. At $t = 0.8$: $D^2 = 100(0.64) - 128 + 100 = 36 \\implies D_{\\min} = \\mathbf{6\\text{ km}}$.',
      },
    ],
    quickRecap: [
      'Speed is $|\\mathbf{v}|$, while velocity $\\mathbf{v} = \\dot{\\mathbf{r}}$ keeps direction.',
      'Work done is $W = \\mathbf{F}\\cdot\\mathbf{d}$ (using displacement $\\text{end} - \\text{start}$).',
      'Vector projection along $\\mathbf{b}$ is $\\left(\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{|\\mathbf{b}|^2}\\right)\\mathbf{b}$.',
      'Closest approach between two moving bodies occurs when relative position is perpendicular to relative velocity.',
    ],
  },

  'math-vi-complex-numbers': {
    topicId: 'math-vi-complex-numbers',
    overview:
      'When solving $x^2 + 1 = 0$, extending the number line into a 2D plane by defining $i = \\sqrt{-1}$ ($i^2 = -1$) opens up one of the most useful tools in science: **Complex Numbers**. AC impedance in electronics, quantum wavefunctions, signal filtering, and fractals all depend on complex numbers.\n\nThis guide covers **Argand diagrams**, **Polar (Modulus–Argument) form**, **De Moivre’s Theorem** for powers and $n$-th roots, and **Euler’s Formula $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$**.',
    sections: [
      {
        heading: '1. Cartesian Form, Conjugates & The Argand Diagram',
        explanation:
          'A complex number $z = x + iy$ sits at coordinates $(x, y)$ on the **Argand diagram** (Real axis horizontal, Imaginary axis vertical).\n- **Conjugate:** $\\bar{z} = x - iy$ (reflects across the real axis).\n- **Division trick:** Multiply top and bottom by the **conjugate** of the denominator so $z\\bar{z} = x^2 + y^2$ becomes pure real!\n- **Conjugate Root Theorem:** Any polynomial with real coefficients that has complex root $a + bi$ MUST also have $a - bi$ as a root.',
      },
      {
        heading: '2. Modulus, Argument & Polar Form',
        explanation:
          'Write $z = x + iy$ by its distance $r$ from the origin and angle $\\theta$ (**Principal Argument** $-\\pi < \\theta \\le \\pi$):\n$$r = |z| = \\sqrt{x^2 + y^2}, \\qquad z = r(\\cos\\theta + i\\sin\\theta) = r\\operatorname{cis}\\theta$$\n\nAlways plot the quadrant of $(x, y)$ before finding $\\theta$! For example, $-1 + i$ lies in Quadrant II so $\\theta = \\frac{3\\pi}{4}$, NOT $-\\frac{\\pi}{4}$!\n\nMultiplying in polar form simply **multiplies moduli and adds arguments**: $z_1 z_2 = r_1 r_2\\operatorname{cis}(\\theta_1 + \\theta_2)$.',
        formula: 'z = r(\\cos\\theta + i\\sin\\theta), \\qquad |z_1 z_2| = |z_1||z_2|, \\quad \\arg(z_1 z_2) = \\arg z_1 + \\arg z_2',
      },
      {
        heading: '3. De Moivre’s Theorem & $n$-th Roots of Unity',
        explanation:
          'Raising polar form to any rational power $n$ gives **De Moivre’s Theorem**:\n$$\\left[r(\\cos\\theta + i\\sin\\theta)\\right]^n = r^n(\\cos(n\\theta) + i\\sin(n\\theta))$$\n\nTo find all **$n$ distinct $n$-th roots** of $z = r\\operatorname{cis}\\theta$, add multiples of $2\\pi$ before dividing the angle by $n$:\n$$w_k = r^{1/n}\\left[\\cos\\left(\\frac{\\theta + 2\\pi k}{n}\\right) + i\\sin\\left(\\frac{\\theta + 2\\pi k}{n}\\right)\\right], \\qquad k = 0, 1, \\dots, n-1$$\nNotice the $n$ roots form a regular $n$-sided polygon on the Argand circle!',
        formula: 'z^n = r^n(\\cos n\\theta + i\\sin n\\theta)',
        keyIdea: 'De Moivre’s Theorem also derives $\\cos(3\\theta)$ and $\\sin(3\\theta)$ identities instantly by expanding $(\\cos\\theta + i\\sin\\theta)^3$ and equating real/imaginary parts!',
      },
      {
        heading: '4. Euler’s Formula $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$',
        explanation:
          'Putting $i\\theta$ into the Maclaurin series for $e^x$ reveals **Euler’s Formula**:\n$$e^{i\\theta} = \\cos\\theta + i\\sin\\theta \\implies z = r e^{i\\theta}$$\nSetting $\\theta = \\pi$ gives Euler’s famous identity **$e^{i\\pi} + 1 = 0$**. Using $e^{i\\theta}$, we can also write $\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}$ and $\\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$—explaining why complex exponentials and hyperbolic functions look identical!',
      },
    ],
    commonMistakes: [
      'Getting $\\arg(-1 - i)$ wrong by trusting raw calculator $\\arctan(1) = \\pi/4$ instead of subtracting $\\pi$ for Quadrant III ($-3\\pi/4$).',
      'Forgetting the $+ 2\\pi k$ term when finding $n$-th roots—giving only 1 root instead of all $n$ evenly spaced roots.',
      'Forgetting $i^2 = -1$ when expanding $(a + bi)(c + di)$ or $(\\cos\\theta + i\\sin\\theta)^n$.',
    ],
    workedExamples: [
      {
        id: 'math-cplx-ex1',
        title: 'Polar Form & High Power via De Moivre’s Theorem',
        problem: 'Express $z = 1 - i\\sqrt{3}$ in polar form and compute $z^6$.',
        solution:
          '1. $(1, -\\sqrt{3})$ is in Quadrant IV: $r = \\sqrt{1 + 3} = 2$, $\\theta = -\\frac{\\pi}{3}$.\n2. $z = 2\\left(\\cos\\left(-\\frac{\\pi}{3}\\right) + i\\sin\\left(-\\frac{\\pi}{3}\\right)\\right) = 2e^{-i\\pi/3}$.\n3. By De Moivre: $z^6 = 2^6 e^{-i 2\\pi} = 64(\\cos(-2\\pi) + i\\sin(-2\\pi)) = \\mathbf{64}$.',
      },
      {
        id: 'math-cplx-ex2',
        title: 'Cube Roots of $z = -8i$',
        problem: 'Find all three cube roots of $-8i$ in polar and Cartesian form.',
        solution:
          '1. Write $-8i = 8\\operatorname{cis}\\left(-\\frac{\\pi}{2}\\right)$.\n2. $r^{1/3} = 8^{1/3} = 2$; angles are $\\frac{-\\pi/2 + 2\\pi k}{3}$ for $k = 0, 1, 2$:\n   - $k=0$: $\\theta = -\\frac{\\pi}{6} \\implies 2\\left(\\frac{\\sqrt{3}}{2} - \\frac{1}{2}i\\right) = \\mathbf{\\sqrt{3} - i}$\n   - $k=1$: $\\theta = \\frac{\\pi}{2} \\implies \\mathbf{2i}$\n   - $k=2$: $\\theta = \\frac{7\\pi}{6} \\implies \\mathbf{-\\sqrt{3} - i}$.',
      },
      {
        id: 'math-cplx-ex3',
        title: 'Locus in the Argand Plane',
        problem: 'Describe geometrically the locus of $z = x + iy$ satisfying $|z - (2 + 3i)| = 4$.',
        solution:
          '$|(x - 2) + i(y - 3)| = 4 \\implies (x - 2)^2 + (y - 3)^2 = 16$, which is a **circle centred at $(2, 3)$ with radius $4$**.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-cplx-q1',
        difficulty: 'Foundation',
        prompt: 'Express $\\frac{5 + i}{2 - i}$ in the form $a + bi$.',
        hint: 'Multiply numerator and denominator by the conjugate $2 + i$.',
        answer: '$\\frac{(5+i)(2+i)}{(2-i)(2+i)} = \\frac{10 + 7i + i^2}{4 + 1} = \\frac{9 + 7i}{5} = \\mathbf{1.8 + 1.4i}$.',
      },
      {
        id: 'math-cplx-q2',
        difficulty: 'Standard',
        prompt: 'Find the modulus and principal argument ($-\\pi < \\theta \\le \\pi$) of $z = -2 + 2i$.',
        hint: 'Plot $(-2, 2)$ in Quadrant II.',
        answer: '$|z| = \\sqrt{(-2)^2 + 2^2} = \\mathbf{2\\sqrt{2}}$; $\\arg(z) = \\pi - \\frac{\\pi}{4} = \\mathbf{\\frac{3\\pi}{4}}$.',
      },
      {
        id: 'math-cplx-q3',
        difficulty: 'Standard',
        prompt: 'Use Euler’s formula to evaluate $i^i$ (for the principal argument $\\theta = \\pi/2$).',
        hint: 'Write $i = e^{i\\pi/2}$ and raise to the $i$-th power.',
        answer: '$i^i = (e^{i\\pi/2})^i = e^{i^2 \\pi / 2} = \\mathbf{e^{-\\pi/2} \\approx 0.2079}$ (a real number!).',
      },
      {
        id: 'math-cplx-q4',
        difficulty: 'Exam',
        prompt: 'Use De Moivre’s Theorem to prove that $\\cos(3\\theta) = 4\\cos^3\\theta - 3\\cos\\theta$.',
        hint: 'Expand $(\\cos\\theta + i\\sin\\theta)^3$ with Binomial Theorem and equate real parts with $\\cos 3\\theta + i\\sin 3\\theta$.',
        answer: 'Real part of $(\\cos\\theta + i\\sin\\theta)^3$ is $\\cos^3\\theta - 3\\cos\\theta\\sin^2\\theta = \\cos^3\\theta - 3\\cos\\theta(1 - \\cos^2\\theta) = \\mathbf{4\\cos^3\\theta - 3\\cos\\theta}$.',
      },
    ],
    quickRecap: [
      'Divide complex numbers by multiplying top and bottom by the denominator’s conjugate.',
      'Polar form $z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$ simplifies powers, products, and roots.',
      'De Moivre’s Theorem requires adding $2\\pi k$ before dividing by $n$ to capture all $n$ roots.',
      'Euler’s formula $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ unifies algebra, trigonometry, and exponentials.',
    ],
  },

  'math-vi-statistics': {
    topicId: 'math-vi-statistics',
    overview:
      'When datasets contain 100 or 10,000 measurements grouped into frequency intervals (such as national exam scores, maize yields, or clinic ages), multiplying huge class midpoints directly causes arithmetic mistakes. Form VI Statistics teaches the fast, exact **Coding Method** for mean, variance, and standard deviation, plus interpolation formulas for **Quartiles and Percentiles** on grouped data.',
    sections: [
      {
        heading: '1. Grouped Data & The Coding Method for Mean',
        explanation:
          'For class intervals with midpoints $x_i$ and frequencies $f_i$ ($N = \\sum f_i$):\nChoose a convenient central midpoint as your **Assumed Mean $A$** and uniform class width **$c$** to define small coded integers:\n$$u_i = \\frac{x_i - A}{c}$$\nInstead of multiplying 4-digit numbers, work with tiny integers $u_i \\in \\{-2, -1, 0, 1, 2\\}$, then un-code back at the end:\n$$\\bar{x} = A + c\\,\\frac{\\sum f_i u_i}{N}$$',
        formula: 'u_i = \\frac{x_i - A}{c} \\implies \\bar{x} = A + c\\bar{u}',
        keyIdea: 'Pick the assumed mean $A$ near the middle class with the highest frequency—it shrinks $\\sum f u$ and reduces errors!',
      },
      {
        heading: '2. Variance & Standard Deviation by Coding',
        explanation:
          'Shifting every value by $-A$ does NOT change spread, while dividing by $c$ shrinks standard deviation by $c$ (and variance by $c^2$). Therefore:\n\n$$\\sigma_x^2 = c^2\\left[\\frac{\\sum f_i u_i^2}{N} - \\left(\\frac{\\sum f_i u_i}{N}\\right)^2\\right], \\qquad \\sigma_x = c\\sqrt{\\frac{\\sum f_i u_i^2}{N} - \\bar{u}^2}$$\n\nNotice how you simply compute the standard deviation of the small $u_i$ numbers and multiply by $c$ at the very end!',
        formula: '\\sigma_x = c\\sqrt{\\frac{\\sum f u^2}{N} - \\left(\\frac{\\sum f u}{N}\\right)^2}',
      },
      {
        heading: '3. Quartiles & Percentiles of Grouped Data',
        explanation:
          'Always use **true class boundaries** (e.g. if classes are `10–19`, `20–29`, lower boundary $L$ of `20–29` is **$19.5$**, class width $c = 10$!). To locate the **$k$-th percentile $P_k$** (where $Q_1 = P_{25}$, Median $Q_2 = P_{50}$, $Q_3 = P_{75}$):\n1. Compute position $p = \\frac{k}{100}N$ and find the first class whose **cumulative frequency** $\\ge p$.\n2. Linearly interpolate inside that class:\n$$P_k = L + \\left(\\frac{\\frac{k}{100}N - F_{\\text{prev}}}{f}\\right) c$$\nwhere $L$ is the lower class boundary, $F_{\\text{prev}}$ is cumulative frequency *before* the class, $f$ is the class frequency, and $c$ is true class width.\n\nThe **Interquartile Range (IQR)** $= Q_3 - Q_1$ measures the middle $50\\%$ spread.',
        formula: 'Q_1 = L + \\left(\\frac{0.25N - F_{\\text{prev}}}{f}\\right)c, \\qquad Q_3 = L + \\left(\\frac{0.75N - F_{\\text{prev}}}{f}\\right)c',
      },
    ],
    commonMistakes: [
      'Forgetting to multiply $\\bar{u}$ and $\\sigma_u$ by the class width $c$ (or forgetting $c^2$ on variance) when un-coding!',
      'Using the nominal lower limit `20` instead of the **true lower boundary** `19.5` (and width `9` instead of `10`) for discrete-gap classes like `10–19`, `20–29`.',
      'Dividing $\\sum f u^2$ by the number of *rows* (e.g. 5 classes) instead of $N = \\sum f_i$ (total frequency)!',
    ],
    workedExamples: [
      {
        id: 'math-stat-ex1',
        title: 'Coding Method for Mean & Standard Deviation',
        problem: 'Class midpoints $x$: $15, 25, 35, 45, 55$ ($c = 10$) have frequencies $f$: $4, 10, 16, 7, 3$ ($N = 40$). Find $\\bar{x}$ and $\\sigma$.',
        solution:
          '1. Pick assumed mean $A = 35$, so $u = (x - 35)/10 = -2, -1, 0, 1, 2$.\n2. Compute $fu$: $-8, -10, 0, 7, 6 \\implies \\sum fu = -5$.\n3. Compute $fu^2$: $16, 10, 0, 7, 12 \\implies \\sum fu^2 = 45$.\n4. **Mean:** $\\bar{x} = 35 + 10\\left(\\frac{-5}{40}\\right) = 35 - 1.25 = \\mathbf{33.75}$.\n5. **SD:** $\\sigma = 10\\sqrt{\\frac{45}{40} - \\left(\\frac{-5}{40}\\right)^2} = 10\\sqrt{1.125 - 0.015625} \\approx \\mathbf{10.53}$.',
      },
      {
        id: 'math-stat-ex2',
        title: 'Finding Median & IQR of Grouped Data',
        problem: 'Using the data in Example 1 with continuous classes $[10, 20), [20, 30), [30, 40), [40, 50), [50, 60)$, find $Q_1, Q_3$, and IQR.',
        solution:
          '1. Cumulative frequencies: $4, 14, 30, 37, 40$.\n2. **$Q_1$ position:** $0.25(40) = 10$ (in $[20, 30)$, $L=20, F_{\\text{prev}}=4, f=10$):\n   $Q_1 = 20 + \\left(\\frac{10 - 4}{10}\\right)(10) = \\mathbf{26}$.\n3. **$Q_3$ position:** $0.75(40) = 30$ (exact end of $[30, 40)$, $L=30, F_{\\text{prev}}=14, f=16$):\n   $Q_3 = 30 + \\left(\\frac{30 - 14}{16}\\right)(10) = \\mathbf{40}$.\n4. **IQR** $= 40 - 26 = \\mathbf{14}$.',
      },
      {
        id: 'math-stat-ex3',
        title: 'Computing the 90th Percentile ($P_{90}$)',
        problem: 'Find the 90th percentile $P_{90}$ for the same distribution ($N = 40$).',
        solution:
          'Position $= 0.90 \\times 40 = 36$, which falls in $[40, 50)$ ($L=40, F_{\\text{prev}}=30, f=7, c=10$).\n$P_{90} = 40 + \\left(\\frac{36 - 30}{7}\\right)(10) = 40 + 8.57 = \\mathbf{48.57}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-stat-q1',
        difficulty: 'Foundation',
        prompt: 'Classes are recorded as `20–24`, `25–29`, `30–34`. State the true lower boundary, upper boundary, midpoint, and class width $c$ of `25–29`.',
        hint: 'Split the gap between `24` and `25` at `24.5`, and between `29` and `30` at `29.5`.',
        answer: 'True boundaries: **$24.5$ to $29.5$**, Midpoint: **$27$**, Class width $c = 29.5 - 24.5 = \\mathbf{5}$.',
      },
      {
        id: 'math-stat-q2',
        difficulty: 'Standard',
        prompt: 'With $A = 50$, $c = 5$, $N = 50$, $\\sum fu = 20$, and $\\sum fu^2 = 120$, compute the mean $\\bar{x}$ and variance $\\sigma^2$.',
        hint: 'Use $\\bar{x} = A + c(\\sum fu / N)$ and $\\sigma^2 = c^2[\\sum fu^2 / N - \\bar{u}^2]$.',
        answer: '$\\bar{u} = 20/50 = 0.4 \\implies \\bar{x} = 50 + 5(0.4) = \\mathbf{52}$. Variance $\\sigma^2 = 25\\left[\\frac{120}{50} - 0.4^2\\right] = 25[2.4 - 0.16] = 25(2.24) = \\mathbf{56}$.',
      },
      {
        id: 'math-stat-q3',
        difficulty: 'Standard',
        prompt: 'A dataset has $\\bar{x} = 60$ and $\\sigma = 8$. If every score is multiplied by $1.5$ and increased by $10$, state the new mean and standard deviation.',
        hint: 'Mean both scales and shifts; SD only scales!',
        answer: 'New mean $= 1.5(60) + 10 = \\mathbf{100}$; New SD $= 1.5(8) = \\mathbf{12}$.',
      },
      {
        id: 'math-stat-q4',
        difficulty: 'Exam',
        prompt: 'A grouped frequency distribution ($N = 80$) has class $[40, 50)$ with $F_{\\text{prev}} = 16$ and $f = 24$. Find the median ($P_{50}$).',
        hint: 'Median position is $0.50(80) = 40$.',
        answer: 'Wait—check cumulative: $16 + 24 = 40$, so position $40$ is at the exact upper boundary of $[40, 50)$: $40 + \\left(\\frac{40 - 16}{24}\\right)(10) = \\mathbf{50}$.',
      },
    ],
    quickRecap: [
      'Coding $u = (x - A)/c$ simplifies grouped calculations: $\\bar{x} = A + c\\bar{u}$ and $\\sigma = c\\sigma_u$.',
      'Always convert gap-written intervals (`10–19`, `20–29`) to continuous true boundaries (`19.5`).',
      'Percentiles $P_k = L + \\frac{(kN/100) - F_{\\text{prev}}}{f}\\cdot c$; $Q_1 = P_{25}, \\text{Median} = P_{50}, Q_3 = P_{75}$.',
      'Interquartile Range $\\text{IQR} = Q_3 - Q_1$ resists extreme outliers.',
    ],
  },

  'math-vi-project': {
    topicId: 'math-vi-project',
    overview:
      'In Form VI, you complete the research project initiated in Form V—solving your mathematical model, validating predictions against real observations, quantifying error and limitations, and presenting a clear technical report (worth 7% CA).\n\nThis guide walks through data validation, residual analysis, sensitivity checks, and structuring a high-scoring final report.',
    sections: [
      {
        heading: '1. Solving & Validating Your Mathematical Model',
        explanation:
          'Never stop at producing a single equation! True mathematical validation tests how closely your formula predicts reality:\n- **Substitute independent data points:** Compare observed measurements $y_{\\text{obs}}$ against model predictions $y_{\\text{model}}$.\n- **Calculate percentage error:** $\\frac{|y_{\\text{obs}} - y_{\\text{model}}|}{|y_{\\text{obs}}|} \\times 100\\%$.\n- **Sensitivity Check:** If a key input (e.g. fuel cost or growth rate $k$) changes by $\\pm 10\\%$, how much does your optimal answer shift?',
        keyIdea: 'A small honest residual plot comparing "Predicted vs Actual" immediately elevates a project from average to distinction!',
      },
      {
        heading: '2. Interpreting Residuals & Limitations Honestly',
        explanation:
          'If your model consistently overpredicts at large values, state *why* (for instance: linear cost ignores bulk discounts, or exponential growth hits resource capacity). Suggest concrete mathematical upgrades—such as switching from exponential to logistic growth, or refining a 1-parameter curve to quadratic regression.',
      },
      {
        heading: '3. Standard TIE Final Report Structure',
        explanation:
          '1. **Title & Abstract:** 100-word summary of problem, method, and key numerical finding.\n2. **Introduction & Objectives:** Context, measurable questions, and definitions of variables with units.\n3. **Methodology & Assumptions:** Data collection tools, ethical permissions, and explicit simplifying assumptions.\n4. **Mathematical Analysis & Computation:** Step-by-step algebra/calculus/LP tables, graphs, and software checks.\n5. **Validation, Limitations & Recommendations:** Comparison against field reality and actionable conclusions for the community.',
      },
    ],
    commonMistakes: [
      'Hiding or smoothing away real field measurements that disagree slightly with your textbook curve—discussing *why* a 6% discrepancy occurred earns top marks.',
      'Dumping raw calculator or spreadsheet tables without units, axes labels, or a written conclusion answering the original problem.',
      'Forgetting sensitivity analysis on key assumptions (e.g., fuel price changes in a transportation model).',
    ],
    workedExamples: [
      {
        id: 'math-projvi-ex1',
        title: 'Validating a Cooling/Growth Model with Error Bounds',
        problem: 'A Newton-cooling model predicts $T(10) = 37.5^\\circ\\text{C}$, while a thermometer measured $39.0^\\circ\\text{C}$. Compute the percentage error and explain a physical cause.',
        solution:
          '1. Percentage error $= \\frac{|39.0 - 37.5|}{39.0} \\times 100\\% = \\mathbf{3.85\\%}$.\n2. **Physical explanation:** Room air temperature rose slightly near the mug, or a lid reduced evaporation heat loss compared to the initial 5-minute interval.',
      },
      {
        id: 'math-projvi-ex2',
        title: 'Sensitivity Analysis on a Transportation Model',
        problem: 'Suppose route $S_1 \\to D_1$ costs $10$ (thousand TZS/tonne) vs $S_2 \\to D_1$ at $12$. How much can fuel inflation raise $S_1\\to D_1$ before switching routes?',
        solution:
          'As long as $c_{11} + c_{22} < c_{12} + c_{21}$ (check net cost cycle $-8x$ in the 2×2 model), the corner remains optimal. If $c_{11}$ increases by $+8$, the slope becomes $0$ (tied optimum); above $+8$, optimal shipping flips to the opposite vertex!',
      },
      {
        id: 'math-projvi-ex3',
        title: 'Writing a Crisp Quantitative Conclusion',
        problem: 'Turn raw calculus output "$r = 1.47, A = 20.4$" into a decision-maker recommendation.',
        solution:
          '"To hold $10{,}000\\,\\text{L}$ using minimum steel sheet, build the cylindrical tank with radius $1.47\\,\\text{m}$ and height $1.47\\,\\text{m}$ ($A = 20.4\\,\\text{m}^2$), saving $14\\%$ steel compared to tall narrow $r = 1.0\\,\\text{m}$ commercial tanks."',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-projvi-q1',
        difficulty: 'Foundation',
        prompt: 'A model predicts monthly water usage of $420\\,\\text{m}^3$, while meter readings show $400\\,\\text{m}^3$. Compute the relative and percentage errors.',
        hint: 'Divide $|400 - 420|$ by the observed true reading $400$.',
        answer: 'Relative error $= \\frac{20}{400} = \\mathbf{0.05}$ (**$5\\%$**).',
      },
      {
        id: 'math-projvi-q2',
        difficulty: 'Standard',
        prompt: 'If you tested a population model $P(t) = 100 e^{0.2t}$ over 10 months and noticed the real curve bends downward after month 6, which improved DE model should you recommend?',
        hint: 'Look at Section 1 of Differential Equations Applications.',
        answer: 'Recommend the **Logistic Model** $\\frac{dP}{dt} = k P(M - P)$, which incorporates carrying capacity $M$ instead of unbounded exponential growth.',
      },
      {
        id: 'math-projvi-q3',
        difficulty: 'Standard',
        prompt: 'Why should graphs in your final report include units, clear legends, and plotted real data points alongside the fitted curve?',
        hint: 'Think about visual validation by a reader.',
        answer: 'Plotting observed scatter points next to the model curve lets any assessor visually verify goodness-of-fit, outliers, and unit scale immediately.',
      },
      {
        id: 'math-projvi-q4',
        difficulty: 'Exam',
        prompt: 'Draft a 3-sentence "Methodology & Validation" paragraph for a project optimising roof rainwater harvesting tank size using rainfall statistics.',
        hint: 'Mention data source, mathematical tools (integral accumulation / quartiles), and validation against dry-month demand.',
        answer: '"Monthly rainfall totals (mm) over 5 years were collected and summarised using grouped quartiles and mean coding. Roof catchment volume $V = \\eta A R$ was balanced against daily school demand using cumulative inflow–outflow curves to find the minimum tank capacity preventing dry-season shortage. Model accuracy was validated by simulating the worst recorded dry year, confirming $95\\%$ supply reliability with $<4\\%$ overflow error."',
      },
    ],
    quickRecap: [
      'Validate every mathematical model against genuine observations using percentage error.',
      'Perform sensitivity checks on key assumptions and costs.',
      'Explain discrepancies honestly and suggest higher-fidelity models as refinements.',
      'Present recommendations in clear physical units and practical community terms.',
    ],
  },
};
