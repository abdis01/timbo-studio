import type { TopicStudyGuide } from './types';

export const CS_FORM_VI_GUIDES: Record<string, TopicStudyGuide> = {
  'cs-vi-web-frontend': {
    topicId: 'cs-vi-web-frontend',
    overview:
      'Every website or web app you use runs inside the browser across three clear layers: semantic **HTML** for structure and meaning, modern **CSS** (Flexbox, Grid, custom variables) for responsive visual layout, and **JavaScript / DOM** for live interaction, form validation, and asynchronous API updates. Mastering these fundamentals ensures fast, accessible interfaces across phones, tablets, and desktops.',
    sections: [
      {
        heading: '1. Semantic HTML5 & Web Accessibility',
        explanation:
          'Using `<div onclick="...">` everywhere hides structure from screen readers and search engines. **Semantic HTML5** gives every region clear meaning:\n- `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`\n- Real `<button>` for actions and `<a href>` for page links (giving keyboard `Tab`/`Enter` focus automatically)\n- `<label for="email">` paired with `<input id="email" type="email" required>`\n- Descriptive `alt="..."` attributes on images',
        keyIdea: 'Semantic tags make websites accessible to keyboard users, screen readers, and mobile devices automatically.',
      },
      {
        heading: '2. CSS Box Model, Specificity & Responsive Layouts',
        explanation:
          'Every element on screen is a rectangular box layered inside out: **Content -> Padding -> Border -> Margin**. Always set `box-sizing: border-box;` so `width` includes padding and borders predictably!\n\n### Flexbox vs. CSS Grid\n- **Flexbox (`display: flex`):** Best for **1-dimensional** rows or columns (navbars, button bars, card headers) using `justify-content` and `align-items`.\n- **CSS Grid (`display: grid`):** Best for **2-dimensional** page layouts (`grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`), adapting effortlessly from mobile (`390px`) to desktop (`1440px`) without horizontal overflow!',
        codeSnippet: '.grid-cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 1rem;\n}',
      },
      {
        heading: '3. JavaScript DOM Manipulation & Events',
        explanation:
          'When a browser loads HTML, it builds a live tree of objects called the **DOM (Document Object Model)**. JavaScript selects nodes (`document.querySelector`), listens for user events (`addEventListener("submit", ...)`), and updates text or classes safely (`textContent`, `classList.toggle`).\n\n### Always Prefer `textContent` Over `innerHTML`\nSetting `element.textContent = userInput` escapes HTML characters automatically, blocking **Cross-Site Scripting (XSS)** attacks!',
      },
      {
        heading: '4. Client-Side Validation & Asynchronous `fetch()`',
        explanation:
          'Validate forms on the client for instant user feedback (empty fields, email format, password length), then talk to backend REST APIs cleanly without reloading the entire page using **`async / await fetch()`** and JSON:',
        codeSnippet: 'async function loadProfile() {\n  const res = await fetch("/api/profile");\n  if (!res.ok) throw new Error("Failed");\n  const data = await res.json();\n  nameEl.textContent = data.fullName;\n}',
        keyIdea: 'Client validation improves UX, while server validation remains mandatory for real security.',
      },
      {
        heading: '5. Performance & Progressive Web UX',
        explanation:
          'Keep mobile sites snappy by compressing images, loading scripts with `defer`, honoring `prefers-reduced-motion`, maintaining strong color contrast (`>= 4.5:1`), and avoiding layout shifts.',
      },
    ],
    commonMistakes: [
      'Inserting untrusted user text via `innerHTML`, opening Cross-Site Scripting (XSS) vulnerabilities.',
      'Using fixed pixel widths (`width: 600px`) on cards or tables, causing horizontal scrollbars on `390px` mobile screens.',
      'Forgetting `event.preventDefault()` inside a JavaScript form `submit` handler, causing the whole page to unexpectedly reload.',
    ],
    workedExamples: [
      {
        id: 'cs-fe-ex1',
        title: 'Building a Responsive Card Grid Without Media Queries',
        problem: 'Write CSS so topic cards arrange 1-per-row on mobile and 3–4 per row on desktop.',
        solution:
          'Use CSS Grid `auto-fit` with `minmax`: `display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;`. Columns adjust automatically to any viewport width.',
      },
      {
        id: 'cs-fe-ex2',
        title: 'Safe Live Form Validation in JavaScript',
        problem: 'Validate that a student mark input is between `0` and `100` before calling an API.',
        solution:
          '```js\nform.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const score = Number(scoreInput.value);\n  if (Number.isNaN(score) || score < 0 || score > 100) {\n    errorEl.textContent = "Enter a mark between 0 and 100.";\n    return;\n  }\n  errorEl.textContent = "";\n});\n```',
      },
      {
        id: 'cs-fe-ex3',
        title: 'Calculating Actual Box Width',
        problem: 'A box has `width: 200px`, `padding: 20px`, `border: 5px`. What is its total rendered width under `content-box` vs. `border-box`?',
        solution:
          '- Under default `content-box`: $200 + 2(20) + 2(5) = \\mathbf{250\\text{ px}}$.\n- Under `border-box`: total width stays **`200 px`** (padding and border fit inside).',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-fe-q1',
        difficulty: 'Foundation',
        prompt: 'Why should interactive clicks use `<button>` or `<a>` instead of `<div onclick="...">`?',
        hint: 'Think keyboard navigation and screen readers.',
        answer: 'Native `<button>` and `<a>` elements are automatically focusable via `Tab`, respond to `Enter`/`Space`, and announce their role clearly to screen readers.',
      },
      {
        id: 'cs-fe-q2',
        difficulty: 'Standard',
        prompt: 'When should you choose **CSS Flexbox** vs. **CSS Grid**?',
        hint: '1D row/column vs 2D rows+columns.',
        answer: 'Choose **Flexbox** for 1-dimensional alignment along a single row or column (like a header toolbar); choose **Grid** for 2-dimensional layouts controlling rows and columns together.',
      },
      {
        id: 'cs-fe-q3',
        difficulty: 'Standard',
        prompt: 'Why is `el.textContent = comment` safer than `el.innerHTML = comment`?',
        hint: 'What if `comment` contains `<script>` or `<img onerror=...>`?',
        answer: '`textContent` treats the input strictly as plain text characters, whereas `innerHTML` parses HTML tags and can execute malicious injected JavaScript (**XSS**).',
      },
      {
        id: 'cs-fe-q4',
        difficulty: 'Exam',
        prompt: 'Explain the role of `await fetch()` and checking `res.ok` when building a dynamic single-page interface.',
        hint: 'Remember `fetch` only rejects on network disconnection, NOT on HTTP 404 or 500.',
        answer: '`await fetch(url)` requests data asynchronously without freezing the UI thread. Checking `if (!res.ok)` is critical because HTTP 404/500 responses still resolve the promise; checking `res.ok` lets the UI display a helpful error message before calling `await res.json()`.',
      },
    ],
    quickRecap: [
      'Semantic HTML + real `<button>`/`<label>` elements power accessibility and SEO.',
      'Use `box-sizing: border-box`, Flexbox (1D), and Grid (2D) for responsive mobile-ready layouts.',
      'Always render user strings with `textContent`, never raw `innerHTML`.',
      'Check `res.ok` after `fetch()` and pair client UX checks with server validation.',
    ],
  },

  'cs-vi-web-backend': {
    topicId: 'cs-vi-web-backend',
    overview:
      'While the front-end handles display in the user’s browser, the **Back-End** enforces business rules, hashes passwords, runs SQL queries, issues authentication tokens, and exposes clean **REST APIs**. Understanding HTTP methods, status codes, stateless tokens vs. cookies, and input validation protects every application you ship.',
    sections: [
      {
        heading: '1. Client–Server Request/Response Cycle & HTTP Methods',
        explanation:
          'Every API interaction maps CRUD actions cleanly onto HTTP verbs:\n- **`GET /api/students`** — Read records (safe & idempotent, no side-effects).\n- **`POST /api/students`** — Create a new record (returns `201 Created`).\n- **`PUT` / `PATCH /api/students/42`** — Replace or partially update record `42`.\n- **`DELETE /api/students/42`** — Remove record `42`.',
        keyIdea: 'Keep URLs as plural nouns (`/api/courses`) and let HTTP methods express the action (`GET`, `POST`, `PATCH`, `DELETE`).',
      },
      {
        heading: '2. Essential HTTP Status Codes',
        explanation:
          'Status codes tell client code immediately what happened:\n- **`200 OK` / `201 Created`:** Success / resource created.\n- **`400 Bad Request`:** Client sent invalid fields or missing input.\n- **`401 Unauthorized`:** Missing or invalid authentication login.\n- **`403 Forbidden`:** Logged in, but role lacks permission (e.g., student trying to edit exam grades!).\n- **`404 Not Found`:** Requested resource does not exist.\n- **`500 Internal Server Error`:** Unexpected server crash.',
      },
      {
        heading: '3. Sessions, Cookies & Stateless Tokens (JWT)',
        explanation:
          'HTTP itself is stateless—the server forgets you after every single request! Apps remember who you are in two ways:\n- **Server Sessions + `HttpOnly` Cookie:** Server creates a random Session ID stored in Redis/DB and sends it in a `Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax` header (`HttpOnly` blocks JS from stealing it!).\n- **Signed JWTs (JSON Web Tokens):** Server signs a compact `header.payload.signature` token sent via `Authorization: Bearer <token>`. Always verify the cryptographic signature on the server before trusting any claim!',
      },
      {
        heading: '4. Defending Against OWASP Top Backend Flaws',
        explanation:
          '- **SQL Injection (`\' OR 1=1 --`):** NEVER concatenate user strings into SQL! Always use **Parameterized Queries / Prepared Statements** (`db.query("SELECT * FROM users WHERE email = ?", [email])`) so inputs are strictly data, never executable SQL.\n- **Broken Access Control (IDOR):** Even after verifying login, ALWAYS check ownership (`WHERE order_id = ? AND user_id = ?`) so User A cannot read User B’s receipts by changing `/orders/101` to `/orders/102`!\n- **Server-Side Input Validation:** Validate schemas, types, and bounds on the backend—anyone can bypass browser HTML using `curl`.',
        codeSnippet: '// SAFE parameterized query\nconst rows = await db.execute(\n  "SELECT id, name FROM students WHERE id = ? AND school_id = ?",\n  [studentId, currentUser.schoolId]\n);',
        keyIdea: 'Prepared statements kill SQL injection completely; ownership checks kill IDOR leaks.',
      },
      {
        heading: '5. Environment Secrets & API Proxy Pattern',
        explanation:
          'Keep database passwords, signing secrets, and third-party API keys strictly inside server environment variables (`process.env.DB_SECRET`), never inside client React code or Git commits. Client apps call your own `/api/*` backend proxy route.',
      },
    ],
    commonMistakes: [
      'Building SQL queries with string interpolation (`"... WHERE id = " + req.params.id`) instead of parameterized placeholders.',
      'Checking only authentication ("is user logged in?") without checking authorization ("does this user own record #42?").',
      'Returning `200 OK` with `{ "error": "Not found" }` instead of proper HTTP `404` or `400` status codes.',
    ],
    workedExamples: [
      {
        id: 'cs-be-ex1',
        title: 'Fixing a SQL Injection Vulnerability',
        problem: 'Spot the flaw in `SELECT * FROM users WHERE username = \'${input}\'` and fix it.',
        solution:
          'If `input` is `admin\' --`, the query comments out password checks and logs in as admin! Fix with a prepared statement:\n`db.query("SELECT * FROM users WHERE username = ?", [input])`.',
      },
      {
        id: 'cs-be-ex2',
        title: 'Designing REST Endpoints for a Library App',
        problem: 'Define clean REST routes, HTTP methods, and status codes for listing books, adding a book, and deleting a book.',
        solution:
          '- List books: `GET /api/books` -> `200 OK`\n- Add book: `POST /api/books` -> `201 Created` (or `400` if invalid)\n- Remove book: `DELETE /api/books/:id` -> `200 OK` / `204 No Content` (or `403` if not librarian).',
      },
      {
        id: 'cs-be-ex3',
        title: 'Stopping an IDOR Attack on Exam Transcripts',
        problem: 'A student visits `/api/transcript/88` and changes the URL to `/api/transcript/89` to see a classmate’s grades. How do you stop this on the server?',
        solution:
          'Read `requesterId` from the verified session/JWT, and verify `transcript.studentId === requesterId || requesterRole === "teacher"` before returning data—otherwise respond **`403 Forbidden`**.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-be-q1',
        difficulty: 'Foundation',
        prompt: 'What is the difference between HTTP status codes `401 Unauthorized` and `403 Forbidden`?',
        hint: 'Unauthenticated vs lacking permission.',
        answer: '**`401`** means the client is not authenticated (missing or invalid login/token). **`403`** means the server knows who you are, but your role lacks permission for that resource.',
      },
      {
        id: 'cs-be-q2',
        difficulty: 'Standard',
        prompt: 'Why should session cookies be flagged with `HttpOnly`, `Secure`, and `SameSite=Lax`?',
        hint: 'Consider JavaScript XSS cookie theft, plaintext HTTP sniffing, and CSRF.',
        answer: '`HttpOnly` blocks client JavaScript (`document.cookie`) from reading the token during XSS; `Secure` sends it only over HTTPS; `SameSite=Lax` helps block cross-site request forgery (CSRF).',
      },
      {
        id: 'cs-be-q3',
        difficulty: 'Standard',
        prompt: 'How do parameterized SQL queries completely stop SQL injection?',
        hint: 'Think SQL parse tree vs raw string concatenation.',
        answer: 'The SQL engine compiles the query template with `?` placeholders *first*, then binds user values strictly as literal parameters—so quotes or `--` inside inputs can never change the SQL command structure.',
      },
      {
        id: 'cs-be-q4',
        difficulty: 'Exam',
        prompt: 'Why must business rules (like checking negative order quantities or admin permissions) ALWAYS run on the backend even if the React UI already checks them?',
        hint: 'Can someone bypass your React form completely?',
        answer: 'Anyone can send custom JSON payloads directly to `/api/*` using browser DevTools, Postman, or `curl`—completely bypassing all HTML/React checks. Only server-side checks protect the database and business invariants.',
      },
    ],
    quickRecap: [
      'REST maps CRUD cleanly to `GET`, `POST`, `PUT/PATCH`, `DELETE` and clear HTTP status codes.',
      'Store session IDs in `HttpOnly; Secure` cookies or verify signed JWTs server-side.',
      'Always use parameterized SQL queries to prevent SQL injection.',
      'Enforce role + ownership authorization and input validation on every server route.',
    ],
  },

  'cs-vi-linear-trees-graphs': {
    topicId: 'cs-vi-linear-trees-graphs',
    overview:
      'Picking the right data structure often matters more than writing faster loops: choosing a hash table or binary search tree instead of a flat list can turn a 10-second lag into 1 millisecond! Learn linear structures (arrays, linked lists, stacks, queues), hierarchical trees (BSTs & traversals), and networks of graphs (BFS, DFS, Dijkstra, MST).',
    sections: [
      {
        heading: '1. Arrays vs. Linked Lists',
        explanation:
          '- **Arrays (Contiguous Memory):** Elements sit side-by-side in RAM, giving **$O(1)$ instant random access** (`arr[500]`) and awesome CPU cache locality. Inserting/deleting in the middle takes $O(n)$ shifting.\n- **Linked Lists (Pointer Nodes):** Each node holds `(value, next)`. Inserting/deleting at a known pointer takes **$O(1)$**, but jumping to the 500th item requires walking from the head in **$O(n)$**.',
        keyIdea: 'Arrays win at random indexing and cache speed; linked lists win at $O(1)$ splice edits at known nodes.',
      },
      {
        heading: '2. Stacks (LIFO) & Queues (FIFO)',
        explanation:
          '- **Stack (Last-In, First-Out):** `push` and `pop` from the top (`O(1)`). Powers Undo/Redo history, balanced bracket checking `({[]})`, DFS, and the CPU Function Call Stack.\n- **Queue (First-In, First-Out):** `enqueue` at the rear, `dequeue` from the front (`O(1)` using a circular buffer or doubly-linked list). Powers print queues, OS CPU Ready queues, and BFS shortest-hop search.\n- **Priority Queue (Min-Heap):** Always pops the smallest/urgent priority key in $O(\\log n)$—powering Dijkstra’s algorithm!',
      },
      {
        heading: '3. Binary Search Trees (BST) & Tree Traversals',
        explanation:
          'A **Tree** connects nodes without cycles starting from a **Root**. In a **Binary Search Tree**, every node obeys: `left subtree < node < right subtree`—making search, insert, and delete **$O(\\log n)$** when balanced (like AVL/Red-Black trees; $O(n)$ worst case if skewed like a stick!).\n\n### Three Classic DFS Traversals\n- **In-order (`Left -> Root -> Right`):** Prints a BST in **sorted ascending order**!\n- **Pre-order (`Root -> Left -> Right`):** Copies or serializes a tree from top down.\n- **Post-order (`Left -> Right -> Root`):** Evaluates expression trees or safely deletes child nodes before parents.',
        keyIdea: 'In-order traversal of any valid Binary Search Tree ALWAYS yields sorted values.',
      },
      {
        heading: '4. Graphs: Adjacency Lists vs. Matrices',
        explanation:
          'A **Graph** $G = (V, E)$ models real networks: roads between Tanzanian cities, internet routers, or social connections (directed vs undirected, weighted vs unweighted).\n- **Adjacency Matrix ($V \\times V$ grid):** $O(1)$ edge check, uses $O(V^2)$ memory (good only for dense graphs).\n- **Adjacency List (array of neighbor lists):** Uses $O(V + E)$ memory—far better for sparse real-world road/web graphs!',
      },
      {
        heading: '5. Graph Algorithms: BFS, DFS, Dijkstra & Prim’s MST',
        explanation:
          '- **BFS (Queue):** Explores ring-by-ring—guarantees **minimum-hop shortest path** on unweighted graphs.\n- **DFS (Stack/Recursion):** Dives deep down one branch—great for cycle detection, topological sorting, and maze paths.\n- **Dijkstra’s Algorithm (Min-Heap):** Finds **minimum total weight** path from a start node when all edge weights $\\ge 0$.\n- **Prim’s / Kruskal’s MST:** Connects all $V$ vertices with $V - 1$ edges at minimum total cable/road cost.',
        formula: '\\text{Spanning Tree of } |V| \\text{ nodes always has } |V| - 1 \\text{ edges.}',
      },
    ],
    commonMistakes: [
      'Using Dijkstra’s algorithm on a graph containing *negative* edge weights (greedy finalization fails—use Bellman-Ford instead).',
      'Implementing a Queue with Python `list.pop(0)`, which shifts all remaining items in $O(n)$ instead of $O(1)$ (`collections.deque`).',
      'Forgetting a `visited` set in BFS/DFS on cyclic graphs, causing an infinite loop.',
    ],
    workedExamples: [
      {
        id: 'cs-ds-ex1',
        title: 'Tracing In-Order & Pre-Order BST Traversals',
        problem: 'For BST with root `10`, left child `5` (children `2, 7`), right child `15` (child `20`), give In-order and Pre-order sequences.',
        solution:
          '- **In-order (`L -> Root -> R`):** **`2, 5, 7, 10, 15, 20`** (sorted!).\n- **Pre-order (`Root -> L -> R`):** **`10, 5, 2, 7, 15, 20`**.',
      },
      {
        id: 'cs-ds-ex2',
        title: 'Checking Balanced Parentheses with a Stack',
        problem: 'Trace a Stack on `"{[()]}"` vs `"{[(])}"`.',
        solution:
          '1. `"{[()]}"`: Push `{`, `[`, `(`. Next `)` matches `(`, `]` matches `[`, `}` matches `{`. Stack ends empty -> **Valid**.\n2. `"{[(])}"`: Top of stack is `(` when `]` arrives -> mismatch -> **Invalid**!',
      },
      {
        id: 'cs-ds-ex3',
        title: 'Tracing Dijkstra’s Shortest Path',
        problem: 'Edges: `A-B(2)`, `A-C(5)`, `B-C(1)`, `C-D(3)`. Find shortest path from `A` to `D`.',
        solution:
          '1. Start `dist[A]=0`. Relax neighbors: `B=2`, `C=5`.\n2. Pop closest `B(2)`. Relax `B->C`: $2 + 1 = 3 < 5$, so update `C=3`!\n3. Pop `C(3)`. Relax `C->D`: $3 + 3 = 6$.\nShortest path `A -> B -> C -> D` has cost **`6`**.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-ds-q1',
        difficulty: 'Foundation',
        prompt: 'Which data structure follows **LIFO**, and name two real computing uses for it?',
        hint: 'Last-In, First-Out.',
        answer: 'A **Stack** follows LIFO. Uses: tracking the CPU function call stack, Undo/Redo history, balanced bracket parsing, and DFS traversal.',
      },
      {
        id: 'cs-ds-q2',
        difficulty: 'Standard',
        prompt: 'What order does **In-order traversal** print on any valid Binary Search Tree, and why?',
        hint: 'Left < Root < Right.',
        answer: 'It outputs all elements in **sorted ascending order**, because every item in the left subtree is smaller than the root, and every item in the right subtree is larger.',
      },
      {
        id: 'cs-ds-q3',
        difficulty: 'Standard',
        prompt: 'When should you represent a graph as an **Adjacency List** rather than an **Adjacency Matrix**?',
        hint: 'Compare memory for 10,000 cities with ~25,000 highways ($10^8$ vs $3.5\\times 10^4$).',
        answer: 'Whenever the graph is **sparse** (most pairs of vertices have no direct edge), because an Adjacency List uses only $O(V + E)$ memory instead of $O(V^2)$ and iterates only actual neighbors.',
      },
      {
        id: 'cs-ds-q4',
        difficulty: 'Exam',
        prompt: 'Explain the difference between a **Shortest Path Tree (Dijkstra)** and a **Minimum Spanning Tree (Prim)** on the same weighted road network.',
        hint: 'One minimizes distance from ONE hub to each town; the other minimizes TOTAL asphalt needed to connect all towns.',
        answer: '**Dijkstra** minimizes the *cumulative distance from a specific source node* to each destination. **Prim’s MST** minimizes the *sum of all edge weights in the entire spanning tree* connecting all vertices—not necessarily giving shortest paths between arbitrary pairs.',
      },
    ],
    quickRecap: [
      'Arrays give $O(1)$ indexing; Linked Lists give $O(1)$ known-node insertion.',
      'Stacks (LIFO) power call stacks/DFS; Queues (FIFO) power scheduling/BFS.',
      'BSTs support $O(\\log n)$ balanced search and sorted In-order traversal.',
      'BFS finds min-hop paths; Dijkstra finds min-weight paths ($\\ge 0$); Prim/Kruskal build MSTs.',
    ],
  },

  'cs-vi-sorting-searching': {
    topicId: 'cs-vi-sorting-searching',
    overview:
      'Why does searching 1 billion sorted phone numbers take 30 checks while scanning unsorted data takes up to 1 billion? Algorithm analysis (**Big-O**) measures how runtime scales as input size $n$ explodes—helping you pick cleanly between Linear/Binary Search, quadratic sorts (Bubble/Insertion), and fast $O(n \\log n)$ Divide-and-Conquer algorithms (Merge Sort, Quick Sort).',
    sections: [
      {
        heading: '1. Big-O Asymptotic Notation ($O(1)$ to $O(2^n)$)',
        explanation:
          'Big-O drops constant factors and lower-order terms ($3n^2 + 10n + 5 \\to O(n^2)$) to show how fast work grows as $n \\to \\infty$:\n- **$O(1)$ Constant:** Array index `arr[i]`, Hash map lookup.\n- **$O(\\log n)$ Logarithmic:** Binary Search (halving problem each step—1,000,000 items take ~20 checks!).\n- **$O(n)$ Linear:** Single pass sum/min/max, Linear Search.\n- **$O(n \\log n)$ Linearithmic:** Merge Sort, Timsort, balanced QuickSort.\n- **$O(n^2)$ Quadratic:** Nested loops (Bubble, Insertion, Selection Sort) — 100k items = 10 billion ops!\n- **$O(2^n)$ Exponential:** Unmemoized naive Fibonacci, brute-force subsets.',
        keyIdea: 'At $n = 100,000$, $O(n \\log n)$ takes milliseconds while $O(n^2)$ can stall for minutes.',
      },
      {
        heading: '2. Linear Search vs. Binary Search',
        explanation:
          '- **Linear Search ($O(n)$):** Works on *any* list (sorted or unsorted) by checking elements 0, 1, 2... sequentially.\n- **Binary Search ($O(\\log n)$):** Requires a **sorted array**. Compare target with `mid = (low + high) // 2` and discard half the search window each step until `low > high`.',
        formula: '\\text{Max Binary Search steps for } n \\text{ items} \\approx \\lceil \\log_2(n + 1) \\rceil',
      },
      {
        heading: '3. Simple $O(n^2)$ Sorts: Bubble & Insertion Sort',
        explanation:
          '- **Bubble Sort:** Repeatedly swaps out-of-order neighbors so max items bubble right. Best $O(n)$ with early-exit flag; average/worst $O(n^2)$.\n- **Insertion Sort:** Builds a sorted prefix left-to-right just like sorting playing cards in your hand. Amazing on tiny ($n < 32$) or **nearly-sorted** arrays ($O(n)$ best case!), which is why Python’s `Timsort` uses Insertion Sort on small chunks!',
      },
      {
        heading: '4. Fast $O(n \\log n)$ Sorts: Merge Sort & Quick Sort',
        explanation:
          'Both use **Divide and Conquer**:\n- **Merge Sort:** Splits array cleanly in half recursively, sorts each half, and zips two sorted halves together in $O(n)$. **Guaranteed $O(n \\log n)$** worst-case and **stable** (keeps equal keys in original order), using $O(n)$ extra merge memory.\n- **Quick Sort:** Picks a **pivot**, partitions smaller items left and larger items right **in-place** ($O(\\log n)$ stack space), then recurses. Average $O(n \\log n)$ and super cache-friendly, though poor pivot choice on sorted data degrades to $O(n^2)$ unless randomized/median-of-3 pivots are used!',
        keyIdea: 'Merge Sort guarantees $O(n \\log n)$ worst-case + stability; Quick Sort is fast in-place on average.',
      },
      {
        heading: '5. Choosing the Right Algorithm in Real Software',
        explanation:
          'Real standard libraries blend strategies: **Timsort** (Python/Java objects) merges **Merge Sort + Insertion Sort**, while **Introsort** (C++ `std::sort`) starts with **Quick Sort**, switches to **Heap Sort** if recursion gets deep (avoiding $O(n^2)$ worst case), and finishes tiny partitions with **Insertion Sort**!',
      },
    ],
    commonMistakes: [
      'Running Binary Search on an unsorted array without sorting first.',
      'Forgetting that Quick Sort’s worst-case time is $O(n^2)$ when always picking the first/last element on an already-sorted list.',
      'Assuming $O(n^2)$ algorithms are always slower than $O(n \\log n)$ for $n = 10$—for tiny or nearly-sorted arrays, Insertion Sort’s low overhead often wins!',
    ],
    workedExamples: [
      {
        id: 'cs-sort-ex1',
        title: 'Counting Binary Search Checks on 1,000,000 Records',
        problem: 'Compare worst-case comparisons for Linear vs Binary Search on 1,000,000 sorted student IDs.',
        solution:
          '- **Linear Search:** Up to **1,000,000** checks.\n- **Binary Search:** Since $2^{20} = 1,048,576$, at most **20 checks**!',
      },
      {
        id: 'cs-sort-ex2',
        title: 'Tracing One Merge Step in Merge Sort',
        problem: 'Merge sorted left half `[3, 14, 29]` and right half `[5, 14, 40]` while preserving stability.',
        solution:
          'Compare front pointers (`<=` picks left on ties for stability!): `3` -> `5` -> `14` (left) -> `14` (right) -> `29` -> `40` = **`[3, 5, 14, 14, 29, 40]`**.',
      },
      {
        id: 'cs-sort-ex3',
        title: 'Why Insertion Sort Wins on Nearly-Sorted Logs',
        problem: 'A list of 50,000 timestamps has only 3 out-of-order entries swapped locally. Which sort is fastest: Selection Sort or Insertion Sort?',
        solution:
          '**Insertion Sort**! Its inner `while` loop stops immediately whenever `arr[j] <= key`, scanning almost-sorted data in **$O(n)$** (~50k steps), whereas Selection Sort blindly scans the remaining array every pass ($\\sim 1.25 \\times 10^9$ checks).',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-sort-q1',
        difficulty: 'Foundation',
        prompt: 'Order these Big-O classes from fastest growth (best) to slowest (worst) for large $n$: $O(n^2)$, $O(1)$, $O(n \\log n)$, $O(\\log n)$, $O(n)$.',
        hint: 'Constant -> Log -> Linear -> Linearithmic -> Quadratic.',
        answer: '$O(1) < O(\\log n) < O(n) < O(n \\log n) < O(n^2)$.',
      },
      {
        id: 'cs-sort-q2',
        difficulty: 'Standard',
        prompt: 'What does it mean for a sorting algorithm to be **stable**, and give one example of a stable $O(n \\log n)$ sort?',
        hint: 'Think sorting students by grade while keeping alphabetical order on ties.',
        answer: 'A **stable** sort preserves the original relative order of elements that have equal sort keys. **Merge Sort** (and Insertion Sort / Bubble Sort) is stable.',
      },
      {
        id: 'cs-sort-q3',
        difficulty: 'Standard',
        prompt: 'How do you prevent Quick Sort from hitting $O(n^2)$ worst-case behavior on already-sorted input?',
        hint: 'Think about how the pivot is chosen.',
        answer: 'Choose a **random pivot** or **median-of-three** (median of first, middle, last elements) instead of blindly picking the first or last element.',
      },
      {
        id: 'cs-sort-q4',
        difficulty: 'Exam',
        prompt: 'Suppose an unsorted list of $n = 10,000$ numbers will only be searched **once**. Should you sort it with Merge Sort then Binary Search, or just run Linear Search? Explain using Big-O.',
        hint: 'Compare $O(n \\log n + \\log n)$ vs $O(n)$.',
        answer: 'For **one single search**, Linear Search ($O(n)$) is faster than sorting ($O(n \\log n)$) + Binary Search ($O(\\log n)$). Sorting + Binary Search wins overwhelmingly when you perform **many** searches (e.g., $k > \\log n$ queries) on the same dataset.',
      },
    ],
    quickRecap: [
      'Big-O describes asymptotic scaling: $O(1) < O(\\log n) < O(n) < O(n\\log n) < O(n^2) < O(2^n)$.',
      'Binary Search achieves $O(\\log n)$ only on sorted data.',
      'Insertion Sort shines on tiny or nearly-sorted arrays ($O(n)$ best case).',
      'Merge Sort guarantees $O(n \\log n)$ + stability; randomized Quick Sort runs $O(n \\log n)$ in-place.',
    ],
  },

  'cs-vi-automated-systems': {
    topicId: 'cs-vi-automated-systems',
    overview:
      'From smart greenhouse irrigation and automated streetlights to hospital infusion pumps and self-driving drones, **Automated Systems** combine three physical partners: **Sensors** (measuring the world), **Microprocessors** (deciding in real time), and **Actuators** (taking physical action) inside continuous feedback loops.',
    sections: [
      {
        heading: '1. The Sense–Compute–Act Loop',
        explanation:
          'Every automated or embedded system runs an endless real-time cycle:\n1. **Sensors** convert physical quantities (temperature, moisture, light, distance, pressure) into analog voltages or digital pulses.\n2. **ADC (Analog-to-Digital Converter)** translates continuous voltages (e.g., `0–5 V`) into discrete integers (`0–1023` for 10-bit ADC) a CPU understands.\n3. **Microprocessor / Microcontroller** compares readings against target thresholds or PID control equations.\n4. **Actuators** (motors, relays, solenoid water valves, heaters, LEDs) change the physical world.',
        keyIdea: 'Sensors read the environment -> ADC digitizes -> Microprocessor decides -> Actuators change the environment.',
      },
      {
        heading: '2. Open-Loop vs. Closed-Loop Feedback Control',
        explanation:
          '- **Open-Loop:** Runs blindly on a timer (e.g., a garden sprinkler turning on at 06:00 for 20 minutes even during heavy rain!).\n- **Closed-Loop (Feedback):** Continuously re-measures output via sensors and adjusts until reaching the **Setpoint**. Example: a smart greenhouse checks soil moisture—if `< 35%`, open valve; once `>= 60%`, shut valve automatically (with **hysteresis** deadband so it doesn’t rapid-flicker right at 35.0%!).',
        keyIdea: 'Closed-loop feedback automatically self-corrects for disturbances like weather or load changes.',
      },
      {
        heading: '3. Analog-to-Digital Resolution & Sampling',
        explanation:
          'A $b$-bit ADC slices input voltage range $V_{\\text{ref}}$ into $2^b$ steps. Higher bit depth gives finer precision (8-bit = 256 levels; 12-bit = 4096 levels). By the **Nyquist Sampling Theorem**, sample at least **twice the highest signal frequency** ($f_s \\ge 2 f_{\\max}$) or fast changes alias falsely.',
        formula: '\\text{ADC Step Size} = \\frac{V_{\\text{ref}}}{2^b - 1}',
      },
      {
        heading: '4. PWM (Pulse-Width Modulation) for Smooth Actuators',
        explanation:
          'Microcontrollers output digital `0 V` or `5 V`, so how do they dim an LED to 40% brightness or run a motor at half speed? **PWM** toggles the pin ON/OFF thousands of times per second while varying the **Duty Cycle** (percentage of time spent HIGH). A `25%` duty cycle delivers `25%` average power cleanly with minimal heat waste!',
      },
      {
        heading: '5. Real-World Applications, Safety & Ethics',
        explanation:
          'Automated systems boost farming yield (precision drip irrigation), industrial robotics (welding precision, dangerous mine inspection), and healthcare monitors—requiring **fail-safe watchdogs**, manual emergency overrides, and cybersecurity so critical actuators cannot be spoofed.',
      },
    ],
    commonMistakes: [
      'Connecting high-power AC pumps or motors directly to delicate 5 V microcontroller GPIO pins—always drive them via a **relay, MOSFET, or motor driver** with flyback diodes.',
      'Skipping **hysteresis** (using one single cutoff `temp > 25`), causing fans/heaters to chatter ON/OFF ten times a second due to sensor noise.',
      'Sampling too slowly below Nyquist rate ($f_s < 2 f_{\\max}$), distorting rapid vibrations.',
    ],
    workedExamples: [
      {
        id: 'cs-auto-ex1',
        title: 'Calculating 10-bit ADC Voltage Resolution',
        problem: 'A 10-bit ADC operates on $V_{\\text{ref}} = 5.0\\text{ V}$. What voltage does reading `512` represent?',
        solution:
          '1. Levels $= 2^{10} - 1 = 1023$.\n2. $V = \\frac{512}{1023} \\times 5.0\\text{ V} \\approx \\mathbf{2.502\\text{ V}}$.',
      },
      {
        id: 'cs-auto-ex2',
        title: 'Adding Hysteresis to a Smart Greenhouse Heater',
        problem: 'Keep temperature around $22^\\circ\\text{C}$ without rapid relay clicking.',
        solution:
          'Turn heater **ON** when `temp < 21.0°C`, and turn heater **OFF** only when `temp >= 23.0°C`. Between `21°C` and `23°C`, hold current state cleanly.',
      },
      {
        id: 'cs-auto-ex3',
        title: 'PWM Average Voltage for Motor Speed',
        problem: 'A 12 V DC fan receives a 1 kHz PWM signal with 35% duty cycle. Find average voltage delivered.',
        solution:
          '$V_{\\text{avg}} = 0.35 \\times 12\\text{ V} = \\mathbf{4.2\\text{ V}}$ (roughly 35% drive power).',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-auto-q1',
        difficulty: 'Foundation',
        prompt: 'Name the three main physical stages of a closed-loop automated system and give one hardware example of each.',
        hint: 'Measure -> Decide -> Move.',
        answer: '1. **Sensor** (e.g., DHT22 temperature/soil-moisture sensor), 2. **Microprocessor / Controller** (e.g., ESP32 / Arduino), 3. **Actuator** (e.g., solenoid water valve, servo motor, relay).',
      },
      {
        id: 'cs-auto-q2',
        difficulty: 'Standard',
        prompt: 'Why is an **ADC** needed between an analog thermistor sensor and a microcontroller?',
        hint: 'Continuous voltage vs binary integer registers.',
        answer: 'Thermistors output continuous analog voltage levels, whereas a digital microprocessor can only store and compare binary integers produced by sampling/quantizing inside the ADC.',
      },
      {
        id: 'cs-auto-q3',
        difficulty: 'Standard',
        prompt: 'Explain the difference between **Open-Loop** and **Closed-Loop** control using an irrigation example.',
        hint: 'Fixed timer vs moisture feedback.',
        answer: 'An **open-loop** sprinkler runs purely on a schedule (e.g., 15 min daily regardless of rain). A **closed-loop** system checks live soil-moisture sensors and waters only while moisture stays below setpoint.',
      },
      {
        id: 'cs-auto-q4',
        difficulty: 'Exam',
        prompt: 'Explain why a safety-critical medical incubator uses BOTH hardware watchdog timers and hysteresis thresholds.',
        hint: 'Firmware hangs + sensor jitter.',
        answer: '**Hysteresis** prevents noisy temperature fluctuations near the setpoint from rapidly cycling heating elements and wearing out relays. A **watchdog timer** resets the microcontroller automatically into a safe state if software ever freezes in an infinite loop.',
      },
    ],
    quickRecap: [
      'Automated systems connect Sensors -> ADC -> Microprocessor -> Actuators.',
      'Closed-loop feedback self-corrects using live sensor error; hysteresis stops rapid chatter.',
      'PWM adjusts actuator power cleanly via duty cycle percentage.',
      'Safety-critical systems add relays/drivers, fail-safes, and watchdog timers.',
    ],
  },

  'cs-vi-emerging-ai': {
    topicId: 'cs-vi-emerging-ai',
    overview:
      'Artificial Intelligence and Machine Learning power language translators, medical X-ray screeners, crop-disease classifiers, and recommendation engines—yet underneath the hype, they run on clear math: state-space search, weighted sums, activation functions, loss minimization, and data-driven training alongside emerging VR, AR, and spatial computing.',
    sections: [
      {
        heading: '1. Symbolic AI & State-Space Search',
        explanation:
          'Before modern neural networks, **Classic AI** solved puzzles, route planning, and chess using **State-Space Search** and **Expert Rules** (`IF fever AND cough THEN ...`). Algorithms like **BFS**, **DFS**, and **A\\*** (which adds a smart distance heuristic $h(n)$ to cost $g(n)$) explore possible moves until reaching a goal state.',
        keyIdea: 'A* Search combines exact cost-so-far $g(n)$ plus estimated distance-to-goal $h(n)$ to find optimal routes fast.',
      },
      {
        heading: '2. Machine Learning Types: Supervised, Unsupervised & RL',
        explanation:
          'Instead of hand-coding 10,000 `if` rules, **Machine Learning** learns patterns straight from examples:\n- **Supervised Learning:** Learns from **labelled pairs** `(input X, answer y)` — e.g., **Regression** (predicting house price) and **Classification** (spam vs clean email, healthy leaf vs blighted leaf).\n- **Unsupervised Learning:** Finds hidden structure in **unlabelled** data — e.g., **Clustering** (grouping customer shopping habits via K-Means).\n- **Reinforcement Learning (RL):** An agent learns actions by trial-and-error to maximize long-term **rewards** (robotics, game playing).',
      },
      {
        heading: '3. The Artificial Neuron (Perceptron) & Neural Networks',
        explanation:
          'A single **Perceptron** takes inputs $x_i$, multiplies each by a learned importance **weight** $w_i$, adds a **bias** $b$, and passes the score $z = \\sum w_i x_i + b$ through a non-linear **Activation Function** (such as **ReLU** $\\max(0, z)$ or **Sigmoid** $\\sigma(z)$).\n\nStacking Input -> **Hidden Layers** -> Output creates a **Deep Neural Network**: early layers spot simple edges/words, deeper layers combine them into faces, meanings, or medical diagnoses!',
        formula: 'z = \\sum_{i=1}^{n} w_i x_i + b, \\qquad \\hat{y} = \\sigma(z) = \\frac{1}{1 + e^{-z}}',
        keyIdea: 'Without non-linear activation functions (ReLU/Sigmoid), stacking 100 linear layers collapses into just 1 linear equation!',
      },
      {
        heading: '4. Training, Loss, Gradient Descent & Overfitting',
        explanation:
          'How does a neural network learn? Four steps repeated over batches:\n1. **Forward Pass:** Compute prediction $\\hat{y}$.\n2. **Loss Function:** Measure error between prediction $\\hat{y}$ and true label $y$ (e.g., Mean Squared Error or Cross-Entropy).\n3. **Backpropagation + Gradient Descent:** Nudge weights slightly opposite the gradient slope ($w \\leftarrow w - \\eta \\frac{\\partial L}{\\partial w}$) to lower loss.\n\n### Watch Out for Overfitting!\nAlways split data into **Training**, **Validation**, and **Test** sets. If a model scores 99% on Training examples yet only 62% on unseen Test examples, it **memorized noise (Overfitting)** instead of generalizing!',
      },
      {
        heading: '5. Emerging Tech: VR, AR, Spatial & Ethical AI',
        explanation:
          '- **Virtual Reality (VR):** Replaces the physical world inside a headset for surgical/flight training.\n- **Augmented Reality (AR) & 3D Holography:** Overlays digital labels/models onto real camera views (engineering maintenance, education).\n- **AI Ethics:** Guard against **biased training datasets**, hallucinations, privacy leaks, and explainability gaps in medical or loan decisions.',
      },
    ],
    commonMistakes: [
      'Evaluating accuracy on the *training* data itself instead of a held-out **Test set**—hiding severe overfitting.',
      'Using a **Learning Rate $\\eta$** that is far too large, making Gradient Descent bounce wildly and diverge instead of converging.',
      'Thinking AI models "understand" truth inherently—models learn statistical correlations from their training data (garbage/bias in = garbage/bias out).',
    ],
    workedExamples: [
      {
        id: 'cs-ai-ex1',
        title: 'Computing a Perceptron Output Step-by-Step',
        problem: 'Inputs $x = [2.0, 1.0]$, weights $w = [0.6, -1.5]$, bias $b = 0.5$. Compute $z$ and step prediction ($1$ if $z \\ge 0$, else $0$).',
        solution:
          '1. $z = (2.0)(0.6) + (1.0)(-1.5) + 0.5 = 1.2 - 1.5 + 0.5 = \\mathbf{0.2}$.\n2. Since $0.2 \\ge 0$, prediction $= \\mathbf{1}$.',
      },
      {
        id: 'cs-ai-ex2',
        title: 'Spotting Overfitting vs. Underfitting',
        problem: 'Model A scores `58%` train / `56%` test. Model B scores `99%` train / `64%` test. Model C scores `93%` train / `91%` test. Diagnose all three.',
        solution:
          '- **Model A:** **Underfitting** (too simple to capture patterns even on training data).\n- **Model B:** **Overfitting** (memorized training quirks, fails to generalize).\n- **Model C:** **Well-generalized**!',
      },
      {
        id: 'cs-ai-ex3',
        title: 'Choosing Supervised vs. Unsupervised Learning',
        problem: 'Pick the ML paradigm for (a) classifying cassava leaves as healthy vs mosaic-diseased from labeled photos, and (b) grouping unlabelled shoppers into 4 spending personas.',
        solution:
          '(a) **Supervised Classification** (labeled images). (b) **Unsupervised Clustering** (no labels provided).',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-ai-q1',
        difficulty: 'Foundation',
        prompt: 'What is the main difference between **Supervised Learning** and **Unsupervised Learning**?',
        hint: 'Look at whether training examples include target answers/labels.',
        answer: '**Supervised learning** trains on labeled input–output pairs `(X, y)` to predict known targets; **Unsupervised learning** finds clusters or hidden patterns in unlabeled data.',
      },
      {
        id: 'cs-ai-q2',
        difficulty: 'Standard',
        prompt: 'Why must a neural network include a non-linear **Activation Function** like ReLU or Sigmoid between hidden layers?',
        hint: 'What happens when you multiply two linear functions together?',
        answer: 'Without non-linear activation functions, any stack of linear matrix layers simplifies mathematically into a single linear function—unable to learn curved boundaries or XOR.',
      },
      {
        id: 'cs-ai-q3',
        difficulty: 'Standard',
        prompt: 'Distinguish cleanly between **Virtual Reality (VR)** and **Augmented Reality (AR)**.',
        hint: 'Full immersion vs digital overlay on the real world.',
        answer: '**VR** immerses the user inside a completely simulated 3D environment blocking out the room; **AR** overlays digital graphics or information onto the live real-world view.',
      },
      {
        id: 'cs-ai-q4',
        difficulty: 'Exam',
        prompt: 'A clinic builds an AI classifier for X-rays using data 95% from adults and achieves 96% overall accuracy, yet misdiagnoses children 40% of the time. Explain why and how to fix it.',
        hint: 'Think **dataset bias** and **class-imbalanced evaluation**.',
        answer: 'Overall accuracy hides **representation bias**: the training set lacked pediatric examples. Fix by collecting balanced pediatric + adult training data, reporting per-group accuracy/recall separately (not just overall accuracy), and adding human clinician oversight.',
      },
    ],
    quickRecap: [
      'Supervised learning uses labeled targets; Unsupervised finds unlabeled clusters; RL maximizes rewards.',
      'Perceptrons compute $\\sigma(\\sum w_i x_i + b)$ and stack into deep neural networks.',
      'Gradient Descent + Backpropagation adjust weights to minimize loss.',
      'Always evaluate on an unseen Test split to catch overfitting and dataset bias.',
    ],
  },

  'cs-vi-data-analysis': {
    topicId: 'cs-vi-data-analysis',
    overview:
      'Raw tables of thousands of exam scores, hospital visits, or rainfall measurements tell nothing until you clean errors, compute accurate summaries, pick honest visualisations, and guard against correlation traps. Computational data analysis links Mathematics statistics directly to Python, spreadsheets, and SPSS.',
    sections: [
      {
        heading: '1. The Data Pipeline: Collect -> Clean -> Explore -> Communicate',
        explanation:
          'Roughly 70% of real data work happens *before* charts! Common raw data flaws:\n- **Missing values (`NaN` / blanks):** Decide honestly whether to drop incomplete rows or impute with median/mean (and document it!).\n- **Duplicate rows & typos:** `"Mwanza"`, `"mwanza "`, `"MWANZA"` must be normalized.\n- **Outliers:** Check whether `age = 240` is a typo (`24`) before blindly deleting real extreme events.',
        keyIdea: 'Clean, consistent types and deduplication must happen before calculating a single average.',
      },
      {
        heading: '2. Choosing the Right Summary Statistic (Mean vs. Median)',
        explanation:
          '- **Mean ($\\bar{x}$):** Sensitive to extreme outliers (one billionaire skews neighborhood mean income wildly!).\n- **Median ($Q_2$) & IQR ($Q_3 - Q_1$):** Resistant to extreme outliers—ideal for salaries, house prices, and skewed exam marks.\n- **Standard Deviation ($s$) & Variance ($s^2$):** Measure average spread around the mean.',
        formula: '\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i, \\qquad s = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{n - 1}}',
      },
      {
        heading: '3. Picking the Right Chart for the Question',
        explanation:
          '- **Bar Chart:** Comparing discrete categories (passes by region) — always start the Y-axis at `0`!\n- **Histogram:** Distribution shape and skew of continuous numbers grouped in bins.\n- **Line Chart:** Continuous trends over time (monthly rainfall 2015–2025).\n- **Scatter Plot:** Relationship/correlation between two numeric variables (study hours vs exam score).\n- **Box Plot:** Visually comparing median, IQR spread, and outliers across multiple groups at once.',
        keyIdea: 'Never use a pie chart for 12 categories or truncate a bar chart Y-axis to exaggerate tiny differences.',
      },
      {
        heading: '4. Python / Spreadsheet / SPSS Workflows',
        explanation:
          'In **Excel**, pivot tables and `AVERAGEIFS`, `MEDIAN`, `STDEV.S`, `COUNTIFS` summarise thousands of rows fast. In **Python**, loops, `pandas` DataFrames (`df.groupby("region")["score"].mean()`), and `matplotlib` handle millions of records cleanly and reproducibly with scripts.',
      },
      {
        heading: '5. Correlation vs. Causation & Honest Reporting',
        explanation:
          'Ice cream sales and drowning accidents rise together every summer ($r > 0.85$)—does ice cream cause drowning? No! **Hot weather** is a **confounding variable** driving both! Always verify whether a relationship is correlation ($r \\in [-1, 1]$) or backed by a controlled experiment.',
      },
    ],
    commonMistakes: [
      'Truncating a Bar Chart’s Y-axis at `90` instead of `0`, making a 2% difference look like a 5x jump.',
      'Reporting only the Mean on heavily skewed salary/price datasets where Median tells the real story.',
      'Claiming "X causes Y" solely from a high scatter-plot correlation $r$ without ruling out confounding factors.',
    ],
    workedExamples: [
      {
        id: 'cs-da-ex1',
        title: 'Mean vs. Median on Skewed Salaries',
        problem: 'Five workers earn `[400k, 420k, 450k, 480k, 4,500k]` TZS. Compute mean vs median and choose the fairer typical wage.',
        solution:
          '- **Mean:** $(400+420+450+480+4500)/5 = \\mathbf{1,250\\text{k}}$ (higher than 4 out of 5 workers!).\n- **Median:** Middle sorted value = **`450k`**.\n**Median** reflects the typical worker honestly.',
      },
      {
        id: 'cs-da-ex2',
        title: 'Selecting Charts for Three Questions',
        problem: 'Pick the best chart for: (a) daily lake level from Jan–Dec, (b) relationship between weight and fuel consumption, (c) distribution of 500 heights.',
        solution:
          '(a) **Line chart** (time series), (b) **Scatter plot** (two continuous variables), (c) **Histogram** (continuous distribution bins).',
      },
      {
        id: 'cs-da-ex3',
        title: 'Cleaning Dirty CSV Entries Before Grouping',
        problem: 'A CSV lists regions `"Arusha"`, `"arusha "`, `"ARUSHA"`. What happens in `GROUP BY` without cleaning, and how do you fix it?',
        solution:
          'Without cleaning, SQL/Python splits one city into 3 separate bars! Fix by applying `.strip().title()` (trimmed whitespace + consistent title casing) during data cleaning.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-da-q1',
        difficulty: 'Foundation',
        prompt: 'Why should bar charts almost always start their value axis at zero?',
        hint: 'Humans judge bar values visually by bar height/area ratios.',
        answer: 'Starting a bar chart at 80 instead of 0 visually distorts small differences (e.g., 82 vs 86 looks 3x taller instead of ~5% higher), misleading readers.',
      },
      {
        id: 'cs-da-q2',
        difficulty: 'Standard',
        prompt: 'Give an example of two variables that correlate strongly without one causing the other.',
        hint: 'Think of a shared hidden third factor (confounder).',
        answer: 'Number of umbrellas sold and traffic accidents correlate positively because **rainy weather** (the confounding variable) independently increases both.',
      },
      {
        id: 'cs-da-q3',
        difficulty: 'Standard',
        prompt: 'When is a **Box Plot** more informative than printing just a table of averages?',
        hint: 'What 5 numbers plus outliers does a box plot display?',
        answer: 'A Box Plot shows median, spread (IQR between $Q_1$ and $Q_3$), whiskers, skew, and individual outliers side-by-side across groups—revealing consistency differences that identical averages hide.',
      },
      {
        id: 'cs-da-q4',
        difficulty: 'Exam',
        prompt: 'In Python or Excel, explain why automating cleaning + summary steps in a script beats manual cell editing on a 50,000-row dataset.',
        hint: 'Think reproducibility, auditability, and re-running next month.',
        answer: 'Manual edits leave no audit trail, silently introduce human typos, and must be redone from scratch when fresh data arrives. A scripted pipeline documents every filter/imputation rule, produces identical results on re-runs, and scales seamlessly.',
      },
    ],
    quickRecap: [
      'Clean missing values, inconsistent text casing, and typos before analyzing.',
      'Use Median & IQR for skewed/outlier data; Mean & SD for symmetric data.',
      'Match charts to questions: Line (time), Scatter (2 numeric vars), Histogram (distribution), Bar (categories from 0).',
      'Strong correlation never proves causation without ruling out confounders.',
    ],
  },
};
