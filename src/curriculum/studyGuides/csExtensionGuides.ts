import type { TopicStudyGuide } from './types';

export const CS_EXTENSION_GUIDES: Record<string, TopicStudyGuide> = {
  'cs-ext-number-systems': {
    topicId: 'cs-ext-number-systems',
    overview:
      'Every photo, song, emoji, negative number, and decimal inside a computer is stored as a long row of 1s and 0s. Understanding how machines represent numbers and text unlocks how hardware adders work, why integer overflow bugs happen, why floating-point math sometimes prints `0.30000000000000004`, and how Swahili, English, and emojis all share the same UTF-8 text format.',
    sections: [
      {
        heading: '1. Positional Number Bases (Binary, Octal & Hexadecimal)',
        explanation:
          'Humans count in **Base 10 (Decimal)** because we have ten fingers: each column is worth a power of 10 ($10^0, 10^1, 10^2$). Computers use **Base 2 (Binary)** because transistors have two reliable states: OFF (`0`) and ON (`1`). Each binary digit (**bit**) is worth a power of 2 ($1, 2, 4, 8, 16, 32, 64, 128$).\n\nBecause long binary strings like `11010110` are hard for humans to read, engineers group bits:\n- **Octal (Base 8):** Groups of **3 bits** ($2^3 = 8$, digits `0–7`), famously used in Linux `chmod` permissions.\n- **Hexadecimal (Base 16):** Groups of **4 bits** (1 nibble, digits `0–9` and `A–F` where `A=10` .. `F=15`). Two hex digits cleanly equal **1 byte (8 bits)**, e.g., `1111 1111` = `FF` = `255`.\n\n### Converting Decimal to Binary (Repeated Division by 2)\nDivide the number repeatedly by 2, record each remainder (`0` or `1`), and read the remainders from **bottom to top**.',
        keyIdea: 'One hex digit = exactly 4 bits; two hex digits = 1 full byte (00 to FF).',
      },
      {
        heading: '2. Unsigned Binary Arithmetic & Overflow',
        explanation:
          'Adding binary numbers works just like decimal column addition, except **carrying happens at 2** instead of 10:\n- `0 + 0 = 0`\n- `0 + 1 = 1`\n- `1 + 1 = 0` carry `1` (binary `10` = decimal `2`)\n- `1 + 1 + 1 = 1` carry `1` (binary `11` = decimal `3`)\n\nIn an $n$-bit unsigned register, the largest number you can store is $2^n - 1$ (for 8 bits, $0$ to $255$). If adding two numbers produces a carry out of the leftmost bit that the register cannot hold, **integer overflow** occurs and the value wraps around back to `0`!',
        formula: '\\text{Unsigned } n\\text{-bit range: } [0,\\; 2^n - 1]',
      },
      {
        heading: '3. Signed Integers & Two’s Complement',
        explanation:
          'How do computers store negative numbers without a minus sign symbol? Early designs tried **Sign-Magnitude** (using the top bit as `-`), but that created two zeros (`+0` and `-0`) and needed separate subtraction hardware.\n\nEvery modern CPU uses **Two’s Complement**, where the leftmost bit carries a **negative weight** ($-2^{n-1}$). In 8 bits, the column weights are $-128, 64, 32, 16, 8, 4, 2, 1$.\n\n### Two-Step Shortcut to Negate Any Number\n1. **Invert every bit** (One’s complement: flip `0 -> 1` and `1 -> 0`).\n2. **Add `1`**.\n\nBest of all, **subtraction becomes plain addition**: $A - B = A + (-B)$, so one single hardware adder handles both `+` and `-`!',
        formula: '\\text{Signed } n\\text{-bit Two’s Complement range: } [-2^{n-1},\\; 2^{n-1} - 1]',
        keyIdea: 'To negate in Two’s Complement: flip all bits, then add 1. The top bit is 1 for negatives and 0 for non-negatives.',
      },
      {
        heading: '4. IEEE 754 Floating-Point Numbers (Decimals)',
        explanation:
          'To store very tiny fractions ($1.6 \\times 10^{-19}$) or huge astronomical distances ($3.0 \\times 10^8$) in fixed 32 or 64 bits, computers use **scientific notation in binary** (IEEE 754):\n\n$$\\text{Value} = (-1)^S \\times (1.\\text{Mantissa})_2 \\times 2^{(E - \\text{Bias})}$$\n\nA 32-bit `float` splits into:\n- **1 Sign bit ($S$):** `0` for positive, `1` for negative.\n- **8 Exponent bits ($E$):** Stored with a bias of `+127` so negative exponents stay positive in hardware.\n- **23 Mantissa (fraction) bits:** Store the significant digits after the leading `1.`.\n\nBecause numbers like $0.1_{10}$ repeat forever in binary ($0.0001100110011\\dots_2$), floats round slightly—explaining why `0.1 + 0.2 == 0.30000000000000004` in Python and JavaScript!',
        keyIdea: 'Never compare floating-point values for exact equality (`a == b`); check `abs(a - b) < 1e-9` instead, and store money in integer cents!',
      },
      {
        heading: '5. Character Encoding: ASCII vs. Unicode & UTF-8',
        explanation:
          'In 1963, **ASCII** assigned 7 bits (`0–127`) to English letters (`A = 65`, `a = 97`, `0 = 48`), digits, and punctuation. That could not represent Swahili diacritics, Arabic, Chinese, or emojis.\n\n**Unicode** solved this by giving every character on Earth a unique **Code Point** (like `U+0041` for `A` or `U+1F600` for 😀). **UTF-8** is the clever variable-length encoding used by over 98% of the web:\n- **1 byte** for standard ASCII (`0xxxxxxx`) — 100% backward compatible!\n- **2 bytes** for Latin extensions, Greek, Arabic.\n- **3 bytes** for most Asian scripts.\n- **4 bytes** for rare symbols and emojis.',
      },
    ],
    commonMistakes: [
      'Forgetting to add `1` after flipping bits in Two’s Complement (stopping at One’s Complement leaves `-0` and `-1` shifted by 1).',
      'Grouping binary bits from left-to-right instead of right-to-left when converting to hexadecimal.',
      'Assuming `float` stores `0.1` or currency values with 100% decimal exactness—use integers (cents/shillings) for financial calculations.',
    ],
    workedExamples: [
      {
        id: 'cs-num-ex1',
        title: 'Converting Decimal 213 to Binary and Hexadecimal',
        problem: 'Convert $213_{10}$ to 8-bit binary and hexadecimal.',
        solution:
          '1. **Powers of 2:** $213 = 128 + 64 + 16 + 4 + 1 = 1\\cdot 128 + 1\\cdot 64 + 0\\cdot 32 + 1\\cdot 16 + 0\\cdot 8 + 1\\cdot 4 + 0\\cdot 2 + 1\\cdot 1$.\n2. **Binary:** `11010101`$_2$.\n3. **Split into 4-bit nibbles:** `1101` ($8+4+1 = 13 = \\text{D}$) and `0101` ($4+1 = 5$).\n4. **Hexadecimal:** **`0xD5`**.',
      },
      {
        id: 'cs-num-ex2',
        title: 'Finding 8-bit Two’s Complement of -37',
        problem: 'Represent $-37_{10}$ in 8-bit Two’s Complement and check with column weights.',
        solution:
          '1. Write $+37$ in 8 bits: $37 = 32 + 4 + 1 =$ `00100101`.\n2. Invert every bit: `11011010`.\n3. Add 1: `11011010 + 1 =` **`11011011`**.\n4. **Weight check:** $-128 + 64 + 16 + 8 + 2 + 1 = -128 + 91 = -37$. Confirmed!',
      },
      {
        id: 'cs-num-ex3',
        title: 'Decoding an IEEE 754 32-bit Float (Mental Check)',
        problem: 'Decode sign bit `0`, exponent `10000001` (129), mantissa `100000...` (0.5).',
        solution:
          '1. Sign $S = 0 \\implies (+1)$ positive.\n2. Unbiased exponent: $129 - 127 = 2$.\n3. Mantissa with hidden leading 1: $(1.1)_2 = 1 + 0.5 = 1.5$.\n4. Value $= +1.5 \\times 2^2 = 1.5 \\times 4 = \\mathbf{6.0}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-num-q1',
        difficulty: 'Foundation',
        prompt: 'Convert hexadecimal `0x3A` to decimal and 8-bit binary.',
        hint: 'Split `3` and `A` (10) into 4-bit binary nibbles, or compute $3 \\times 16 + 10$.',
        answer: 'Decimal: $3(16) + 10 = \\mathbf{58}$. Binary: `3` = `0011`, `A` = `1010` $\\implies$ **`00111010`**.',
      },
      {
        id: 'cs-num-q2',
        difficulty: 'Standard',
        prompt: 'What decimal value does the 8-bit Two’s Complement pattern `11111010` represent?',
        hint: 'Since the top bit is 1, it is negative—flip all bits and add 1 to find its magnitude.',
        answer: 'Flip bits: `00000101` (5). Add 1: `00000110` (6). Therefore `11111010` represents **`-6`**.',
      },
      {
        id: 'cs-num-q3',
        difficulty: 'Standard',
        prompt: 'What happens in 8-bit unsigned arithmetic when you add `11110000` (240) + `00011001` (25)?',
        hint: 'Add them normally and inspect whether the sum fits in 8 bits ($\\le 255$).',
        answer: '$240 + 25 = 265 = 256 + 9$, which produces a 9th carry bit and wraps around inside 8 bits to `00001001` (**9**)—an unsigned **overflow**.',
      },
      {
        id: 'cs-num-q4',
        difficulty: 'Exam',
        prompt: 'Why is UTF-8 preferred over fixed 32-bit UTF-32 for storing web pages and JSON APIs?',
        hint: 'Compare byte usage for common ASCII text alongside full global Unicode support.',
        answer: 'UTF-8 encodes all ASCII characters in just **1 byte** (cutting English/code/JSON size by ~75% compared to 4-byte UTF-32) while still able to encode every Unicode symbol up to 4 bytes with full ASCII backward compatibility.',
      },
    ],
    quickRecap: [
      'Each hex digit maps cleanly to 4 binary bits; 2 hex digits = 1 byte.',
      'Two’s Complement negates integers by inverting bits and adding 1, unifying addition and subtraction.',
      'IEEE 754 floating-point uses sign, biased exponent, and mantissa—causing tiny binary rounding on numbers like 0.1.',
      'UTF-8 uses 1 to 4 bytes per character, keeping ASCII compact while supporting every world script and emoji.',
    ],
  },

  'cs-ext-linux-cli': {
    topicId: 'cs-ext-linux-cli',
    overview:
      'Every cloud server, supercomputer, Android kernel, and software deployment pipeline runs on Linux commands and Git version control. Learning the command line gives you direct control over files, processes, text streams, and safe team collaboration without ever fearing lost code.',
    sections: [
      {
        heading: '1. Navigating the Linux Filesystem',
        explanation:
          'Unlike Windows drive letters (`C:\\`), Linux places every directory under a single root `/`. Essential everyday commands:\n- `pwd` — Print Working Directory (where am I?)\n- `ls -la` — List all files including hidden dotfiles (`.git`, `.env`) with permissions and sizes\n- `cd path` — Change directory (`..` goes up one folder, `~` jumps to your home folder)\n- `mkdir -p a/b/c` — Create nested folders safely\n- `cp -r src dst`, `mv old new`, `rm -i file` — Copy, move/rename, and remove safely',
        codeSnippet: 'pwd\nls -la src/\ncd ~/projects/timbo && ls',
        keyIdea: 'Absolute paths start from `/` (`/etc/nginx`); relative paths start from your current folder (`./src/App.tsx`).',
      },
      {
        heading: '2. Pipes, Redirection & Text Processing',
        explanation:
          'The Unix philosophy builds tiny single-purpose tools that snap together like Lego bricks using **standard streams**:\n- `>` writes output to a file (overwriting); `>>` appends to the end.\n- `|` (**pipe**) sends the output of the left command directly into the input of the right command!\n\nCombine `cat`, `grep` (search text), `sort`, `uniq`, `head`, `tail`, and `wc -l` (count lines) to inspect megabyte server logs in one second.',
        codeSnippet: 'grep -rn "ERROR" logs/ | sort | uniq -c | tail -n 10',
      },
      {
        heading: '3. Users, Processes & File Permissions (`chmod`)',
        explanation:
          'Every file in Linux tracks three permission groups: **Owner (`u`)**, **Group (`g`)**, and **Others (`o`)**, each with three bits:\n- **Read (`r`) = 4**\n- **Write (`w`) = 2**\n- **Execute (`x`) = 1**\n\nAdding those numbers produces clean 3-digit octal codes: `chmod 755 script.sh` gives Owner full `4+2+1=7` (`rwx`), while Group and Others get `4+0+1=5` (`r-x`). Use `ps aux` or `htop` to inspect running processes and `kill -15 <pid>` to ask a stuck program to exit cleanly.',
        keyIdea: 'Memorise `r=4, w=2, x=1`: `755` for scripts/folders, `644` for regular files, `600` for private SSH keys.',
      },
      {
        heading: '4. Git Core Workflow: Snapshot History Locally',
        explanation:
          'Git saves your project as a timeline of **immutable snapshots (commits)** rather than fragile `final_v2_REAL.zip` folders. Every change passes through three zones:\n1. **Working Directory:** Files you are currently editing.\n2. **Staging Area (`git add`):** Changes carefully picked for the next snapshot.\n3. **Repository (`git commit -m "..."`):** Permanent local history identified by a SHA hash.',
        codeSnippet: 'git status\ngit add src/App.tsx\ngit commit -m "Add error handling to login form"\ngit log --oneline -n 5',
      },
      {
        heading: '5. Branching, Merging & Team Collaboration',
        explanation:
          'A **branch** is just a lightweight movable pointer to a commit—letting you build a new feature safely without breaking `main`:\n- `git switch -c feat/search` creates and enters a new branch.\n- `git merge feat/search` brings finished work back into `main`.\n- If two people edited the exact same lines, Git pauses and marks `<<<<<<<` / `=======` / `>>>>>>>` so you choose the clean combined version and commit.\n- `git push` / `git pull` syncs branches with GitHub or GitLab remotes.',
        keyIdea: 'Always `git pull` before starting work and keep commits small, focused, and clearly named.',
      },
    ],
    commonMistakes: [
      'Running `rm -rf` carelessly without double-checking `pwd` or the target path (there is no Trash bin recovery in CLI `rm`).',
      'Using `chmod 777` to "fix" permission errors—leaving sensitive files writable and executable by every user on the system.',
      'Committing secrets (`.env`, API keys, `node_modules/`) into Git instead of listing them inside `.gitignore`.',
    ],
    workedExamples: [
      {
        id: 'cs-cli-ex1',
        title: 'Decoding & Setting Octal Permissions',
        problem: 'Translate `-rw-r-----` into a `chmod` octal number and explain who can read or edit the file.',
        solution:
          '1. Strip the leading `-` (regular file). Split into 3 triplets: `rw-` | `r--` | `---`.\n2. Owner `rw-` = $4 + 2 + 0 = 6$.\n3. Group `r--` = $4 + 0 + 0 = 4$.\n4. Others `---` = $0$.\n5. Result: **`chmod 640`** — owner can read/write, group members can read only, everyone else has zero access.',
      },
      {
        id: 'cs-cli-ex2',
        title: 'Piping Commands to Find Top API Errors',
        problem: 'Write a one-line pipeline to count how many times `"500 Internal"` appears inside `server.log`.',
        solution:
          'Use `grep` to filter matching lines and pipe into `wc -l` to count lines:\n```bash\ngrep "500 Internal" server.log | wc -l\n```',
      },
      {
        id: 'cs-cli-ex3',
        title: 'Safe Feature Branch Workflow in Git',
        problem: 'Write the exact sequence of Git commands to fix a navbar bug on a separate branch and merge it back cleanly.',
        solution:
          '```bash\ngit switch main && git pull\ngit switch -c fix/navbar-overflow\n# edit CSS, test locally...\ngit add -A && git commit -m "Fix mobile navbar horizontal overflow"\ngit switch main && git merge fix/navbar-overflow\n```',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-cli-q1',
        difficulty: 'Foundation',
        prompt: 'What is the difference between `echo "hi" > log.txt` and `echo "hi" >> log.txt`?',
        hint: 'One replaces the file completely; the other keeps existing lines.',
        answer: '`>` **overwrites** `log.txt` (erasing previous content), whereas `>>` **appends** `"hi"` as a new line at the end.',
      },
      {
        id: 'cs-cli-q2',
        difficulty: 'Foundation',
        prompt: 'What octal permission value matches `rwxr-x--x`?',
        hint: 'Compute `r=4, w=2, x=1` separately for each group of three.',
        answer: 'Owner `rwx` = $4+2+1=7$, Group `r-x` = $4+0+1=5$, Others `--x` = $1$ $\\implies$ **`751`**.',
      },
      {
        id: 'cs-cli-q3',
        difficulty: 'Standard',
        prompt: 'Why should `.env` and `node_modules/` always appear inside `.gitignore`?',
        hint: 'Think about repository size, portability, and secret safety.',
        answer: '`.env` holds private API keys/passwords that must never leak to Git history, and `node_modules/` contains thousands of regenerable third-party files that bloat commits and break across OSes.',
      },
      {
        id: 'cs-cli-q4',
        difficulty: 'Exam',
        prompt: 'During a `git merge`, Git reports a conflict in `config.ts`. Walk through the exact steps to resolve it safely.',
        hint: 'Do not panic—open the file, edit between the markers, stage, and commit.',
        answer: '1. Open `config.ts` and inspect the `<<<<<<<`, `=======`, `>>>>>>>` conflict markers.\n2. Keep or combine the intended code and delete all three conflict marker lines.\n3. Run tests to verify, then run `git add config.ts` followed by `git commit` to complete the merge.',
      },
    ],
    quickRecap: [
      'Pipes (`|`) connect small commands into powerful data pipelines.',
      '`chmod` permissions add `r=4, w=2, x=1` per user, group, and others.',
      'Git moves work through Working Tree -> Staging (`git add`) -> Commit (`git commit`).',
      'Feature branches let teams develop and test safely without breaking `main`.',
    ],
  },

  'cs-ext-compilers': {
    topicId: 'cs-ext-compilers',
    overview:
      'Have you ever wondered how writing `total = price * 3` in Python or C++ turns into voltage pulses inside a CPU? Language translation bridges human syntax and raw machine code through regular expressions, lexers, parsers, formal grammars, and either compilers or interpreters.',
    sections: [
      {
        heading: '1. Regular Expressions & Finite Automata',
        explanation:
          'Before a compiler understands whole sentences, it validates patterns like email addresses, identifiers, and numbers using **Regular Expressions (Regex)**—which mathematically map 1-to-1 to **Finite State Automata (FSA)**.\n- `[a-zA-Z_][a-zA-Z0-9_]*` matches valid variable names.\n- `\\d+(\\.\\d+)?` matches integers or decimals.\n- Quantifiers: `*` (0 or more), `+` (1 or more), `?` (0 or 1), `|` (OR).',
        keyIdea: 'Regex matches flat token patterns; nested parentheses and loops need a full Grammar (CFG).',
      },
      {
        heading: '2. Lexical Analysis (Tokenizing)',
        explanation:
          'The **Lexer (Scanner)** reads raw characters left-to-right, strips whitespace/comments, and groups characters into labelled **Tokens**:\n\nInput: `x = 12 + y;`\nTokens: `[IDENT("x"), ASSIGN("="), INT(12), PLUS("+"), IDENT("y"), SEMI(";")]`\n\nIf you accidentally write `12abc`, the lexer catches the illegal token right away.',
      },
      {
        heading: '3. Parsing, BNF Grammars & Abstract Syntax Trees (AST)',
        explanation:
          'Next, the **Parser** checks whether the token stream obeys the language’s **Context-Free Grammar** (often written in **Backus–Naur Form, BNF**) and builds a tree called an **AST**.\n\nNotice how grammar rules enforce **operator precedence**: multiplication sits deeper in the tree than addition so `2 + 3 * 4` always evaluates `3 * 4` first (`14`, never `20`).',
        codeSnippet: '<expr> ::= <term> ( ("+" | "-") <term> )*\n<term> ::= <factor> ( ("*" | "/") <factor> )*',
        keyIdea: 'The AST captures program meaning and precedence while discarding cosmetic punctuation like semicolons.',
      },
      {
        heading: '4. Semantic Analysis & Optimization',
        explanation:
          'A sentence like `"The mountain drank yesterday"` has valid English grammar, yet makes no logical sense. **Semantic analysis** catches meaning bugs using a **Symbol Table**:\n- Using an undeclared variable\n- Adding a string to an integer in strongly typed languages like C++ or TypeScript\n- Calling a function with the wrong number of arguments\n\nOptimizers then fold constants (`2 * 60` $\\to$ `120` at compile time) and remove dead unreachable branches.',
      },
      {
        heading: '5. AOT Compilers vs. Interpreters vs. Bytecode VMs',
        explanation:
          '- **Compiled (C, C++, Rust, Go):** Translates the entire program ahead-of-time (**AOT**) into native CPU machine instructions. Runs at top hardware speed, needs recompilation per CPU/OS.\n- **Tree-Walk / Pure Interpreted:** Reads and executes code line-by-line immediately.\n- **Bytecode + VM / JIT (Java JVM, Python CPython, JS V8):** Compiles source to portable intermediate **bytecode**, then executes it inside a Virtual Machine—and **JIT (Just-In-Time)** compilers compile hot loops to native machine code at runtime for near-C speed!',
      },
    ],
    commonMistakes: [
      'Trying to parse deeply nested HTML/JSON/parentheses with regex alone—regular languages cannot count arbitrary nesting depth.',
      'Confusing syntax errors (missing `)` caught during parsing) with semantic/type errors (wrong variable type caught after parsing).',
    ],
    workedExamples: [
      {
        id: 'cs-cmp-ex1',
        title: 'Tracing Lexer Tokens & AST Order',
        problem: 'Show the token stream and evaluation order for `ans = 5 + 2 * 6`.',
        solution:
          '1. **Tokens:** `IDENT(ans)`, `ASSIGN`, `INT(5)`, `PLUS`, `INT(2)`, `MUL`, `INT(6)`.\n2. **AST:** `Assign(ans, Add(5, Mul(2, 6)))`.\n3. **Evaluation:** Evaluate inner child `Mul(2, 6) = 12` first, then `Add(5, 12) = 17`, then assign `ans = 17`.',
      },
      {
        id: 'cs-cmp-ex2',
        title: 'Writing a Regex for Tanzanian Mobile Numbers (+255)',
        problem: 'Write a regex matching `+255` followed by 9 digits starting with `6` or `7`.',
        solution:
          '`^\\+255[67]\\d{8}$` — `^` and `$` anchor start/end, `\\+` escapes literal `+`, `[67]` matches `6` or `7`, and `\\d{8}` requires 8 more digits.',
      },
      {
        id: 'cs-cmp-ex3',
        title: 'Choosing Compilation vs. Scripting',
        problem: 'Why is a 3D physics engine usually written in C++/Rust while server deployment glue uses Python?',
        solution:
          'The physics engine runs millions of rigid-body math loops per second, benefiting from AOT native compilation and zero VM overhead. Deployment scripts run briefly and value rapid editing, cross-OS portability, and rich standard libraries.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-cmp-q1',
        difficulty: 'Foundation',
        prompt: 'List the three classic front-end stages of a compiler in order before code generation.',
        hint: 'Characters -> Tokens -> Tree -> Meaning checks.',
        answer: '1. **Lexical Analysis** (characters to tokens), 2. **Syntax Analysis / Parsing** (tokens to AST), 3. **Semantic Analysis** (type checking and symbol table verification).',
      },
      {
        id: 'cs-cmp-q2',
        difficulty: 'Standard',
        prompt: 'What strings does the regex `a(b|c)+` match? Give two valid examples and one invalid example.',
        hint: '`+` requires at least one repetition of `(b|c)`.',
        answer: 'Valid: `"ab"`, `"ac"`, `"abcb"`. Invalid: `"a"` (missing at least one `b` or `c`) or `"ad"`.',
      },
      {
        id: 'cs-cmp-q3',
        difficulty: 'Standard',
        prompt: 'How does constant folding improve compiled code performance without changing results?',
        hint: 'Think about expressions known entirely at compile time like `seconds = 24 * 60 * 60`.',
        answer: 'The compiler pre-computes constant expressions (`86400`) during compilation so the CPU never wastes cycles multiplying them when the program runs.',
      },
      {
        id: 'cs-cmp-q4',
        difficulty: 'Exam',
        prompt: 'Explain how a JIT compiler like Java HotSpot or JavaScript V8 achieves both fast startup and high loop speed.',
        hint: 'Combine fast initial bytecode execution with runtime profiling.',
        answer: 'It starts executing bytecode immediately without waiting for slow full AOT optimization, profiles which functions/loops run most often ("hot spots"), and compiles only those hot paths into optimized native machine code at runtime.',
      },
    ],
    quickRecap: [
      'Regex / Finite Automata recognize flat token patterns.',
      'Lexers emit tokens; Parsers build precedence-aware ASTs from BNF grammars.',
      'Semantic analysis catches type and scope errors using a Symbol Table.',
      'Modern VMs blend bytecode portability with JIT native compilation for hot loops.',
    ],
  },

  'cs-ext-dynamic-programming': {
    topicId: 'cs-ext-dynamic-programming',
    overview:
      'Some problems look impossible at first: naive recursive Fibonacci takes billions of steps for $n=50$, and checking every subset of 40 items takes $2^{40} > 1$ trillion checks. Dynamic Programming (DP), Greedy choice, and Backtracking are the three powerhouse strategies algorithm engineers use to tame combinatorial explosions.',
    sections: [
      {
        heading: '1. When Does Dynamic Programming Apply?',
        explanation:
          'A problem can be solved with DP whenever it has two traits:\n1. **Optimal Substructure:** The best answer to the big problem is built cleanly from best answers to smaller subproblems.\n2. **Overlapping Subproblems:** A naive recursive tree solves the **same small inputs over and over again**.\n\nInstead of recomputing `solve(5)` thousands of times, compute it **once** and store it!',
        keyIdea: 'DP = recursion without repeating yourself (remember past subproblem results).',
      },
      {
        heading: '2. Memoization (Top-Down) vs. Tabulation (Bottom-Up)',
        explanation:
          '- **Top-Down Memoization:** Keep your clean recursive function, add a dictionary `memo`, and return `memo[key]` immediately if already seen.\n- **Bottom-Up Tabulation:** Create a table array `dp[0..n]`, fill base cases, and loop forward from `0` up to `n`. Tabulation avoids recursion stack limits and often saves memory by keeping only the last row!',
        codeSnippet: 'dp = [0, 1]\nfor i in range(2, n + 1):\n    dp.append(dp[i - 1] + dp[i - 2])',
      },
      {
        heading: '3. Classic DP Patterns: Coin Change & 0/1 Knapsack',
        explanation:
          '- **Minimum Coin Change:** For each target amount $a$, try every coin $c \\le a$: $\\text{dp}[a] = \\min(1 + \\text{dp}[a - c])$. Runs in $O(A \\cdot |\\text{coins}|)$ instead of exponential time.\n- **0/1 Knapsack:** You have $N$ items (each with weight $w_i$ and value $v_i$) and a bag capacity $W$. For each item, decide either **skip it** (`dp[i-1][w]`) or **take it** (`v_i + dp[i-1][w - w_i]`). Complexity drops from $O(2^N)$ to $O(N \\cdot W)$!',
        formula: '\\text{dp}[i][w] = \\max\\big(\\text{dp}[i-1][w],\\; v_i + \\text{dp}[i-1][w - w_i]\\big)',
      },
      {
        heading: '4. Greedy Algorithms (When Local Best Wins)',
        explanation:
          'A **Greedy** algorithm makes the best choice right now without ever looking back. It is super fast ($O(n \\log n)$), **but only works when proven safe**!\n- **Works:** Activity/Interval Scheduling (always pick the task that finishes earliest!), Prim’s MST, Dijkstra with non-negative weights.\n- **Fails:** Coin change with arbitrary coins `{1, 3, 4}` for target `6` — Greedy picks `4 + 1 + 1` (3 coins), whereas DP finds `3 + 3` (**2 coins**)!',
        keyIdea: 'Test Greedy on small counterexamples before trusting it—if a local best traps you later, switch to DP.',
      },
      {
        heading: '5. Backtracking Search (Pruning Impossible Paths)',
        explanation:
          'When you actually need *all* valid arrangements (Sudoku solver, N-Queens, crossword filling), **Backtracking** explores choices recursively and **immediately undoes ("backtracks")** the moment a partial path breaks a rule—avoiding huge impossible subtrees.',
      },
    ],
    commonMistakes: [
      'Assuming a Greedy shortcut works for 0/1 Knapsack (sorting by value-to-weight ratio works for *Fractional* Knapsack, NOT 0/1 whole items!).',
      'Forgetting base cases (`dp[0] = 0` or `dp[0] = 1`) before starting the bottom-up loop.',
      'Updating 1D 0/1 Knapsack capacity forward (`0..W`) instead of backward (`W..w_i`), which accidentally reuses the same item multiple times.',
    ],
    workedExamples: [
      {
        id: 'cs-dp-ex1',
        title: 'Minimum Coins for Target 6 with {1, 3, 4}',
        problem: 'Trace `dp[0..6]` for minimum coins from `{1, 3, 4}` to sum to `6`.',
        solution:
          '- `dp[0] = 0`\n- `dp[1] = 1` (`1`)\n- `dp[2] = 2` (`1+1`)\n- `dp[3] = 1` (`3`)\n- `dp[4] = 1` (`4`)\n- `dp[5] = min(1+dp[4], 1+dp[2], 1+dp[1]) = 2` (`4+1`)\n- `dp[6] = min(1+dp[5], 1+dp[3], 1+dp[2]) = min(3, 2, 3) =` **`2`** (`3+3`).',
      },
      {
        id: 'cs-dp-ex2',
        title: '0/1 Knapsack Small Table Trace',
        problem: 'Bag capacity $W = 5$. Items: `(w=2, v=3)`, `(w=3, v=4)`, `(w=4, v=5)`. Find max value.',
        solution:
          'Checking combinations within capacity 5:\n- Item 1 + Item 2: total weight $2+3 = 5$, value $3+4 = \\mathbf{7}$.\n- Item 3 alone: weight $4$, value $5$.\nMaximum value is **`7`**.',
      },
      {
        id: 'cs-dp-ex3',
        title: 'Greedy Interval Scheduling',
        problem: 'Pick the maximum non-overlapping classes from `[1..4]`, `[3..5]`, `[0..6]`, `[5..7]`, `[8..9]`.',
        solution:
          'Sort by **finish time**: `[1..4]`, `[3..5]`, `[0..6]`, `[5..7]`, `[8..9]`.\nPick `[1..4]` (earliest end = 4). Skip `[3..5]` and `[0..6]` (overlap 4). Pick `[5..7]`. Pick `[8..9]`. Total = **3 non-overlapping classes**.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-dp-q1',
        difficulty: 'Foundation',
        prompt: 'Why does memoizing recursive Fibonacci drop its runtime from $O(2^n)$ down to $O(n)$?',
        hint: 'Count how many distinct values of `k` between `0` and `n` exist.',
        answer: 'There are only $n + 1$ distinct subproblems (`fib(0)` through `fib(n)`). Memoization computes each one at most once in $O(1)$ addition time, giving $O(n)$ total.',
      },
      {
        id: 'cs-dp-q2',
        difficulty: 'Standard',
        prompt: 'How many distinct ways can you climb 5 stairs taking 1 or 2 steps at a time? (Base: 1 stair = 1 way, 2 stairs = 2 ways).',
        hint: 'Use `ways[n] = ways[n - 1] + ways[n - 2]`.',
        answer: '`ways[1]=1, ways[2]=2, ways[3]=3, ways[4]=5, ways[5]=` **`8`** ways.',
      },
      {
        id: 'cs-dp-q3',
        difficulty: 'Standard',
        prompt: 'Give a counterexample showing why picking the earliest *start* time fails for Interval Scheduling.',
        hint: 'Think of one long class that starts very early and blocks several short classes.',
        answer: 'Suppose intervals are `[0..10]`, `[1..3]`, `[4..6]`, `[7..9]`. Picking earliest start `[0..10]` gives only 1 class, whereas sorting by earliest finish selects 3 classes (`[1..3]`, `[4..6]`, `[7..9]`).',
      },
      {
        id: 'cs-dp-q4',
        difficulty: 'Exam',
        prompt: 'Explain the core difference between Dynamic Programming and Backtracking in terms of what each one outputs and avoids.',
        hint: 'Think optimization over overlapping states vs enumerating valid configurations.',
        answer: 'DP targets optimization/counting problems with overlapping subproblems by caching subproblem answers in a table to avoid recomputation. Backtracking explores a decision tree to find valid configurations and prunes branches as soon as a constraint is violated.',
      },
    ],
    quickRecap: [
      'Use DP when optimal substructure meets overlapping subproblems.',
      'Memoization caches recursion top-down; tabulation builds tables bottom-up.',
      'Greedy works only when local optimal choices never block the global optimum.',
      'Backtracking explores combinations and prunes invalid partial states early.',
    ],
  },

  'cs-ext-system-design': {
    topicId: 'cs-ext-system-design',
    overview:
      'Writing code that runs for one user on your laptop is easy; keeping an app fast and reliable when 100,000 students log in on exam results day takes System Design. Learn how real backend systems scale horizontally, cache hot data, replicate databases, and balance consistency with uptime.',
    sections: [
      {
        heading: '1. Vertical vs. Horizontal Scaling & Load Balancers',
        explanation:
          '- **Vertical Scaling (Scale Up):** Buy a bigger CPU/RAM server. Simple, but hits a hardware ceiling and creates a single point of failure.\n- **Horizontal Scaling (Scale Out):** Run many smaller identical servers behind a **Load Balancer** (like NGINX). If one machine crashes, the load balancer silently routes traffic to healthy servers using Round-Robin or Least-Connections!',
        keyIdea: 'Horizontal scaling removes single points of failure—keep web servers stateless so any machine can answer any request.',
      },
      {
        heading: '2. Caching Layers (Browser, CDN & Redis)',
        explanation:
          'Reading from RAM (`< 1 ms`) is roughly 100x faster than running a complex SQL disk query (`~20–100 ms`). Systems stack caches at three spots:\n- **CDN (Content Delivery Network):** Caches images, videos, and JS bundles on edge servers near the user’s city.\n- **In-Memory Cache (Redis / Memcached):** Stores hot API responses (e.g., exam timetables) in RAM using **Cache-Aside**: check cache first -> on miss, query DB -> save in cache with a **TTL** (expiry time).\n- **Cache Invalidation:** Always set sensible TTLs or update/delete cache entries on writes so users don’t read stale data.',
      },
      {
        heading: '3. Database Scaling: Indexing, Read Replicas & Sharding',
        explanation:
          'When one database slows down under traffic, scale it in stages:\n1. **B-Tree Indexes:** Turn $O(n)$ full-table scans into $O(\\log n)$ index lookups.\n2. **Read Replicas:** Send writes to one **Primary** DB and spread `SELECT` reads across multiple **Replica** copies.\n3. **Sharding (Horizontal Partitioning):** Split massive tables across separate machines by key (e.g., Student IDs `0–500k` on Shard A, `500k–1M` on Shard B).',
      },
      {
        heading: '4. The CAP Theorem & Reliability Trade-offs',
        explanation:
          'In any distributed network, cable cuts or packet drops (**Network Partitions, P**) will eventually happen. The **CAP Theorem** proves that during a partition, a distributed store must choose between:\n- **Consistency (C):** Every read sees the latest write (or fails safely)—essential for bank balances and ticket seats.\n- **Availability (A):** Every request gets a response, even if slightly stale (**eventual consistency**)—great for social feeds and view counters.',
        keyIdea: 'Partitions happen in real networks, so practical systems choose CP (strict accuracy) or AP (always responds).',
      },
      {
        heading: '5. Message Queues & Containers (Docker)',
        explanation:
          'Never make a user’s HTTP request wait 8 seconds while your server generates a PDF report or sends 50 emails. Push heavy tasks onto an **asynchronous Message Queue** (RabbitMQ/Kafka) so background workers process them smoothly without dropping spikes.\n\n**Docker Containers** package code, runtime, and OS libraries into one reproducible image so `"it works on my machine"` becomes `"it runs identically in production."`',
      },
    ],
    commonMistakes: [
      'Storing user login sessions only in one server’s local RAM when running multiple servers behind a load balancer—store sessions in Redis or signed JWTs instead.',
      'Caching without a TTL or invalidation plan, causing stale prices or permissions to linger.',
      'Assuming vertical scaling alone gives high availability—one power or disk outage still takes the whole site offline.',
    ],
    workedExamples: [
      {
        id: 'cs-sys-ex1',
        title: 'Estimating Cache Impact on Latency & DB Load',
        problem: 'An endpoint takes `80 ms` from SQL and `2 ms` from Redis. If `90%` of requests hit Redis, find average latency and DB load reduction.',
        solution:
          '1. Average latency $= 0.90(2\\text{ ms}) + 0.10(82\\text{ ms}) = 1.8 + 8.2 = \\mathbf{10\\text{ ms}}$ (8x faster!).\n2. Database queries drop by **$90\\%$** (only 1 in 10 requests hits SQL).',
      },
      {
        id: 'cs-sys-ex2',
        title: 'Designing a URL Shortener (TinyURL)',
        problem: 'Sketch the core components for a URL shortener handling 10x more reads than writes.',
        solution:
          '- Encode an auto-incrementing ID (or hash) in Base62 (`0-9, a-z, A-Z`) -> 7 chars yields $62^7 \\approx 3.5$ trillion links.\n- Put hot short-code -> long-URL mappings in **Redis** for sub-millisecond `302 Redirect` reads.\n- Use a Primary DB with **Read Replicas** for persistent storage.',
      },
      {
        id: 'cs-sys-ex3',
        title: 'Choosing CP vs AP for Real Apps',
        problem: 'Pick CP or AP for (a) mobile money wallet transfer and (b) trending video view count.',
        solution:
          '(a) **CP (Consistency):** Never allow double-spending or stale balances during a network split.\n(b) **AP (Availability):** Showing `12,400` vs `12,403` views briefly is totally acceptable to keep pages fast and up.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-sys-q1',
        difficulty: 'Foundation',
        prompt: 'Give one major reliability advantage of horizontal scaling behind a load balancer over vertical scaling.',
        hint: 'What happens if the single big server reboots or crashes?',
        answer: 'Horizontal scaling eliminates a single point of failure: if one instance crashes or upgrades, the load balancer automatically routes traffic to remaining healthy instances.',
      },
      {
        id: 'cs-sys-q2',
        difficulty: 'Standard',
        prompt: 'Explain the 3 steps of the **Cache-Aside** read pattern.',
        hint: 'Check cache -> fallback to DB -> populate cache.',
        answer: '1. App checks Redis cache first; if hit, return immediately. 2. On cache miss, query the database. 3. Write the fetched result into Redis with a TTL before returning it to the client.',
      },
      {
        id: 'cs-sys-q3',
        difficulty: 'Standard',
        prompt: 'Why should sending confirmation emails or resizing uploaded photos happen via a background message queue instead of inside the main API request?',
        hint: 'Consider HTTP timeouts, latency, and transient SMTP failures.',
        answer: 'Offloading slow external work keeps API responses instant (`< 100 ms`), absorbs traffic bursts safely inside the queue, and allows automatic retries if the email service temporarily fails.',
      },
      {
        id: 'cs-sys-q4',
        difficulty: 'Exam',
        prompt: 'How do Read Replicas improve database throughput, and what subtle bug can happen right after a user updates their profile?',
        hint: 'Think about **replication lag** between Primary and Replica.',
        answer: 'Read replicas offload heavy `SELECT` traffic from the single Primary writer. However, asynchronous replication has a brief **replication lag** (milliseconds), so a user who immediately reloads after editing might briefly read old data unless "read-your-own-writes" routes straight to Primary.',
      },
    ],
    quickRecap: [
      'Load balancers + stateless servers enable horizontal scaling and zero-downtime resilience.',
      'CDNs and Redis caches cut latency and shield databases from repetitive reads.',
      'Indexes, read replicas, and sharding scale storage as datasets grow.',
      'Asynchronous queues keep user requests fast while reliably processing heavy background jobs.',
    ],
  },

  'cs-ext-testing-clean-code': {
    topicId: 'cs-ext-testing-clean-code',
    overview:
      'Anyone can write code that works once; professional engineers write code that stays easy to read, test, and extend six months later. Automated testing, clean modular architecture, and proven design patterns turn fragile scripts into dependable software.',
    sections: [
      {
        heading: '1. Clean Functions, Naming & Single Responsibility',
        explanation:
          'Code is read 10x more often than it is written. Keep every module clear with three habits:\n- **Intention-revealing names:** `calculateNetPay(gross, taxRate)` beats `calc(a, b)`.\n- **Small focused functions:** Each function should do **one coherent job** well (Single Responsibility Principle) and keep pure calculations separate from UI rendering or database I/O.\n- **Early returns (Guard clauses):** Handle invalid/empty inputs at the top instead of nesting 5 `if` blocks deep.',
        keyIdea: 'Separate pure logic (easy to unit-test in milliseconds) from UI and network side-effects.',
      },
      {
        heading: '2. The Testing Pyramid: Unit, Integration & End-to-End',
        explanation:
          '- **Unit Tests (Bottom — Many, Instant):** Test pure functions in isolation (`assert.equal(tax(1000), 180)`). Run hundreds in under 1 second.\n- **Integration Tests (Middle):** Verify modules working together (e.g., API route talking to a test database).\n- **End-to-End / E2E Tests (Top — Few, Realistic):** Drive a real headless browser (`Playwright`) to verify critical user journeys from login to checkout.',
      },
      {
        heading: '3. Writing Bulletproof Unit Tests (AAA Pattern)',
        explanation:
          'Every great test follows **Arrange – Act – Assert**:\n1. **Arrange:** Set up clean sample inputs and edge cases (empty array, zero, negative, maximum boundary).\n2. **Act:** Call the function under test.\n3. **Assert:** Verify the exact expected output or error thrown.\n\n**Test-Driven Development (TDD)** writes a failing test first, writes the simplest code to pass it, then refactors with confidence.',
        codeSnippet: 'test("discount caps at 50%", () => {\n  assert.equal(applyDiscount(100, 0.8), 50);\n});',
      },
      {
        heading: '4. Classic Design Patterns You Actually Use',
        explanation:
          'Design patterns are reusable blueprints for recurring architecture problems:\n- **Strategy Pattern:** Swap algorithms cleanly at runtime (e.g., passing `sortFn` or payment handlers `MpesaStrategy`, `CardStrategy`) instead of giant `if/else` chains.\n- **Observer Pattern:** Let components subscribe to state updates automatically (event listeners, React state hooks, WebSocket feeds).\n- **Factory Pattern:** Centralize object creation (`createParser(fileExt)`) so callers don’t hardcode concrete classes.',
        keyIdea: 'Use patterns to eliminate giant switch statements and decouple callers from implementation details.',
      },
      {
        heading: '5. Code Reviews & Continuous Integration (CI)',
        explanation:
          'Modern teams automate quality gates on every pull request using **CI pipelines**: automatically running TypeScript typechecks (`tsc`), linters (`eslint`), unit tests, and production builds (`vite build`) before merging into `main`—catching bugs before users ever see them.',
      },
    ],
    commonMistakes: [
      'Testing only the "happy path" and skipping edge cases (`0`, empty string `""`, `null`, negative numbers, duplicates).',
      'Coupling business math tightly inside React JSX components or SQL controllers, making fast unit testing impossible.',
      'Mocking everything in a test until the test only checks the mock instead of real behavior.',
    ],
    workedExamples: [
      {
        id: 'cs-swe-ex1',
        title: 'Refactoring Deep Nesting with Guard Clauses',
        problem: 'Simplify nested checks in a withdrawal validator `withdraw(balance, amount)`.',
        solution:
          'Instead of nesting `if amount > 0: if amount <= balance: ...`, return errors early:\n```python\ndef withdraw(balance, amount):\n    if amount <= 0:\n        return "Invalid amount"\n    if amount > balance:\n        return "Insufficient funds"\n    return balance - amount\n```',
      },
      {
        id: 'cs-swe-ex2',
        title: 'Applying Strategy Pattern to Shipping Rates',
        problem: 'Replace an ugly `if method == ...` chain for `standard`, `express`, and `pickup` shipping.',
        solution:
          'Map each method key to a small pricing strategy function:\n`strategies = { "standard": lambda w: 2000 + 500*w, "express": lambda w: 5000 + 1000*w, "pickup": lambda w: 0 }`.\nAdding `"drone"` later requires zero changes to checkout logic!',
      },
      {
        id: 'cs-swe-ex3',
        title: 'Designing Edge-Case Tests for `average(nums)`',
        problem: 'List 4 boundary test cases for a function `average(nums)` returning the arithmetic mean.',
        solution:
          '1. Standard list: `[10, 20, 30] -> 20`.\n2. Single element: `[7] -> 7`.\n3. Negative values: `[-5, 5] -> 0`.\n4. Empty list `[]`: must throw an explicit error or return defined sentinel rather than crashing with division by zero.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-swe-q1',
        difficulty: 'Foundation',
        prompt: 'What do the three steps **Arrange, Act, Assert** mean in a unit test?',
        hint: 'Setup -> Run -> Verify.',
        answer: '**Arrange** prepares inputs/dependencies, **Act** invokes the target function, and **Assert** verifies the returned result or thrown exception matches expectations.',
      },
      {
        id: 'cs-swe-q2',
        difficulty: 'Standard',
        prompt: 'Why does the Testing Pyramid keep many unit tests and relatively fewer full-browser E2E tests?',
        hint: 'Compare speed, cost, and flakiness.',
        answer: 'Unit tests run in milliseconds, pinpoint exact broken lines, and never flake on network timing. E2E browser tests verify real UI integration but run orders of magnitude slower, so they should guard key end-to-end journeys.',
      },
      {
        id: 'cs-swe-q3',
        difficulty: 'Standard',
        prompt: 'Which design pattern lets a notification service alert email, SMS, and push modules without hardcoding them inside the order processor?',
        hint: 'Think publish/subscribe event listeners.',
        answer: 'The **Observer** pattern: email, SMS, and push handlers subscribe to an `"orderPlaced"` event without coupling the order core to each channel.',
      },
      {
        id: 'cs-swe-q4',
        difficulty: 'Exam',
        prompt: 'Explain the Single Responsibility Principle (SRP) and why mixing database SQL directly inside UI event handlers violates it.',
        hint: 'Think about reasons a file has to change and testability.',
        answer: 'SRP states a module should have one cohesive responsibility. Mixing SQL inside UI components binds layout changes to database schema changes, prevents reusing queries across routes, and forces browser rendering just to test data rules.',
      },
    ],
    quickRecap: [
      'Pure decoupled functions + early guard returns make code clean and instantly testable.',
      'Follow the Testing Pyramid: lots of fast unit tests, targeted integration tests, key E2E checks.',
      'Strategy, Observer, and Factory patterns solve recurring flexibility problems cleanly.',
      'Automated CI runs lint, typechecks, tests, and builds on every change.',
    ],
  },
};
