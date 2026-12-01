import type { TopicStudyGuide } from './types';

export const MATH_EXTENSION_GUIDES: Record<string, TopicStudyGuide> = {
  'math-ext-number-theory': {
    topicId: 'math-ext-number-theory',
    overview:
      'Number Theory studies the hidden architecture of whole numbers—primes, divisibility, remainders, and exact algebraic proofs. Once dismissed as "pure math with zero practical use," today it guards every HTTPS bank transfer, mobile money transaction, and cryptographic signature on Earth.\n\nIn this broad guide you will master divisibility & the Euclidean Algorithm, modular clock arithmetic, Fermat’s Little Theorem, and the art of rigorous mathematical proof (direct, contrapositive, contradiction, and induction).',
    sections: [
      {
        heading: '1. Divisibility, Primes & Unique Factorization',
        explanation:
          'We write $a \\mid b$ ("$a$ divides $b$") when $b = k\\cdot a$ for some integer $k$. Every integer $n > 1$ is either **Prime** (exactly two positive divisors: $1$ and $n$) or **Composite**.\n\nBy the **Fundamental Theorem of Arithmetic**, every integer $> 1$ breaks down into **one unique product of prime powers** (e.g., $360 = 2^3 \\cdot 3^2 \\cdot 5^1$). That uniqueness underpins rational fractions, LCM/GCD, and modern encryption.',
        keyIdea: 'Every integer $> 1$ has one unique prime-factor fingerprint.',
      },
      {
        heading: '2. The Euclidean Algorithm (Fast GCD)',
        explanation:
          'How do you find $\\gcd(1071, 462)$ without factoring giant numbers? Euclid noticed that $\\gcd(a, b) = \\gcd(b, a \\bmod b)$!\n\nRepeat division with remainder until the remainder hits `0`—the **last non-zero remainder** is the exact GCD! Running Euclid backwards (**Extended Euclidean Algorithm**) finds integers $x, y$ such that $ax + by = \\gcd(a, b)$, which computes modular inverses instantly.',
        formula: '\\gcd(a, b) = \\gcd(b,\\; a \\bmod b), \\qquad \\text{stop when } b = 0.',
      },
      {
        heading: '3. Modular Arithmetic (Clock Math)',
        explanation:
          'Think of a 12-hour clock: 4 hours after 10 o’clock is 2 o’clock because $10 + 4 = 14 \\equiv 2 \\pmod{12}$. Formally, $a \\equiv b \\pmod{m}$ means $m \\mid (a - b)$ (they share the same remainder upon dividing by $m$).\n\nAddition, subtraction, and multiplication preserve congruences seamlessly: if $a \\equiv b \\pmod m$, then $a^k \\equiv b^k \\pmod m$—letting you reduce $7^{100} \\bmod 5$ in two lines!',
        keyIdea: 'Reduce large bases modulo $m$ BEFORE raising to big powers!',
      },
      {
        heading: '4. Fermat’s Little Theorem & Public-Key Cryptography',
        explanation:
          'If $p$ is prime and $p \\nmid a$, then:\n\n$$a^{p - 1} \\equiv 1 \\pmod p \\qquad \\text{and} \\qquad a^p \\equiv a \\pmod p$$\n\nThis gem (and Euler’s generalization $a^{\\phi(n)} \\equiv 1 \\pmod n$) is the exact engine making **RSA encryption** reversible!',
        formula: 'a^{p-1} \\equiv 1 \\pmod{p} \\quad (p \\text{ prime},\\; \\gcd(a,p)=1)',
      },
      {
        heading: '5. Four Essential Proof Techniques',
        explanation:
          '- **Direct Proof:** Chain known definitions step-by-step (`n = 2k -> n^2 = 4k^2`, still even).\n- **Contrapositive (`P => Q` equals `not Q => not P`):** Easier than direct proof when the hypothesis is messy.\n- **Proof by Contradiction:** Assume the opposite is true and force an impossibility (Euclid’s proof of infinite primes; irrationality of $\\sqrt{2}$).\n- **Mathematical Induction:** Prove the Base Case ($n=1$), assume true for $n=k$, and prove $n=k+1$ follows—just like tipping the first domino!',
      },
    ],
    commonMistakes: [
      'Dividing both sides of $ax \\equiv ay \\pmod m$ by $a$ when $\\gcd(a, m) \\neq 1$ (e.g., $2\\cdot 3 \\equiv 2\\cdot 0 \\pmod 6$, yet $3 \\not\\equiv 0 \\pmod 6$!).',
      'Forgetting the Base Case in Mathematical Induction—an induction step alone can prove false formulas if it never starts!',
      'Using Fermat’s Little Theorem when the modulus $m$ is *composite* instead of prime.',
    ],
    workedExamples: [
      {
        id: 'math-nt-ex1',
        title: 'Finding $\\gcd(252, 105)$ via Euclidean Algorithm',
        problem: 'Compute $\\gcd(252, 105)$ and $\\text{lcm}(252, 105)$.',
        solution:
          '1. $252 = 2(105) + 42$\n2. $105 = 2(42) + 21$\n3. $42 = 2(21) + 0$. Last non-zero remainder is **`21`**.\n4. $\\text{lcm}(252, 105) = \\frac{252 \\times 105}{21} = 12 \\times 105 = \\mathbf{1260}$.',
      },
      {
        id: 'math-nt-ex2',
        title: 'Remainder of $3^{50}$ Divided by $7$ (Fermat)',
        problem: 'Find $3^{50} \\bmod 7$.',
        solution:
          'Since $7$ is prime and $7 \\nmid 3$, Fermat’s Little Theorem gives $3^6 \\equiv 1 \\pmod 7$.\nWrite $50 = 6(8) + 2$:\n$$3^{50} = (3^6)^8 \\cdot 3^2 \\equiv 1^8 \\cdot 9 \\equiv \\mathbf{2} \\pmod 7$$',
      },
      {
        id: 'math-nt-ex3',
        title: 'Proof by Contradiction: Infinitely Many Primes',
        problem: 'Prove there is no largest prime number.',
        solution:
          'Suppose for contradiction there are only finitely many primes $p_1, p_2, \\dots, p_k$. Form $N = (p_1 p_2 \\cdots p_k) + 1 > 1$. Any prime dividing $N$ cannot be any $p_i$ (because dividing $N$ by $p_i$ leaves remainder $1$!). Thus a new prime exists, contradicting our finite list.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-nt-q1',
        difficulty: 'Foundation',
        prompt: 'Use the Euclidean Algorithm to find $\\gcd(462, 180)$.',
        hint: 'Divide 462 by 180, then keep dividing divisor by remainder.',
        answer: '$462 = 2(180)+102$; $180 = 1(102)+78$; $102 = 1(78)+24$; $78 = 3(24)+6$; $24 = 4(6)+0 \\implies \\gcd = \\mathbf{6}$.',
      },
      {
        id: 'math-nt-q2',
        difficulty: 'Standard',
        prompt: 'Find the last digit of $7^{2025}$ (hint: work modulo $10$).',
        hint: 'Check powers of $7 \\bmod 10$: $7^1\\equiv 7, 7^2\\equiv 9, 7^3\\equiv 3, 7^4\\equiv 1$.',
        answer: 'Since $7^4 \\equiv 1 \\pmod{10}$ and $2025 = 4(506) + 1$, $7^{2025} \\equiv (7^4)^{506} \\cdot 7^1 \\equiv 1 \\cdot 7 = \\mathbf{7}$.',
      },
      {
        id: 'math-nt-q3',
        difficulty: 'Standard',
        prompt: 'Prove by induction that $\\sum_{i=1}^n (2i - 1) = n^2$ for all integers $n \\ge 1$.',
        hint: 'Verify $n=1$, assume $\\sum_{i=1}^k(2i-1)=k^2$, then add $(2k+1)$.',
        answer: 'Base $n=1$: $1 = 1^2$. Assume true for $k$. For $k+1$: $\\sum_{i=1}^{k+1}(2i-1) = k^2 + (2k + 1) = (k + 1)^2$. Proven!',
      },
      {
        id: 'math-nt-q4',
        difficulty: 'Exam',
        prompt: 'Solve the linear congruence $5x \\equiv 3 \\pmod{11}$ for $x \\in \\{0, 1, \\dots, 10\\}$.',
        hint: 'Find the modular inverse of $5$ modulo $11$ (a number $a$ with $5a \\equiv 1 \\pmod{11}$).',
        answer: 'Notice $5 \\times 9 = 45 = 4(11) + 1 \\equiv 1 \\pmod{11}$. Multiply both sides by $9$: $x \\equiv 27 \\equiv \\mathbf{5} \\pmod{11}$. Check: $5(5)=25 = 22+3 \\equiv 3$.',
      },
    ],
    quickRecap: [
      'Every integer $> 1$ factors uniquely into primes.',
      'Euclid’s algorithm finds $\\gcd(a, b)$ in $O(\\log b)$ remainder steps.',
      'Modular arithmetic preserves addition and multiplication cleanly modulo $m$.',
      'Fermat’s Little Theorem ($a^{p-1} \\equiv 1 \\pmod p$) powers modular exponentiation and cryptography.',
      'Master direct, contrapositive, contradiction, and induction proof patterns.',
    ],
  },

  'math-ext-sequences-series': {
    topicId: 'math-ext-sequences-series',
    overview:
      'Infinite series explain how adding infinitely many shrinking slices can equal an exact finite number—like Zeno’s paradox, compound interest, or how calculators compute $\\sin(0.5)$ and $e^x$ to 16 decimal places in microseconds! This topic covers AP/GP progressions, telescoping sums, convergence tests, and Taylor/Maclaurin polynomial approximations.',
    sections: [
      {
        heading: '1. Arithmetic (AP), Geometric (GP) & Telescoping Sums',
        explanation:
          '- **Arithmetic Progression ($a, a+d, a+2d, \\dots$):** Constant difference $d$; sum $S_n = \\frac{n}{2}[2a + (n-1)d]$.\n- **Geometric Progression ($a, ar, ar^2, \\dots$):** Constant ratio $r$; finite sum $S_n = \\frac{a(1-r^n)}{1-r}$. When **$|r| < 1$**, the infinite sum converges cleanly to **$S_\\infty = \\frac{a}{1 - r}$**!\n- **Telescoping Sums:** Use partial fractions so consecutive terms cancel inside-out: $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$.',
        formula: 'S_\\infty = \\frac{a}{1 - r} \\quad (|r| < 1)',
        keyIdea: 'An infinite geometric series converges if and only if $|r| < 1$.',
      },
      {
        heading: '2. Convergence Tests for Infinite Series',
        explanation:
          'Even if terms $a_n \\to 0$, does $\\sum a_n$ stay finite? Famous surprise: the **Harmonic Series** $\\sum_{n=1}^\\infty \\frac{1}{n} = 1 + \\frac{1}{2} + \\frac{1}{3} + \\dots$ **diverges to $\\infty$**, whereas $\\sum \\frac{1}{n^2} = \\frac{\\pi^2}{6}$ converges!\n\n### Practical Convergence Toolkit\n- **$n$-th Term Divergence Test:** If $\\lim_{n\\to\\infty} a_n \\neq 0$, the series MUST diverge immediately!\n- **$p$-Series Test:** $\\sum \\frac{1}{n^p}$ converges iff **$p > 1$**.\n- **Ratio Test:** Compute $L = \\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right|$. If $L < 1$, converges absolutely; if $L > 1$, diverges.',
      },
      {
        heading: '3. Power Series & Radius of Convergence',
        explanation:
          'A **power series** $\\sum_{n=0}^\\infty c_n (x - a)^n$ acts like an infinitely long polynomial! Applying the Ratio Test determines its **Radius of Convergence $R$**—inside $|x - a| < R$ you can differentiate and integrate term-by-term just like a normal polynomial.',
      },
      {
        heading: '4. Maclaurin & Taylor Series Expansions',
        explanation:
          'By matching a smooth function’s value and all its derivatives at $x = a$, Brook Taylor found how to turn transcendental functions into simple polynomials:\n\n$$f(x) = f(a) + f\'(a)(x-a) + \\frac{f\'\'(a)}{2!}(x-a)^2 + \\frac{f\'\'\'(a)}{3!}(x-a)^3 + \\dots$$\n\nCentered at $a = 0$ (**Maclaurin Series**), four expansions run the world:\n- $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots$ (all $x$)\n- $\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots$ (notice odd powers!)\n- $\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots$ (even powers!)\n- $\\frac{1}{1 - x} = 1 + x + x^2 + x^3 + \\dots$ ($|x| < 1$)',
        formula: 'e^{i\\theta} = \\cos\\theta + i\\sin\\theta \\quad \\text{(Euler’s Formula straight from Maclaurin!)}',
        keyIdea: 'Notice how $\\sin x \\approx x$ and $\\cos x \\approx 1 - x^2/2$ for small angles come straight from cutting off Maclaurin series!',
      },
    ],
    commonMistakes: [
      'Thinking $\\lim_{n\\to\\infty} a_n = 0$ proves a series converges—false! Look at $\\sum 1/n$ (terms go to 0, yet sum diverges).',
      'Forgetting factorials ($n!$) in the denominators of Taylor/Maclaurin series.',
      'Plugging $x = 2$ into $\\frac{1}{1-x} = 1 + x + x^2 + \\dots$, which ONLY holds for $|x| < 1$.',
    ],
    workedExamples: [
      {
        id: 'math-seq-ex1',
        title: 'Summing a Telescoping Series',
        problem: 'Evaluate $\\sum_{k=1}^{99} \\frac{1}{k(k+1)}$.',
        solution:
          'Split by partial fractions: $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$.\nWrite out terms: $(1 - \\frac{1}{2}) + (\\frac{1}{2} - \\frac{1}{3}) + \\dots + (\\frac{1}{99} - \\frac{1}{100})$.\nAll inner pairs cancel, leaving $1 - \\frac{1}{100} = \\mathbf{\\frac{99}{100}}$.',
      },
      {
        id: 'math-seq-ex2',
        title: 'Finding Radius of Convergence via Ratio Test',
        problem: 'Find the radius of convergence $R$ for $\\sum_{n=0}^\\infty \\frac{x^n}{3^n (n+1)}$.',
        solution:
          'Ratio: $\\lim_{n\\to\\infty} \\left|\\frac{x^{n+1}}{3^{n+1}(n+2)} \\cdot \\frac{3^n(n+1)}{x^n}\\right| = \\frac{|x|}{3} \\lim \\frac{n+1}{n+2} = \\frac{|x|}{3}$.\nConverges when $\\frac{|x|}{3} < 1 \\implies |x| < 3$, so **$R = 3$**.',
      },
      {
        id: 'math-seq-ex3',
        title: 'Approximating $\\cos(0.2)$ Without a Calculator',
        problem: 'Use the first three terms of the Maclaurin series for $\\cos x$ to estimate $\\cos(0.2)$.',
        solution:
          '$\\cos(0.2) \\approx 1 - \\frac{0.2^2}{2} + \\frac{0.2^4}{24} = 1 - 0.02 + \\frac{0.0016}{24} \\approx 0.980067$ (accurate to 7 decimal places!).',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-seq-q1',
        difficulty: 'Foundation',
        prompt: 'Find the infinite sum $12 + 4 + \\frac{4}{3} + \\frac{4}{9} + \\dots$.',
        hint: 'Geometric series with $a = 12$ and $r = 1/3$.',
        answer: 'Since $|r| = 1/3 < 1$, $S_\\infty = \\frac{12}{1 - 1/3} = \\frac{12}{2/3} = \\mathbf{18}$.',
      },
      {
        id: 'math-seq-q2',
        difficulty: 'Standard',
        prompt: 'Test whether $\\sum_{n=1}^\\infty \\frac{n^2}{5n^2 + 1}$ converges or diverges.',
        hint: 'Check $\\lim_{n\\to\\infty} a_n$ first!',
        answer: '$\\lim_{n\\to\\infty} \\frac{n^2}{5n^2 + 1} = \\frac{1}{5} \\neq 0$. By the **$n$-th Term Divergence Test**, the series **diverges**.',
      },
      {
        id: 'math-seq-q3',
        difficulty: 'Standard',
        prompt: 'Integrate $\\frac{1}{1 + x} = 1 - x + x^2 - x^3 + \\dots$ term-by-term to obtain the Maclaurin series for $\\ln(1 + x)$.',
        hint: 'Integrate each power $x^k$ into $x^{k+1}/(k+1)$ and check value at $x=0$.',
        answer: '$\\ln(1 + x) = \\mathbf{x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\frac{x^4}{4} + \\dots}$ for $-1 < x \\le 1$.',
      },
      {
        id: 'math-seq-q4',
        difficulty: 'Exam',
        prompt: 'Use Maclaurin series to evaluate $\\lim_{x \\to 0} \\frac{\\sin x - x}{x^3}$ without L’Hôpital’s rule.',
        hint: 'Replace $\\sin x$ with $x - \\frac{x^3}{6} + \\frac{x^5}{120} - \\dots$.',
        answer: '$\\frac{(x - x^3/6 + x^5/120 - \\dots) - x}{x^3} = -\\frac{1}{6} + \\frac{x^2}{120} - \\dots \\to \\mathbf{-\\frac{1}{6}}$ as $x \\to 0$.',
      },
    ],
    quickRecap: [
      'Infinite GP converges to $\\frac{a}{1-r}$ iff $|r| < 1$.',
      'Always check $\\lim a_n = 0$ first, then use $p$-series or Ratio Test.',
      'Taylor/Maclaurin expansions approximate smooth functions cleanly via derivatives at one point.',
      'Maclaurin expansions explain Euler’s formula $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ and fast limits.',
    ],
  },

  'math-ext-linear-algebra': {
    topicId: 'math-ext-linear-algebra',
    overview:
      'Matrices are not just grids of numbers—every matrix is a **geometric transformation** that rotates, scales, shears, or projects space! Linear Algebra generalizes 2D/3D vectors into $n$-dimensional **Vector Spaces** and introduces **Eigenvalues and Eigenvectors**, the single most important matrix tool behind structural vibrations, Google PageRank, principal component analysis (PCA), and quantum mechanics.',
    sections: [
      {
        heading: '1. Vector Spaces, Span, Linear Independence & Basis',
        explanation:
          '- **Span:** The set of all linear combinations $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\dots + c_k\\mathbf{v}_k$.\n- **Linear Independence:** No vector in the set can be written as a combo of the others ($c_1\\mathbf{v}_1 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0}$ forces every $c_i = 0$).\n- **Basis & Dimension:** A minimal spanning set of linearly independent vectors—the number of basis vectors is the **Dimension** (e.g., $\\{\\mathbf{i}, \\mathbf{j}, \\mathbf{k}\\}$ gives $\\mathbb{R}^3$ dimension 3).',
        keyIdea: 'A basis gives every point in space one unique coordinate address.',
      },
      {
        heading: '2. Matrices as Linear Transformations & Rank–Nullity',
        explanation:
          'Multiplying $A\\mathbf{x}$ maps vectors cleanly while keeping lines straight and origin fixed: $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$.\n- **Column Space / Rank($A$):** Number of independent columns (= dimension of output image).\n- **Null Space / Nullity($A$):** Vectors squashed to zero ($A\\mathbf{x} = \\mathbf{0}$).\n- **Rank–Nullity Theorem:** For an $m \\times n$ matrix, $\\text{Rank}(A) + \\text{Nullity}(A) = n$. When $\\det(A) \\neq 0$ (square full-rank), Nullity is `0` and $A^{-1}$ exists!',
        formula: '\\text{rank}(A) + \\text{nullity}(A) = n',
      },
      {
        heading: '3. Eigenvalues ($\\lambda$) & Eigenvectors ($\\mathbf{v}$)',
        explanation:
          'When a matrix $A$ stretches or squashes space, most vectors rotate off their original line. Special directions called **Eigenvectors** $\\mathbf{v} \\neq \\mathbf{0}$ stay **pointing along their exact same line**, only scaling by an **Eigenvalue $\\lambda$**:\n\n$$A\\mathbf{v} = \\lambda\\mathbf{v} \\iff (A - \\lambda I)\\mathbf{v} = \\mathbf{0}$$\n\nFor a non-zero $\\mathbf{v}$ to exist, the matrix $(A - \\lambda I)$ MUST be singular—giving the **Characteristic Equation**: $\\det(A - \\lambda I) = 0$!',
        formula: '\\det(A - \\lambda I) = 0, \\qquad \\text{Trace}(A) = \\sum \\lambda_i, \\quad \\det(A) = \\prod \\lambda_i',
        keyIdea: 'Quick check for 2x2 eigenvalues: their sum ALWAYS equals Trace ($a + d$), and their product equals $\\det(A)$!',
      },
      {
        heading: '4. Diagonalization ($A = P D P^{-1}$) & Fast Matrix Powers',
        explanation:
          'If an $n \\times n$ matrix has $n$ independent eigenvectors, pack them as columns of $P$ and eigenvalues on diagonal matrix $D$. Then $A = P D P^{-1}$—making computing $A^{100}$ effortless: $A^{100} = P D^{100} P^{-1}$ (just raise diagonal numbers $\\lambda_i^{100}$!). Powers of Markov transition matrices and coupled ODE systems solve instantly this way.',
      },
    ],
    commonMistakes: [
      'Forgetting that an eigenvector MUST be non-zero ($\\mathbf{v} \\neq \\mathbf{0}$) even though eigenvalue $\\lambda = 0$ is completely valid!',
      'Using $\\det(A + \\lambda I)$ instead of $\\det(A - \\lambda I)$, flipping the sign of every eigenvalue.',
      'Assuming every matrix is diagonalizable (repeated eigenvalues sometimes lack enough independent eigenvectors).',
    ],
    workedExamples: [
      {
        id: 'math-la-ex1',
        title: 'Finding Eigenvalues & Eigenvectors of a $2\\times 2$ Matrix',
        problem: 'Find the eigenvalues and eigenvectors of $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$.',
        solution:
          '1. **Characteristic equation:** $\\det\\begin{pmatrix} 4-\\lambda & 1 \\\\ 2 & 3-\\lambda \\end{pmatrix} = (4-\\lambda)(3-\\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 5)(\\lambda - 2) = 0$.\n   Eigenvalues: **$\\lambda_1 = 5, \\; \\lambda_2 = 2$** (Check: $5+2 = 7 = \\text{Trace}$, $5\\times 2 = 10 = \\det$). \n2. For $\\lambda_1 = 5$: $(A - 5I)\\mathbf{v} = \\begin{pmatrix}-1 & 1\\\\ 2 & -2\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\mathbf{0} \\implies x = y$, so $\\mathbf{v}_1 = \\begin{pmatrix}1\\\\1\\end{pmatrix}$.\n3. For $\\lambda_2 = 2$: $\\begin{pmatrix}2 & 1\\\\ 2 & 1\\end{pmatrix}\\mathbf{v}=\\mathbf{0} \\implies 2x + y = 0$, so $\\mathbf{v}_2 = \\begin{pmatrix}1\\\\-2\\end{pmatrix}$.',
      },
      {
        id: 'math-la-ex2',
        title: 'Applying Rank–Nullity to a $3\\times 4$ System',
        problem: 'A $3\\times 4$ matrix $M$ has rank `2`. What is the dimension of its solution space for $M\\mathbf{x} = \\mathbf{0}$?',
        solution:
          'By Rank–Nullity, $\\text{Nullity}(M) = n - \\text{Rank}(M) = 4 - 2 = \\mathbf{2}$ (a 2D plane of solutions!).',
      },
      {
        id: 'math-la-ex3',
        title: 'Testing Linear Independence in $\\mathbb{R}^2$',
        problem: 'Are $\\mathbf{u} = (2, 4)$ and $\\mathbf{v} = (-3, -6)$ linearly independent?',
        solution:
          'No—notice $\\mathbf{v} = -\\frac{3}{2}\\mathbf{u}$, or $\\det\\begin{pmatrix}2 & -3\\\\4 & -6\\end{pmatrix} = -12 - (-12) = 0$. They lie on the same line (**linearly dependent**).',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-la-q1',
        difficulty: 'Foundation',
        prompt: 'Without solving the quadratic, what are the sum and product of the eigenvalues of $\\begin{pmatrix} 6 & 2 \\\\ -1 & 4 \\end{pmatrix}$?',
        hint: 'Use Trace and Determinant.',
        answer: 'Sum $= \\text{Trace} = 6 + 4 = \\mathbf{10}$; Product $= \\det = (6)(4) - (2)(-1) = \\mathbf{26}$.',
      },
      {
        id: 'math-la-q2',
        difficulty: 'Standard',
        prompt: 'Find both eigenvalues of $B = \\begin{pmatrix} 3 & 0 \\\\ 5 & -1 \\end{pmatrix}$.',
        hint: 'Eigenvalues of any triangular matrix sit right on the main diagonal!',
        answer: '$\\det(B - \\lambda I) = (3 - \\lambda)(-1 - \\lambda) = 0 \\implies \\lambda = \\mathbf{3, -1}$.',
      },
      {
        id: 'math-la-q3',
        difficulty: 'Standard',
        prompt: 'Explain geometrically what $\\det(A) = 0$ means for a linear transformation $T(\\mathbf{x}) = A\\mathbf{x}$ in $\\mathbb{R}^2$.',
        hint: 'Think area scaling factor and collapsed dimension.',
        answer: '$|\\det(A)|$ is the area scaling factor. When $\\det(A) = 0$, the transformation collapses the 2D plane onto a 1D line or single origin point—so information is lost and $A$ has no inverse.',
      },
      {
        id: 'math-la-q4',
        difficulty: 'Exam',
        prompt: 'Show why if $\\lambda = 0$ is an eigenvalue of $A$, then $A$ cannot be invertible.',
        hint: 'Plug $\\lambda = 0$ into $A\\mathbf{v} = \\lambda\\mathbf{v}$ or $\\det(A - \\lambda I) = 0$.',
        answer: 'If $\\lambda = 0$ is an eigenvalue, there exists $\\mathbf{v} \\neq \\mathbf{0}$ with $A\\mathbf{v} = \\mathbf{0}$ (non-trivial null space), equivalently $\\det(A - 0I) = \\det(A) = 0$, so $A^{-1}$ does not exist.',
      },
    ],
    quickRecap: [
      'A Basis is a linearly independent spanning set whose size equals Space Dimension.',
      'Rank + Nullity = number of columns $n$.',
      'Eigenvectors keep their direction under $A$ ($A\\mathbf{v} = \\lambda\\mathbf{v}$); found via $\\det(A - \\lambda I) = 0$.',
      'Diagonalization $A = PDP^{-1}$ turns matrix powers and coupled systems into simple scalar algebra.',
    ],
  },

  'math-ext-multivariable': {
    topicId: 'math-ext-multivariable',
    overview:
      'Real-world physics fields, weather maps, economics cost functions, and AI neural networks depend on *many* variables at once—not just $y = f(x)$, but $z = f(x, y)$ or $L(w_1, w_2, \\dots, w_n)$. Multivariable Calculus extends derivatives into **Partial Derivatives**, steepest-ascent **Gradient vectors ($\\nabla f$)**, constrained optimization (**Lagrange Multipliers**), and **Double Integrals** for 3D volumes.',
    sections: [
      {
        heading: '1. Functions of Several Variables & Partial Derivatives',
        explanation:
          'Imagine hiking a hilly terrain at height $z = f(x, y)$. Walking strictly East ($x$-direction) while holding $y$ frozen measures $\\frac{\\partial f}{\\partial x}$; walking strictly North ($y$-direction) while holding $x$ frozen measures $\\frac{\\partial f}{\\partial y}$.\n\n### Rule to Compute Partial Derivatives\nTo find $\\frac{\\partial f}{\\partial x}$ (written $f_x$), differentiate normally with respect to $x$ while treating **$y$ as an ordinary constant**!',
        formula: 'f(x,y) = x^3 y + \\sin(y) \\implies f_x = 3x^2 y,\\quad f_y = x^3 + \\cos(y)',
        keyIdea: 'Partial derivative $f_x$: differentiate wrt $x$ while pretending every other variable is a fixed number like `5`.',
      },
      {
        heading: '2. The Gradient Vector ($\\nabla f$) & Directional Derivatives',
        explanation:
          'Pack all partial derivatives into one vector called the **Gradient**:\n\n$$\\nabla f(x, y) = \\left\\langle \\frac{\\partial f}{\\partial x},\\; \\frac{\\partial f}{\\partial y} \\right\\rangle$$\n\nTwo geometric superpowers:\n1. **Steepest Ascent:** $\\nabla f$ points straight uphill in the direction $f$ increases fastest! Conversely, **$-\\nabla f$ points steepest downhill**—which is literally **Gradient Descent** in Machine Learning!\n2. **Directional Slope:** Along any unit direction $\\hat{\\mathbf{u}}$, the slope is $D_{\\hat{\\mathbf{u}}} f = \\nabla f \\cdot \\hat{\\mathbf{u}}$.',
        formula: 'D_{\\hat{\\mathbf{u}}} f = \\nabla f \\cdot \\hat{\\mathbf{u}}, \\qquad \\max\\text{ slope} = \\|\\nabla f\\|',
      },
      {
        heading: '3. Local Extrema, Saddle Points & Second Derivative Test',
        explanation:
          'At flat critical points where **$\\nabla f = \\mathbf{0}$** ($f_x = 0$ and $f_y = 0$), compute the Hessian determinant $D = f_{xx} f_{yy} - (f_{xy})^2$:\n- $D > 0, f_{xx} > 0$: **Local Minimum** (bowl bottom)\n- $D > 0, f_{xx} < 0$: **Local Maximum** (hilltop)\n- $D < 0$: **Saddle Point** (like a horse saddle / mountain pass—goes up in one direction and down in another!)',
      },
      {
        heading: '4. Constrained Optimization (Lagrange Multipliers)',
        explanation:
          'Want to maximize crop box volume $f(x, y)$ subject to a fixed fence budget $g(x, y) = c$? At the optimal boundary point, the hill contours and constraint curve kiss tangentially—meaning their gradient vectors point along the same line:\n\n$$\\nabla f(x, y) = \\lambda \\nabla g(x, y) \\quad \\text{together with} \\quad g(x, y) = c$$',
        keyIdea: 'Lagrange multipliers solve constrained max/min by setting $\\nabla f = \\lambda \\nabla g$.',
      },
      {
        heading: '5. Double Integrals (Volume Under a Surface)',
        explanation:
          'Just as $\\int_a^b f(x)\\,dx$ finds area under a 2D curve, $\\iint_R f(x, y)\\,dy\\,dx$ slices a 3D roof into vertical columns and sums the **volume** beneath $z = f(x, y)$—computed inside-out by integrating wrt $y$ (holding $x$ constant), then wrt $x$ (**Fubini’s Theorem**).',
      },
    ],
    commonMistakes: [
      'Forgetting to normalize direction vector $\\mathbf{v}$ into a **unit vector** $\\hat{\\mathbf{u}} = \\mathbf{v}/\\|\\mathbf{v}\\|$ before dotting with $\\nabla f$.',
      'Applying ordinary product/quotient rules carelessly when differentiating wrt $x$ instead of treating pure $y$-terms like constants ($\\frac{\\partial}{\\partial x}(y^3) = 0$!).',
      'Assuming every point where $\\nabla f = \\mathbf{0}$ is a max or min—forgetting **Saddle Points** when $D < 0$.',
    ],
    workedExamples: [
      {
        id: 'math-mvc-ex1',
        title: 'Gradient & Direction of Steepest Ascent',
        problem: 'For temperature $T(x, y) = x^2 y + 3y^2$, find $\\nabla T(2, 1)$ and the slope moving toward $(3, 3)$ from $(2, 1)$.',
        solution:
          '1. $T_x = 2xy$, $T_y = x^2 + 6y$. At $(2,1)$: $\\nabla T(2,1) = \\langle 4, 10 \\rangle$.\n2. Direction vector $\\mathbf{v} = \\langle 1, 2 \\rangle$, length $\\sqrt{5}$, unit $\\hat{\\mathbf{u}} = \\langle 1/\\sqrt{5}, 2/\\sqrt{5} \\rangle$.\n3. Directional derivative $= \\langle 4, 10 \\rangle \\cdot \\frac{1}{\\sqrt{5}}\\langle 1, 2 \\rangle = \\frac{4 + 20}{\\sqrt{5}} = \\mathbf{\\frac{24}{\\sqrt{5}}}$.',
      },
      {
        id: 'math-mvc-ex2',
        title: 'Lagrange Multipliers: Max Product for Fixed Sum',
        problem: 'Maximize $f(x, y) = xy$ subject to $x + y = 20$.',
        solution:
          '$\\nabla f = \\langle y, x \\rangle$, $\\nabla g = \\langle 1, 1 \\rangle$. Setting $\\nabla f = \\lambda \\nabla g$ gives $y = \\lambda$ and $x = \\lambda$, so $x = y$. Plugging into $x+y=20$ yields $x = y = \\mathbf{10}$, max product = **100**.',
      },
      {
        id: 'math-mvc-ex3',
        title: 'Evaluating a Double Integral',
        problem: 'Compute $\\int_0^2 \\int_0^1 (3x^2 + 2y)\\,dy\\,dx$.',
        solution:
          '1. Inner wrt $y$: $[3x^2 y + y^2]_0^1 = 3x^2 + 1$.\n2. Outer wrt $x$: $\\int_0^2 (3x^2 + 1)\\,dx = [x^3 + x]_0^2 = 8 + 2 = \\mathbf{10}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-mvc-q1',
        difficulty: 'Foundation',
        prompt: 'Find both first-order partial derivatives $f_x$ and $f_y$ of $f(x, y) = 4x^3 y^2 - 5y + 7$.',
        hint: 'Hold $y$ constant for $f_x$, and hold $x$ constant for $f_y$.',
        answer: '$f_x = \\mathbf{12x^2 y^2}$, and $f_y = \\mathbf{8x^3 y - 5}$.',
      },
      {
        id: 'math-mvc-q2',
        difficulty: 'Standard',
        prompt: 'Classify the critical point $(0, 0)$ of $f(x, y) = x^2 - y^2$.',
        hint: 'Compute $D = f_{xx} f_{yy} - f_{xy}^2$.',
        answer: '$f_{xx}=2, f_{yy}=-2, f_{xy}=0 \\implies D = -4 < 0$, so $(0,0)$ is a **Saddle Point**.',
      },
      {
        id: 'math-mvc-q3',
        difficulty: 'Standard',
        prompt: 'In which direction does $f(x, y) = e^x \\cos y$ decrease fastest at $(0, 0)$?',
        hint: 'Fastest decrease is along $-\\nabla f$.',
        answer: '$\\nabla f = \\langle e^x\\cos y, -e^x\\sin y \\rangle$. At $(0,0)$, $\\nabla f = \\langle 1, 0 \\rangle$, so steepest descent is **$\\langle -1, 0 \\rangle$** (negative $x$-axis).',
      },
      {
        id: 'math-mvc-q4',
        difficulty: 'Exam',
        prompt: 'Explain how the **Gradient Descent** update rule $\\mathbf{w}_{\\text{new}} = \\mathbf{w} - \\eta \\nabla L(\\mathbf{w})$ trains machine learning weights.',
        hint: 'Combine steepest descent with step size $\\eta$.',
        answer: 'The loss $L(\\mathbf{w})$ depends on millions of weights. $\\nabla L$ points toward fastest error increase, so stepping opposite ($-\\nabla L$) scaled by learning rate $\\eta$ systematically moves weights downhill toward a minimum error valley.',
      },
    ],
    quickRecap: [
      'Partial derivatives differentiate one variable at a time while holding others constant.',
      'Gradient $\\nabla f$ points steepest uphill; $-\\nabla f$ powers ML Gradient Descent.',
      'Check $D = f_{xx}f_{yy} - f_{xy}^2$ to tell maxima, minima, and saddle points apart.',
      'Lagrange multipliers solve constrained optimization via $\\nabla f = \\lambda \\nabla g$.',
    ],
  },

  'math-ext-fourier-laplace': {
    topicId: 'math-ext-fourier-laplace',
    overview:
      'Differential equations govern electrical RLC circuits, mechanical shock absorbers, audio equalizers, and heat diffusion—but solving them directly with calculus gets painful when sudden switches or square-wave pulses hit. **Laplace Transforms** turn differential calculus into effortless algebra, while **Fourier Series** split any jagged repeating wave into pure sine and cosine harmonics.',
    sections: [
      {
        heading: '1. The Laplace Transform Idea ($t$-Domain $\\to$ $s$-Domain)',
        explanation:
          'Defined by $\\mathcal{L}\\{f(t)\\} = F(s) = \\int_0^\\infty e^{-st} f(t)\\,dt$, the Laplace transform converts tricky time-domain derivatives into simple multiplication by $s$!\n\n### Essential Transform Pairs\n- $\\mathcal{L}\\{1\\} = \\frac{1}{s}$, $\\;\\mathcal{L}\\{t^n\\} = \\frac{n!}{s^{n+1}}$\n- $\\mathcal{L}\\{e^{at}\\} = \\frac{1}{s - a}$\n- $\\mathcal{L}\\{\\sin(\\omega t)\\} = \\frac{\\omega}{s^2 + \\omega^2}$, $\\;\\mathcal{L}\\{\\cos(\\omega t)\\} = \\frac{s}{s^2 + \\omega^2}$\n- **Derivative Rule:** $\\mathcal{L}\\{y\'(t)\\} = sY(s) - y(0)$ and $\\mathcal{L}\\{y\'\'(t)\\} = s^2 Y(s) - sy(0) - y\'(0)$!',
        formula: '\\mathcal{L}\\{y\'(t)\\} = sY(s) - y(0)',
        keyIdea: 'Laplace turns linear ODEs + initial conditions directly into algebraic equations you solve for $Y(s)$!',
      },
      {
        heading: '2. Solving ODEs via Partial Fractions & Inverse Laplace',
        explanation:
          'Three clean steps solve any linear constant-coefficient initial-value problem:\n1. Transform the whole ODE using $\\mathcal{L}\\{\\cdot\\}$, plugging in $y(0), y\'(0)$ immediately.\n2. Solve algebraically for $Y(s)$.\n3. Split $Y(s)$ with **partial fractions** and invert back to $y(t)$ from the table!',
      },
      {
        heading: '3. Periodic Functions & Fourier Trigonometric Series',
        explanation:
          'Joseph Fourier proved an astonishing fact: **almost any periodic signal** of period $2\\pi$ (square waves, sawtooth synths, ECG heartbeats) can be built by adding pure sine and cosine harmonics:\n\n$$f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\big(a_n \\cos(nx) + b_n \\sin(nx)\\big)$$\n\n- **Even functions** ($f(-x)=f(x)$) need **only cosines ($b_n = 0$)**.\n- **Odd functions** ($f(-x)=-f(x)$) need **only sines ($a_n = 0$)**!',
        formula: 'a_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\cos(nx)\\,dx, \\qquad b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(nx)\\,dx',
        keyIdea: 'Check even/odd symmetry before integrating—it cuts half your Fourier integrals to zero instantly!',
      },
      {
        heading: '4. Frequency Spectra & Real Engineering Applications',
        explanation:
          'Plotting harmonic amplitudes $|c_n|$ vs frequency $n\\omega$ produces a **Frequency Spectrum**—used in MP3/AAC audio compression, Wi-Fi OFDM modulation, noise-canceling headphones, and MRI image reconstruction (via Fast Fourier Transform, **FFT**!).',
      },
    ],
    commonMistakes: [
      'Forgetting the initial-condition terms $-y(0)$ inside $\\mathcal{L}\\{y\'(t)\\} = sY(s) - y(0)$.',
      'Mixing up $\\mathcal{L}\\{\\sin(\\omega t)\\}$ ($\\omega$ on top) with $\\mathcal{L}\\{\\cos(\\omega t)\\}$ ($s$ on top).',
      'Forgetting the $\\frac{1}{2}$ factor in front of $a_0$ when writing $f(x) = \\frac{a_0}{2} + \\dots$.',
    ],
    workedExamples: [
      {
        id: 'math-fl-ex1',
        title: 'Solving $y\' + 3y = 6$ with $y(0) = 0$ via Laplace',
        problem: 'Solve $y\' + 3y = 6$, $y(0) = 0$.',
        solution:
          '1. Transform: $[sY(s) - 0] + 3Y(s) = \\frac{6}{s} \\implies (s+3)Y(s) = \\frac{6}{s}$.\n2. Partial fractions: $Y(s) = \\frac{6}{s(s+3)} = \\frac{2}{s} - \\frac{2}{s+3}$.\n3. Invert: $y(t) = \\mathbf{2 - 2e^{-3t}}$. (Check: $y(0)=0$ and $y\'+3y = 6e^{-3t}+6-6e^{-3t}=6$!)',
      },
      {
        id: 'math-fl-ex2',
        title: 'First Harmonic Check of a Square Wave',
        problem: 'An odd square wave equals $+1$ on $(0, \\pi)$ and $-1$ on $(-\\pi, 0)$. Explain why $a_n = 0$ and compute $b_1$.',
        solution:
          'Because $f(-x) = -f(x)$ is **odd**, all $a_n = 0$.\n$b_1 = \\frac{2}{\\pi}\\int_0^\\pi 1\\cdot\\sin x\\,dx = \\frac{2}{\\pi}[-\\cos x]_0^\\pi = \\frac{2}{\\pi}(1 - (-1)) = \\mathbf{\\frac{4}{\\pi}}$.',
      },
      {
        id: 'math-fl-ex3',
        title: 'Inverting a Shifted Exponential Term',
        problem: 'Find $\\mathcal{L}^{-1}\\left\\{\\frac{5}{s + 4} + \\frac{3}{s^2 + 9}\\right\\}$.',
        solution:
          '$\\mathcal{L}^{-1}\\{\\frac{5}{s-(-4)}\\} = 5e^{-4t}$, and $\\mathcal{L}^{-1}\\{\\frac{3}{s^2 + 3^2}\\} = \\sin(3t)$, giving **$5e^{-4t} + \\sin(3t)$**.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-fl-q1',
        difficulty: 'Foundation',
        prompt: 'Find the Laplace Transform of $f(t) = 4e^{2t} + 7$.',
        hint: 'Use linearity with $\\mathcal{L}\\{e^{at}\\} = \\frac{1}{s-a}$ and $\\mathcal{L}\\{1\\} = \\frac{1}{s}$.',
        answer: '$\\mathbf{\\frac{4}{s - 2} + \\frac{7}{s}}$.',
      },
      {
        id: 'math-fl-q2',
        difficulty: 'Standard',
        prompt: 'Find $\\mathcal{L}^{-1}\\left\\{\\frac{2s}{s^2 + 16}\\right\\}$.',
        hint: 'Match $\\frac{s}{s^2 + \\omega^2}$ with $\\omega = 4$.',
        answer: '**$2\\cos(4t)$**.',
      },
      {
        id: 'math-fl-q3',
        difficulty: 'Standard',
        prompt: 'If a periodic function $f(x) = x^2$ on $[-\\pi, \\pi]$ is extended periodically, which Fourier coefficients are automatically zero?',
        hint: 'Is $x^2$ even or odd?',
        answer: '$f(x)=x^2$ is **even** ($f(-x)=f(x)$), so all sine coefficients **$b_n = 0$**.',
      },
      {
        id: 'math-fl-q4',
        difficulty: 'Exam',
        prompt: 'Solve $y\' - 2y = e^{3t}$ with $y(0) = 1$ using Laplace Transforms.',
        hint: 'Set $(s - 2)Y(s) - 1 = \\frac{1}{s-3}$, solve for $Y(s)$, then use partial fractions.',
        answer: '$(s-2)Y(s) = 1 + \\frac{1}{s-3} = \\frac{s-2}{s-3} \\implies Y(s) = \\frac{1}{s-3} + \\dots$ Wait carefully! Let’s check algebra: $1 + \\frac{1}{s-3} = \\frac{s-2}{s-3}$? Wait: $(s-3+1)/(s-3) = (s-2)/(s-3)$! Dividing by $(s-2)$ cancels cleanly to $Y(s) = \\frac{1}{s-3}$, so **$y(t) = e^{3t}$**! (Check: $y(0)=1$, $y\'-2y = 3e^{3t}-2e^{3t}=e^{3t}$).',
      },
    ],
    quickRecap: [
      'Laplace converts derivatives into multiplication by $s$ plus initial conditions.',
      'Solve for $Y(s)$ algebraically, split via partial fractions, and invert via table.',
      'Fourier series decompose periodic waves into orthogonal $\\cos(nx)$ and $\\sin(nx)$ harmonics.',
      'Even functions have $b_n=0$; odd functions have $a_n=0$.',
    ],
  },

  'math-ext-game-financial': {
    topicId: 'math-ext-game-financial',
    overview:
      'Whether evaluating a business loan, saving for retirement, comparing solar investment payoffs, or analyzing strategic competition between two rival companies, Financial Math and Game Theory turn everyday money and strategy choices into crisp, exact mathematics.',
    sections: [
      {
        heading: '1. Compound Interest & Continuous Compounding ($e^{rt}$)',
        explanation:
          'Unlike Simple Interest ($I = Prt$), **Compound Interest** earns interest on previous interest! Compounding $n$ times per year at nominal annual rate $r$ grows principal $P$ over $t$ years to:\n\n$$A = P\\left(1 + \\frac{r}{n}\\right)^{nt}$$\n\nAs compounding becomes instant ($n \\to \\infty$), $\\left(1 + \\frac{r}{n}\\right)^{nt} \\to e^{rt}$, giving **Continuous Compounding $A = Pe^{rt}$**—the exact same exponential math as biological growth!',
        formula: 'A = P\\left(1 + \\frac{r}{n}\\right)^{nt}, \\qquad \\text{Effective APR} = \\left(1 + \\frac{r}{n}\\right)^n - 1',
      },
      {
        heading: '2. Annuities, Loan Amortization & Net Present Value (NPV)',
        explanation:
          'Money today is worth MORE than the same shilling five years from now because today’s money can earn interest (**Time Value of Money**).\n- **Present Value ($PV$):** $PV = \\frac{FV}{(1 + i)^N}$ discounts future cash back to today.\n- **Loan Payment ($M$):** Borrowing $P$ at periodic rate $i$ over $N$ equal monthly payments uses the geometric-series formula $M = P \\frac{i(1+i)^N}{(1+i)^N - 1}$.\n- **NPV Rule:** Subtract upfront project cost from the sum of discounted future cash flows—accept projects when **$\\text{NPV} > 0$**!',
        keyIdea: 'All annuity and mortgage formulas are just finite Geometric Series sums in disguise!',
      },
      {
        heading: '3. Two-Player Payoff Matrices & Dominant Strategies',
        explanation:
          '**Game Theory** models strategic choices where your outcome depends on what another rational player chooses:\n- A **Dominant Strategy** beats every alternative no matter what your opponent does.\n- In the famous **Prisoner’s Dilemma**, both players have a dominant incentive to defect—landing in `(Defect, Defect)`, even though mutual cooperation `(Cooperate, Cooperate)` would leave BOTH better off!',
      },
      {
        heading: '4. Nash Equilibrium & Zero-Sum Minimax',
        explanation:
          'A **Nash Equilibrium** is a pair of strategies where **neither player can improve their payoff by switching alone**. In **Zero-Sum Games** (one player’s gain equals the other’s exact loss, like penalty kicks or chess), **Minimax** picks the strategy minimizing your worst-case loss—sometimes using **Mixed Strategies** (randomizing percentages like kicking 60% left, 40% right so you stay unpredictable!).',
        keyIdea: 'At a Nash Equilibrium, nobody has any regret given what the other player picked.',
      },
    ],
    commonMistakes: [
      'Using the annual interest rate `0.12` directly in monthly loan formulas without dividing by `12` (`i = 0.01/month`) and multiplying years by `12` (`N = 12t`).',
      'Assuming a Nash Equilibrium is always the best total outcome for society (the Prisoner’s Dilemma proves individual rationality can yield a worse joint outcome!).',
      'Forgetting to subtract initial investment $C_0$ when computing $\\text{NPV}$.',
    ],
    workedExamples: [
      {
        id: 'math-fin-ex1',
        title: 'Comparing Monthly vs. Continuous Compounding',
        problem: 'TZS 1,000,000 is invested at $12\\%$ nominal rate for 5 years. Compare monthly vs continuous compounding.',
        solution:
          '- **Monthly ($n=12$):** $A = 1,000,000(1 + 0.01)^{60} = 1,000,000(1.8167) = \\mathbf{1,816,697\\text{ TZS}}$.\n- **Continuous:** $A = 1,000,000 \\cdot e^{0.12 \\times 5} = 1,000,000 \\cdot e^{0.6} \\approx \\mathbf{1,822,119\\text{ TZS}}$.',
      },
      {
        id: 'math-fin-ex2',
        title: 'NPV Check on a Solar Mill Investment',
        problem: 'A solar grain mill costs TZS 4,000,000 today and pays net cash `2,420,000` in Year 1 and `2,420,000` in Year 2. At $10\\%$ discount rate, should you invest?',
        solution:
          '$\\text{NPV} = -4,000,000 + \\frac{2,420,000}{1.1} + \\frac{2,420,000}{1.1^2} = -4,000,000 + 2,200,000 + 2,000,000 = \\mathbf{+200,000\\text{ TZS}}$. Since $\\text{NPV} > 0$, **yes, invest**!',
      },
      {
        id: 'math-fin-ex3',
        title: 'Finding Nash Equilibrium in a Pricing Game',
        problem: 'Two shops choose High (`H`) or Low (`L`) prices. Payoffs `(Shop A, Shop B)`: `(H,H)=(10,10)`, `(H,L)=(2,12)`, `(L,H)=(12,2)`, `(L,L)=(5,5)`. Find the Nash Equilibrium.',
        solution:
          '- If B plays `H`, A prefers `L` (`12 > 10`).\n- If B plays `L`, A prefers `L` (`5 > 2`).\nSo `L` is strictly dominant for A (and symmetrically for B!). Neither wants to deviate from **`(Low, Low)` with payoffs `(5, 5)`**—the unique Nash Equilibrium.',
      },
    ],
    practiceQuestions: [
      {
        id: 'math-fin-q1',
        difficulty: 'Foundation',
        prompt: 'Using the continuous compounding formula $A = Pe^{rt}$, how many years does money take to **double** at $r = 8\\%$ ($0.08$)?',
        hint: 'Set $2P = Pe^{0.08t}$ and take $\\ln$ of both sides.',
        answer: '$e^{0.08t} = 2 \\implies t = \\frac{\\ln 2}{0.08} \\approx \\frac{0.6931}{0.08} \\approx \\mathbf{8.66\\text{ years}}$ (the Rule of 70!).',
      },
      {
        id: 'math-fin-q2',
        difficulty: 'Standard',
        prompt: 'What is the Present Value today of receiving TZS 1,210,000 two years from now if the annual discount rate is $10\\%$?',
        hint: 'Compute $PV = \\frac{FV}{(1 + r)^2}$.',
        answer: '$PV = \\frac{1,210,000}{1.1^2} = \\frac{1,210,000}{1.21} = \\mathbf{1,000,000\\text{ TZS}}$.',
      },
      {
        id: 'math-fin-q3',
        difficulty: 'Standard',
        prompt: 'Define **Nash Equilibrium** in plain words.',
        hint: 'Can either player improve by changing their own move alone?',
        answer: 'A strategy profile where each player’s choice is the best possible response to the other players’ choices—so **no player can gain by switching unilaterally**.',
      },
      {
        id: 'math-fin-q4',
        difficulty: 'Exam',
        prompt: 'Why do real-world sports penalties (like soccer kickers vs. goalkeepers) use **Mixed Strategies** rather than always kicking to your favorite corner?',
        hint: 'What happens if the goalkeeper knows you kick Left 100% of the time?',
        answer: 'Any deterministic Pure Strategy becomes predictable and easily countered in zero-sum games. By randomizing Left vs Right in calculated proportions (a **Mixed Strategy Nash Equilibrium**), you keep the opponent indifferent and prevent them from exploiting patterns.',
      },
    ],
    quickRecap: [
      'Compound interest $P(1+r/n)^{nt}$ approaches $Pe^{rt}$ continuously.',
      'Time Value of Money discounts future cash via $PV = FV/(1+i)^N$; accept projects with $\\text{NPV} > 0$.',
      'Dominant strategies beat all alternatives regardless of opponent moves.',
      'Nash Equilibria sit where no player gains by changing strategy alone.',
    ],
  },
};
