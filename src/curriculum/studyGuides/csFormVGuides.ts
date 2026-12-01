import type { TopicStudyGuide } from './types';

export const CS_FORM_V_GUIDES: Record<string, TopicStudyGuide> = {
  'cs-v-arch-classification': {
    topicId: 'cs-v-arch-classification',
    overview:
      'Computer architecture is the blueprint of how a processor thinks, fetches commands, and moves data between memory and circuits. Whether you look at a smartwatch heart-rate chip, a smartphone ARM processor, or a 10,000-GPU AI cluster, every machine makes trade-offs between speed, cost, parallelism, and battery power.\n\nIn this guide you will master Von Neumann vs. Harvard designs, Modified Harvard split caches, Flynn’s parallel taxonomy, CISC vs. RISC philosophies, and modern non-Von Neumann accelerators.',
    sections: [
      {
        heading: '1. Von Neumann Architecture & Its Bottleneck',
        explanation:
          'Proposed by John von Neumann in 1945, the **Stored-Program Concept** means both program instructions and program data live inside **one shared memory** and travel along **one shared system bus**.\n\n### Core Components\n- **Control Unit (CU):** Fetches instructions and coordinates timing signals.\n- **Arithmetic Logic Unit (ALU):** Performs integer/logic operations (`+`, `-`, `AND`, `SHIFT`).\n- **Registers:** Tiny ultra-fast slots inside the CPU (`PC`, `IR`, `MAR`, `MDR`, `ACC`).\n- **Shared Memory & Bus:** One address/data highway serving both code and data.\n\nBecause the CPU cannot read an instruction and fetch data at the exact same instant across one highway, performance stalls—known as the **Von Neumann bottleneck**.',
        keyIdea: 'One shared memory + one shared bus = simple and flexible, but creates the Von Neumann bottleneck.',
      },
      {
        heading: '2. Harvard & Modified Harvard Architectures',
        explanation:
          'In a **Harvard architecture**, program instructions sit in one physical memory with its own bus, and data sits in a completely separate memory with its own bus. The CPU can fetch the next instruction *at the exact same clock tick* it reads or writes data—ideal for real-time microcontrollers, car ABS braking, and Digital Signal Processors (DSPs).\n\n**Modified Harvard** gives laptops and phones the best of both: main RAM stays unified (easy to load programs from disk), while inside the processor chip the **L1 cache** is physically split into **L1i (Instruction Cache)** and **L1d (Data Cache)**.',
        keyIdea: 'Laptops act Harvard inside the L1 cache for speed, and Von Neumann out in main RAM for flexibility.',
      },
      {
        heading: '3. Flynn’s Taxonomy (Parallel Execution Streams)',
        explanation:
          'Michael Flynn classified computers by counting **Instruction Streams** vs. **Data Streams** running simultaneously:\n- **SISD (Single Instruction, Single Data):** Classic sequential single-core processor.\n- **SIMD (Single Instruction, Multiple Data):** One command operates on a whole vector/array of numbers at once—used inside GPU shaders, audio mixing, and Intel AVX / ARM NEON vector instructions.\n- **MISD (Multiple Instruction, Single Data):** Rare; several independent units inspect one shared stream for fault tolerance (spacecraft flight computers voting on sensor safety).\n- **MIMD (Multiple Instruction, Multiple Data):** Multi-core CPUs, cloud servers, and supercomputers where independent cores run different threads on different data.',
        keyIdea: 'Remember Flynn with two axes: 1 vs Many instructions, and 1 vs Many data streams.',
      },
      {
        heading: '4. Instruction Set Architecture (ISA): CISC vs. RISC',
        explanation:
          'An **ISA** is the hardware-software contract defining valid instructions, registers, data types, and addressing modes.\n- **CISC (Complex Instruction Set Computer — e.g., x86-64):** Hundreds of rich, variable-length instructions (`MOV`, `MUL` straight from memory). Programs take fewer lines, but complex hardware decoders consume more transistors and power.\n- **RISC (Reduced Instruction Set Computer — e.g., ARM, RISC-V):** Small, uniform 32-bit instructions using a **Load/Store** rule (only `LOAD`/`STORE` touch memory; math happens purely in registers). Enables single-cycle pipelining and high battery efficiency on phones and laptops.',
      },
      {
        heading: '5. Non-Von Neumann & Domain-Specific Accelerators',
        explanation:
          'Modern workloads like neural networks and real-time graphics outgrow sequential CPUs, driving **Non-Von Neumann** hardware:\n- **GPUs & TPUs:** Systolic arrays and thousands of lightweight ALU cores performing massive matrix multiplications in parallel.\n- **Dataflow / FPGAs:** Hardware rewires logic pathways so data flows straight through arithmetic pipelines without a central instruction counter.\n- **Quantum & Neuromorphic Chips:** Exploit qubits or spiking artificial synapses for specialized optimization and ultra-low-power sensing.',
      },
    ],
    commonMistakes: [
      'Confusing the Von Neumann bottleneck with small RAM capacity—the bottleneck comes specifically from sharing a single bus between instructions and data.',
      'Thinking SIMD means multi-core independent programs; SIMD executes ONE identical instruction across many data lanes in lockstep (MIMD runs independent programs).',
      'Assuming RISC CPUs are always slower than CISC CPUs—modern ARM/Apple Silicon RISC designs match or beat x86 desktop speed at far lower wattage.',
    ],
    workedExamples: [
      {
        id: 'cs-arch-ex1',
        title: 'Classifying Real-World Devices by Architecture & Flynn Class',
        problem:
          'Classify (a) an Arduino Uno AVR microcontroller running engine ignition timing, (b) an 8-core smartphone SoC, and (c) a GPU applying a brightness filter to a 4K photo.',
        solution:
          '1. **Arduino AVR:** Separate flash instruction memory and SRAM data memory -> **Harvard** RISC, **SISD**.\n2. **Smartphone SoC:** Split L1i/L1d caches backed by unified LPDDR RAM -> **Modified Harvard** RISC (ARM), **MIMD** across 8 cores.\n3. **GPU filter:** Broadcasts one multiply-add brightness instruction across millions of pixels simultaneously -> **SIMD**.',
      },
      {
        id: 'cs-arch-ex2',
        title: 'Load/Store Style (RISC) vs. Memory-to-Memory (CISC)',
        problem: 'Compare how RISC and CISC compute `C = A + B` where `A, B, C` sit in main memory.',
        solution:
          '- **CISC:** Can perform `ADD C, A, B` in one complex variable-length instruction (decoder breaks it into micro-ops).\n- **RISC (Load/Store):** Explicitly uses 4 uniform instructions: `LOAD R1, A`, `LOAD R2, B`, `ADD R3, R1, R2`, `STORE R3, C`—making every pipeline stage clean and predictable.',
      },
      {
        id: 'cs-arch-ex3',
        title: 'Why L1 Cache Splitting Fixes Instruction/Data Collisions',
        problem: 'How many memory accesses per clock cycle can a pipelined CPU achieve with unified L1 vs. split L1i + L1d?',
        solution:
          'With a unified L1 cache, Stage 1 (Fetch instruction) and Stage 4 (Memory read/write) collide whenever both need cache in the same cycle, stalling 1 cycle. Splitting into **L1i** and **L1d** allows **2 simultaneous accesses every clock cycle** with zero structural hazard.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-arch-q1',
        difficulty: 'Foundation',
        prompt: 'State clearly what causes the Von Neumann bottleneck.',
        hint: 'Think about how instructions and data travel between memory and the CPU.',
        answer: 'Both instructions and data share the same memory and single system bus, preventing the CPU from fetching an instruction and reading/writing data at the exact same moment.',
      },
      {
        id: 'cs-arch-q2',
        difficulty: 'Foundation',
        prompt: 'What does **Load/Store architecture** mean in RISC processors?',
        hint: 'Which instructions are allowed to access RAM?',
        answer: 'Only dedicated `LOAD` and `STORE` instructions access main memory; all arithmetic and logic operations work strictly between fast CPU registers.',
      },
      {
        id: 'cs-arch-q3',
        difficulty: 'Standard',
        prompt: 'Classify an aircraft triple-redundant flight computer where three different algorithms verify one altimeter stream according to Flynn’s Taxonomy.',
        hint: 'Count instruction streams vs data streams.',
        answer: '**MISD (Multiple Instruction, Single Data)**, because multiple distinct instruction checks process the exact same single sensor data stream for fault tolerance.',
      },
      {
        id: 'cs-arch-q4',
        difficulty: 'Exam',
        prompt: 'Compare Harvard and Modified Harvard architectures and explain why desktop CPUs choose Modified Harvard instead of pure Harvard.',
        hint: 'Consider loading arbitrary new apps from SSD into RAM vs inside-chip cache speed.',
        answer: 'Pure Harvard uses permanently separate memories and buses for code vs data, which stops a general-purpose OS from treating compiled program binaries as normal data files loaded into RAM. **Modified Harvard** keeps unified main RAM for flexible OS loading while splitting L1 into L1i/L1d caches inside the CPU for simultaneous fetch and data access.',
      },
    ],
    quickRecap: [
      'Von Neumann shares one memory & bus; Harvard separates instruction and data paths.',
      'Modified Harvard uses split L1i/L1d caches on-chip with unified main RAM.',
      'Flynn’s Taxonomy: SISD, SIMD (GPUs/vectors), MISD (fault-tolerant), MIMD (multi-core).',
      'RISC favors uniform Load/Store instructions and low power; CISC packs complex memory ops into fewer lines.',
      'Non-Von Neumann GPUs/TPUs/FPGAs bypass sequential bottlenecks via massive parallelism.',
    ],
  },

  'cs-v-boolean-gates': {
    topicId: 'cs-v-boolean-gates',
    overview:
      'Inside every microchip sit billions of microscopic transistor switches representing `1` (high voltage) and `0` (low voltage). Boolean algebra gives engineers a clean mathematical toolkit to design digital circuits, delete redundant gates to cut chip heat and cost, and build binary adders that power arithmetic inside the ALU.',
    sections: [
      {
        heading: '1. Core & Universal Logic Gates',
        explanation:
          'Every combinational circuit combines six fundamental gates taking binary inputs $A, B \\in \\{0, 1\\}$:\n- **NOT ($\\overline{A}$):** Inverts the bit (`0 -> 1`, `1 -> 0`).\n- **AND ($A \\cdot B$):** Outputs `1` only when **both** $A=1$ and $B=1$.\n- **OR ($A + B$):** Outputs `1` when **at least one** input is `1`.\n- **XOR ($A \\oplus B$):** Outputs `1` when inputs **differ** (`0,1` or `1,0`)—mathematically $A\\overline{B} + \\overline{A}B$.\n- **NAND ($\\overline{A \\cdot B}$) & NOR ($\\overline{A + B}$):** Called **Universal Gates** because any Boolean function (NOT, AND, OR, XOR, full CPUs) can be built purely from NANDs alone (or purely from NORs alone), simplifying silicon manufacturing!',
        keyIdea: 'AND = all 1s, OR = any 1, XOR = odd number of 1s. NAND and NOR can build every other gate.',
      },
      {
        heading: '2. Complete Boolean Algebra Laws',
        explanation:
          'Simplify expressions before wiring gates using these exact algebraic identities:\n- **Identity:** $A + 0 = A$, $\\;A \\cdot 1 = A$\n- **Null (Domination):** $A + 1 = 1$, $\\;A \\cdot 0 = 0$\n- **Idempotent:** $A + A = A$, $\\;A \\cdot A = A$\n- **Inverse (Complement):** $A + \\overline{A} = 1$, $\\;A \\cdot \\overline{A} = 0$\n- **Double Negation:** $\\overline{\\overline{A}} = A$\n- **Absorption:** $A + A\\cdot B = A$ and $A \\cdot (A + B) = A$\n- **Consensus / Redundancy:** $A + \\overline{A}B = A + B$\n- **Distributive (Note both forms!):** $A(B + C) = AB + AC$ AND $A + BC = (A + B)(A + C)$',
        formula: 'A + \\overline{A}B = A + B, \\qquad A + (A \\cdot B) = A',
      },
      {
        heading: '3. De Morgan’s Theorems',
        explanation:
          'De Morgan’s laws push a negation bar down across AND/OR operations:\n\n$$\\overline{A \\cdot B} = \\overline{A} + \\overline{B} \\qquad \\text{and} \\qquad \\overline{A + B} = \\overline{A} \\cdot \\overline{B}$$\n\nWhenever you split a bar across a sub-expression, wrap any resulting OR groups inside parentheses so order of operations stays intact.',
        keyIdea: 'Six-word rule: "Break the bar, flip the sign" (AND <-> OR).',
      },
      {
        heading: '4. Sum-of-Products (SOP) & Karnaugh Maps (K-Maps)',
        explanation:
          'To build any truth table into hardware, write a **minterm** (AND product) for every row whose output is `1`, then OR them together (**Sum of Products, SOP**). For 2–4 variables, a **Karnaugh Map (K-Map)** arranges truth table cells in **Gray Code** (`00, 01, 11, 10` — only one bit changes per step!). Grouping adjacent `1`s in power-of-2 rectangles ($1, 2, 4, 8$) visually cancels changing variables in seconds.',
        keyIdea: 'In a K-Map, wrap around edges too and always draw the largest power-of-2 groups (8, then 4, then 2).',
      },
      {
        heading: '5. Combinational Circuits: Half-Adder, Full-Adder & Multiplexer',
        explanation:
          '- **Half-Adder:** Adds 2 bits ($A, B$) producing $\\text{Sum} = A \\oplus B$ and $\\text{Carry} = A \\cdot B$.\n- **Full-Adder:** Adds 3 bits ($A, B, C_{\\text{in}}$) using two Half-Adders + an OR gate: $\\text{Sum} = A \\oplus B \\oplus C_{\\text{in}}$, $\\;C_{\\text{out}} = AB + C_{\\text{in}}(A \\oplus B)$. Chaining 64 Full-Adders forms a 64-bit Ripple-Carry Adder inside a CPU!\n- **Multiplexer (MUX):** Hardware selector switch choosing one of many data inputs via select control lines.',
      },
    ],
    commonMistakes: [
      'Forgetting to flip `+` to `·` (or `·` to `+`) when breaking a bar with De Morgan’s theorem.',
      'Ordering K-Map headers as `00, 01, 10, 11` instead of Gray Code `00, 01, 11, 10`—adjacent columns MUST differ by only 1 bit.',
      'Confusing ordinary arithmetic $1 + 1 = 2$ with Boolean OR where $1 + 1 = 1$.',
    ],
    workedExamples: [
      {
        id: 'cs-bool-ex1',
        title: 'Simplifying Using De Morgan & Absorption',
        problem: 'Simplify $Y = \\overline{\\overline{A} \\cdot B} + A \\cdot B$ to minimum gates.',
        solution:
          '1. Apply De Morgan to the first term: $\\overline{\\overline{A} \\cdot B} = \\overline{\\overline{A}} + \\overline{B} = A + \\overline{B}$.\n2. Substitute back: $Y = A + \\overline{B} + AB$.\n3. By Absorption, $A + AB = A$, leaving $Y = \\mathbf{A + \\overline{B}}$.',
      },
      {
        id: 'cs-bool-ex2',
        title: 'Building a NOT Gate Using Only a 2-Input NAND Gate',
        problem: 'Show how to turn a 2-input NAND gate into a NOT gate.',
        solution:
          'Tie both inputs together to signal $A$: $Y = \\overline{A \\cdot A}$. By the Idempotent law ($A \\cdot A = A$), $Y = \\mathbf{\\overline{A}}$.',
      },
      {
        id: 'cs-bool-ex3',
        title: 'Tracing a Full-Adder with $A=1, B=1, C_{\\text{in}}=1$',
        problem: 'Find `Sum` and `Cout` of a Full-Adder when all three inputs equal `1`.',
        solution:
          '1. $\\text{Sum} = 1 \\oplus 1 \\oplus 1 = 0 \\oplus 1 = \\mathbf{1}$.\n2. $C_{\\text{out}} = (1\\cdot 1) + 1\\cdot(1 \\oplus 1) = 1 + 0 = \\mathbf{1}$.\nCheck: $1 + 1 + 1 = 3_{10} = 11_2$ (`Cout=1, Sum=1`). Exact match!',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-bool-q1',
        difficulty: 'Foundation',
        prompt: 'Simplify $F = A \\cdot B + A \\cdot \\overline{B}$.',
        hint: 'Factor out $A$ first, then evaluate $B + \\overline{B}$.',
        answer: '$F = A(B + \\overline{B}) = A \\cdot 1 = \\mathbf{A}$.',
      },
      {
        id: 'cs-bool-q2',
        difficulty: 'Standard',
        prompt: 'Use De Morgan’s Theorem to remove outer bars from $\\overline{(P + \\overline{Q}) \\cdot R}$.',
        hint: 'Break the top bar across the `·` first, then apply De Morgan again to $\\overline{P + \\overline{Q}}$.',
        answer: '$\\overline{P + \\overline{Q}} + \\overline{R} = (\\overline{P} \\cdot \\overline{\\overline{Q}}) + \\overline{R} = \\mathbf{\\overline{P}Q + \\overline{R}}$.',
      },
      {
        id: 'cs-bool-q3',
        difficulty: 'Standard',
        prompt: 'Simplify $Z = (A + B)(A + \\overline{B})$ algebraically.',
        hint: 'Expand using FOIL, use $A\\cdot A = A$ and $B\\cdot\\overline{B} = 0$, or apply the second Distributive Law.',
        answer: '$Z = AA + A\\overline{B} + AB + B\\overline{B} = A + A(\\overline{B} + B) + 0 = A + A = \\mathbf{A}$.',
      },
      {
        id: 'cs-bool-q4',
        difficulty: 'Exam',
        prompt: 'Explain how a Half-Adder differs from a Full-Adder, and why multi-bit CPU addition needs Full-Adders.',
        hint: 'Consider bit position 0 vs bit positions 1, 2, ..., 63.',
        answer: 'A Half-Adder takes only 2 inputs ($A, B$) and cannot accept a carry-in from a lower column. Multi-bit addition (like 8-bit or 64-bit) passes $C_{\\text{out}}$ from column $k-1$ into $C_{\\text{in}}$ of column $k$, requiring Full-Adders for every column after bit 0.',
      },
    ],
    quickRecap: [
      'NAND and NOR are universal gates able to synthesize every digital circuit.',
      'De Morgan: $\\overline{AB} = \\overline{A}+\\overline{B}$ and $\\overline{A+B} = \\overline{A}\\cdot\\overline{B}$.',
      'K-Maps use Gray Code (`00, 01, 11, 10`) to minimize Sum-of-Products visually.',
      'Chained Full-Adders build multi-bit binary adders inside the ALU.',
    ],
  },

  'cs-v-memory-isa-io-pipelining': {
    topicId: 'cs-v-memory-isa-io-pipelining',
    overview:
      'A 4 GHz processor core executes a math operation in a quarter of a nanosecond, while fetching a single word from main RAM takes ~60 nanoseconds—an eternity of 240 wasted clock ticks! To avoid starving the CPU, computer systems combine multi-level cache memory, smart I/O mechanisms (interrupts and DMA), clean Register Transfer Language (RTL) cycles, and assembly-line instruction pipelining.',
    sections: [
      {
        heading: '1. Memory Hierarchy & Locality of Reference',
        explanation:
          'Fast memory costs far more per byte than large memory, so hardware organizes storage in a speed pyramid:\n1. **CPU Registers:** Tens of bytes right inside ALU (`< 0.5 ns`).\n2. **L1 / L2 / L3 Cache (SRAM):** Kilobytes to megabytes of static flip-flop RAM (`1–15 ns`, volatile).\n3. **Main Memory (DRAM):** Gigabytes storing active programs (`50–80 ns`, capacitors need periodic refresh, volatile).\n4. **Secondary Storage (NVMe SSD / HDD):** Terabytes (`20 µs – 10 ms`, non-volatile).\n\nCaches achieve >95% hit rates thanks to **Locality of Reference**:\n- **Temporal Locality:** Recently used variables/loops are likely needed again soon.\n- **Spatial Locality:** Accessing `arr[i]` usually means `arr[i+1]` nearby will be read next—so caches load entire **cache lines** (64 bytes) at once!',
        formula: 'T_{\\text{avg}} = h \\cdot T_{\\text{cache}} + (1 - h) \\cdot (T_{\\text{cache}} + T_{\\text{RAM}})',
      },
      {
        heading: '2. Cache Mapping Strategies',
        explanation:
          'When a 64-byte block arrives from giant RAM into tiny cache, where does it go?\n- **Direct-Mapped:** Each RAM block maps to **exactly 1** cache slot (`index = block % num_lines`). Very fast lookup, but suffers **conflict misses** if two hot arrays share the same slot.\n- **Fully Associative:** Any block fits in **any** slot. Zero conflict misses, but searching all tags in parallel is costly/hot.\n- **Set-Associative (e.g., 4-Way):** Practical sweet spot—each address maps to a small set of 4 slots, cutting conflict misses dramatically while keeping hardware fast.',
        keyIdea: 'Most modern L1/L2 CPU caches are 4-way or 8-way set-associative.',
      },
      {
        heading: '3. Fetch–Decode–Execute & Register Transfer Language (RTL)',
        explanation:
          'Every instruction steps through internal CPU registers expressed formally using **RTL** arrows (`<-`):\n1. **Fetch:** Put next instruction address in MAR, read instruction into MDR, advance `PC`, load `IR`.\n2. **Decode:** Control Unit splits `IR` into opcode + operand addresses.\n3. **Execute:** ALU/Memory performs the operation and updates registers or status flags (`Zero`, `Carry`, `Negative`).',
        codeSnippet: 'MAR <- PC\nMDR <- M[MAR]; PC <- PC + 1\nIR  <- MDR\nDecode(IR) -> Execute(ALU / Mem)',
      },
      {
        heading: '4. I/O Control: Polling, Interrupts & DMA',
        explanation:
          '- **Programmed I/O (Polling):** CPU repeatedly asks `"Ready?"` in a loop—simple for tiny sensors, terrible waste on desktop CPUs.\n- **Interrupt-Driven I/O:** Keyboard, mouse, or network card raises an electrical **IRQ** line when ready; CPU saves current registers onto the stack, runs the **Interrupt Service Routine (ISR)**, then resumes seamlessly.\n- **DMA (Direct Memory Access):** For multi-megabyte disk/GPU transfers, the CPU gives a **DMA Controller** a start address and byte count; DMA moves blocks straight between device and RAM while the CPU keeps running user code, firing just ONE interrupt when done!',
        keyIdea: 'Polling wastes CPU loops; Interrupts notify on events; DMA transfers huge blocks without CPU babysitting.',
      },
      {
        heading: '5. Instruction Pipelining & Hazards',
        explanation:
          'Instead of finishing Instruction 1 completely before starting Instruction 2, **5-stage pipelining** overlaps **IF (Fetch) -> ID (Decode) -> EX (Execute) -> MEM (Memory) -> WB (Write-back)**—completing up to **1 instruction per clock cycle** (near 5x throughput speedup!).\n\nThree hazards can stall a pipeline:\n- **Structural Hazard:** Two stages fight over one resource (solved by split L1i/L1d caches).\n- **Data Hazard:** Instruction 2 needs a register Instruction 1 hasn’t written yet (solved by **forwarding/bypassing**).\n- **Control (Branch) Hazard:** `if/jump` changes `PC` (solved by **branch prediction**).',
      },
    ],
    commonMistakes: [
      'Believing pipelining makes an individual instruction finish in fewer nanoseconds—latency of 1 instruction stays ~5 stages, while *throughput* rises nearly 5x.',
      'Forgetting to add cache lookup time when calculating miss penalty if cache and RAM are checked sequentially.',
      'Confusing SRAM (fast cache, 6 transistors/bit, no refresh) with DRAM (main RAM, 1 transistor + capacitor, needs constant refresh).',
    ],
    workedExamples: [
      {
        id: 'cs-mem-ex1',
        title: 'Effective Memory Access Time (EMAT)',
        problem: 'L1 cache takes `2 ns` with a `92%` hit rate. Main DRAM takes `60 ns` on a miss. Find average access time.',
        solution:
          '- Hit ($0.92$): $2\\text{ ns}$.\n- Miss ($0.08$): $2 + 60 = 62\\text{ ns}$.\n- $T_{\\text{avg}} = 0.92(2) + 0.08(62) = 1.84 + 4.96 = \\mathbf{6.8\\text{ ns}}$.',
      },
      {
        id: 'cs-mem-ex2',
        title: 'Ideal 5-Stage Pipeline Speedup',
        problem: 'How many clock cycles do 100 independent instructions take (a) unpipelined (5 cycles each) vs (b) 5-stage pipelined?',
        solution:
          '(a) Unpipelined: $100 \\times 5 = \\mathbf{500\\text{ cycles}}$.\n(b) Pipelined: $5 + (100 - 1) = \\mathbf{104\\text{ cycles}}$ — speedup $\\approx \\mathbf{4.81\\times}$.',
      },
      {
        id: 'cs-mem-ex3',
        title: 'Spotting a RAW (Read-After-Write) Data Hazard',
        problem: 'Identify the hazard between `ADD R1, R2, R3` and `SUB R4, R1, R5`.',
        solution:
          '`SUB` tries to read `R1` during Decode while `ADD` hasn’t written the new `R1` back yet (**Read-After-Write data hazard**). Hardware **forwarding** routes `ADD`’s ALU output directly to `SUB`’s ALU input without waiting for WB.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-mem-q1',
        difficulty: 'Foundation',
        prompt: 'Explain the difference between Temporal Locality and Spatial Locality with one code example.',
        hint: 'Think of a `for` loop summing elements of an array `arr[i]`.',
        answer: '**Temporal locality** means the same variable/instruction is reused soon (like `total` and loop code running every iteration). **Spatial locality** means nearby memory addresses are accessed together (like `arr[0], arr[1], arr[2]` sitting side-by-side).',
      },
      {
        id: 'cs-mem-q2',
        difficulty: 'Standard',
        prompt: 'Why is DMA vastly superior to interrupt-per-byte when reading a 4 GB file from an NVMe SSD?',
        hint: 'Calculate how many context-switch interrupts 4 billion bytes would trigger.',
        answer: 'Triggering an interrupt for every byte or small word would stall the CPU billions of times saving/restoring registers. DMA moves whole kilobyte/megabyte blocks directly to RAM and interrupts the CPU only once per block/transfer.',
      },
      {
        id: 'cs-mem-q3',
        difficulty: 'Standard',
        prompt: 'Write the 3 RTL steps of the Instruction Fetch phase using `PC`, `MAR`, `MDR`, and `IR`.',
        hint: 'Copy `PC` to `MAR`, fetch memory and advance `PC`, move into `IR`.',
        answer: '1. `MAR <- PC`  2. `MDR <- M[MAR]; PC <- PC + 1`  3. `IR <- MDR`.',
      },
      {
        id: 'cs-mem-q4',
        difficulty: 'Exam',
        prompt: 'Compare Direct-Mapped and 4-Way Set-Associative cache designs on hardware cost and conflict misses.',
        hint: 'Consider how many tag comparators each needs and what happens when two active arrays collide on the same index.',
        answer: 'Direct-mapped needs only 1 tag comparator (cheap/fast) but thrashes badly if two hot addresses share `block % N`. 4-way set-associative allows 4 blocks per index set using 4 parallel comparators, virtually eliminating common conflict misses at modest hardware cost.',
      },
    ],
    quickRecap: [
      'Memory hierarchy trades cost for speed: Registers -> SRAM Cache -> DRAM -> SSD.',
      'Set-associative caches balance hit rate and lookup hardware via temporal + spatial locality.',
      'RTL formally traces Fetch–Decode–Execute across `PC, MAR, MDR, IR`.',
      'DMA offloads bulk I/O transfers; interrupts avoid wasteful polling loops.',
      'Pipelining boosts throughput up to $k\\times$, managed via forwarding and branch prediction.',
    ],
  },

  'cs-v-network-layers': {
    topicId: 'cs-v-network-layers',
    overview:
      'Every time you stream a lesson or send a chat message, data gets chopped into packets, stamped with MAC and IP addresses, routed across oceans of fiber cables and switches, checked for missing pieces, and handed to your browser. Understanding layered networking makes troubleshooting Wi-Fi, subnetting, DNS, and HTTP crystal clear.',
    sections: [
      {
        heading: '1. Circuit Switching vs. Packet Switching',
        explanation:
          '- **Circuit Switching (Old Phone Network):** Reserves one dedicated copper wire path for the entire call—zero jitter, but wastes bandwidth during silences.\n- **Packet Switching (The Internet):** Chops messages into independent small **packets** (usually $\\le 1500$ bytes MTU), each carrying source/destination addresses. Packets share links dynamically and route around broken cables automatically!',
        keyIdea: 'Packet switching trades guaranteed fixed bandwidth for massive shared efficiency and fault tolerance.',
      },
      {
        heading: '2. OSI 7-Layer vs. TCP/IP 4-Layer Models',
        explanation:
          'Layering lets each team specialize without breaking everything else:\n- **Layer 1 (Physical):** Raw electrical pulses, radio Wi-Fi waves, fiber light flashes.\n- **Layer 2 (Data Link — Frames & MAC):** Hop-to-hop delivery on a local LAN using **Switches**, 48-bit **MAC addresses**, Ethernet frames, **VLANs**, and **ARP** (which asks *"Who has IP `192.168.1.1`? Send me your MAC!"*).\n- **Layer 3 (Network — Packets & IP):** End-to-end addressing across interconnected networks using **Routers**, **IPv4/IPv6**, and **Routing Protocols (OSPF/BGP)**.\n- **Layer 4 (Transport — Segments & Ports):** Process-to-process delivery via **TCP** or **UDP** and port numbers (`80`, `443`, `53`).\n- **Layer 7 (Application):** User protocols like **HTTP/HTTPS, DNS, SMTP, SSH**.',
        keyIdea: 'MAC addresses move a frame across ONE local room/switch; IP addresses guide a packet across the whole world.',
      },
      {
        heading: '3. IPv4 Addressing, CIDR & Subnetting',
        explanation:
          'An **IPv4 address** is 32 bits written as 4 octets (`192.168.10.25`). A **CIDR subnet mask** like `/24` (`255.255.255.0`) locks the first 24 bits as the **Network ID** and leaves $32 - 24 = 8$ bits for **Host IDs**.\n- Total addresses in `/n`: $2^{32 - n}$.\n- Usable hosts: $2^{32 - n} - 2$ (subtract 1 for Network address all-zeros and 1 for Broadcast address all-ones!).\n\nBecause 4.3 billion IPv4 addresses ran out, **NAT** lets whole schools share one public IP, while **IPv6** upgrades to 128 bits (`3.4 × 10³⁸` addresses).',
        formula: '\\text{Usable IPv4 Hosts} = 2^{32 - \\text{prefix}} - 2',
      },
      {
        heading: '4. TCP vs. UDP (Reliability vs. Speed)',
        explanation:
          '- **TCP (Transmission Control Protocol):** Connection-oriented (`SYN -> SYN-ACK -> ACK` 3-way handshake), numbers every byte, resends lost packets, guarantees exact order, and uses congestion control. Best for web pages, file downloads, banking, email.\n- **UDP (User Datagram Protocol):** Connectionless fire-and-forget with tiny 8-byte header—never pauses to retransmit late packets! Best for live voice/video calls, online multiplayer games, and quick **DNS** lookups.',
      },
      {
        heading: '5. DNS, HTTP & Sockets in Action',
        explanation:
          'When you type `https://tie.go.tz`:\n1. **DNS** resolves the human domain name to a numeric IP address (`UDP port 53`).\n2. Browser opens a **TCP Socket** (`IP + Port 443`), upgrades via **TLS** encryption.\n3. Browser sends an **HTTP `GET /`** request and receives `200 OK` HTML/JSON back.',
      },
    ],
    commonMistakes: [
      'Forgetting to subtract 2 (Network ID and Broadcast address) when counting usable IPv4 hosts in a subnet.',
      'Thinking routers use MAC addresses to forward packets across the Internet—routers inspect **Layer 3 IP addresses** (rewriting local Layer 2 MAC headers at every hop).',
      'Assuming UDP is "broken" because it skips retransmissions—real-time Zoom calls and shooters *want* UDP because replaying a 2-second-old audio packet creates terrible lag.',
    ],
    workedExamples: [
      {
        id: 'cs-net-ex1',
        title: 'Subnetting a `/26` Network',
        problem: 'For `192.168.5.0/26`, find the subnet mask, block size, usable host range, and broadcast address.',
        solution:
          '1. Host bits $= 32 - 26 = 6 \\implies$ block size $= 2^6 = 64$.\n2. Mask: 26 ones $= 255.255.255.192$.\n3. Usable hosts $= 64 - 2 = \\mathbf{62}$.\n4. Network: `192.168.5.0`, First host: `.1`, Last host: `.62`, Broadcast: **`192.168.5.63`**.',
      },
      {
        id: 'cs-net-ex2',
        title: 'Choosing TCP vs. UDP',
        problem: 'Select TCP or UDP for (a) downloading a 50 MB PDF textbook and (b) streaming live football audio.',
        solution:
          '(a) **TCP:** A single missing byte corrupts a PDF; guaranteed retransmission and ordering are essential.\n(b) **UDP:** Continuous low-latency delivery matters far more than recovering one tiny dropped 20 ms audio frame.',
      },
      {
        id: 'cs-net-ex3',
        title: 'Tracing ARP + Routing for a Web Request',
        problem: 'Your laptop (`10.0.0.5/24`) wants to reach `8.8.8.8`. Which device’s MAC address goes into the Ethernet frame?',
        solution:
          'Since `8.8.8.8` is outside `10.0.0.0/24`, the laptop checks its routing table for the **Default Gateway** (`10.0.0.1`), uses **ARP** to find the gateway router’s **MAC address**, and sends the Ethernet frame there while keeping Destination IP = `8.8.8.8`.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-net-q1',
        difficulty: 'Foundation',
        prompt: 'What problem does **ARP (Address Resolution Protocol)** solve on an Ethernet LAN?',
        hint: 'Connects Layer 3 IP to Layer 2 hardware address.',
        answer: 'ARP discovers the 48-bit Layer 2 **MAC address** that corresponds to a known Layer 3 **IPv4 address** on the local subnet.',
      },
      {
        id: 'cs-net-q2',
        difficulty: 'Standard',
        prompt: 'How many usable host IPv4 addresses exist in a `/27` subnet?',
        hint: 'Host bits $= 32 - 27 = 5$. Remember to subtract 2.',
        answer: '$2^5 - 2 = 32 - 2 = \\mathbf{30}$ usable hosts.',
      },
      {
        id: 'cs-net-q3',
        difficulty: 'Standard',
        prompt: 'What are the three messages exchanged in TCP’s 3-way handshake?',
        hint: 'Synchronize and Acknowledge.',
        answer: '1. Client sends **`SYN`**, 2. Server replies **`SYN-ACK`**, 3. Client confirms with **`ACK`**.',
      },
      {
        id: 'cs-net-q4',
        difficulty: 'Exam',
        prompt: 'Explain how a **VLAN** lets one physical Ethernet switch behave like two isolated LANs, and why switches prevent collisions better than old hubs.',
        hint: 'Think collision domains + IEEE 802.1Q tags.',
        answer: 'A switch forwards frames only out the specific port owning the destination MAC, giving every port its own dedicated **collision domain** (whereas hubs broadcast everything and collide). **VLANs** tag frames (`802.1Q`) logically so Finance and Student ports on the same switch stay completely isolated at Layer 2 unless routed between.',
      },
    ],
    quickRecap: [
      'Packet switching breaks data into routed chunks for resilience and shared link efficiency.',
      'Layer 2 Switches forward by MAC inside LANs; Layer 3 Routers forward by IP across networks.',
      'Usable IPv4 hosts in `/n` equals $2^{32-n} - 2$.',
      'TCP ensures ordered reliable delivery (3-way handshake); UDP maximizes speed for live media.',
    ],
  },

  'cs-v-network-security': {
    topicId: 'cs-v-network-security',
    overview:
      'Every useful network faces eavesdroppers, spoofed identities, malware, and denial-of-service floods. Network security protects systems around the **CIA Triad—Confidentiality, Integrity, and Availability**—using layered defenses: firewalls, VPN tunnels, TLS encryption, intrusion detection, and careful access control.',
    sections: [
      {
        heading: '1. The CIA Triad & Threat Landscape',
        explanation:
          'Security engineers judge every system against three pillars:\n- **Confidentiality:** Only authorized users can read data (broken by sniffing, phishing, data leaks).\n- **Integrity:** Data cannot be silently altered in transit or storage (broken by Man-in-the-Middle tampering, SQL injection).\n- **Availability:** Authorized users can reliably reach the service (broken by DDoS floods, ransomware).',
        keyIdea: 'Confidentiality = secrecy, Integrity = untampered truth, Availability = uptime when needed.',
      },
      {
        heading: '2. Common Network Attacks',
        explanation:
          '- **Man-in-the-Middle (MitM) & ARP Spoofing:** Attacker tricks devices on Wi-Fi into routing traffic through their laptop so they can read/alter unencrypted packets.\n- **DoS / DDoS:** Overwhelms a server’s bandwidth or SYN connection table using thousands of hijacked botnet devices.\n- **Phishing & Social Engineering:** Tricking humans via fake login links rather than breaking math.\n- **DNS Spoofing / Cache Poisoning:** Returning a fake IP address for a real bank domain.',
      },
      {
        heading: '3. Firewalls, DMZ & Intrusion Detection (IDS/IPS)',
        explanation:
          '- **Stateless Packet Filter:** Inspects each packet individually by IP and Port (`allow TCP 443, deny 23 Telnet`).\n- **Stateful Firewall:** Tracks active connections so replies to your outgoing requests pass cleanly while unsolicited inbound probes drop.\n- **DMZ (Demilitarized Zone):** A fenced buffer subnet holding public web/mail servers so an attacker compromising the web server still hits a second internal firewall before touching private student/HR databases.\n- **IDS vs. IPS:** IDS passively alerts admins on suspicious signatures; **IPS** sits inline and actively drops malicious traffic.',
      },
      {
        heading: '4. Encryption in Transit: HTTPS (TLS) & VPNs',
        explanation:
          'Plain HTTP sends passwords in readable ASCII across every router along the way! **TLS (Transport Layer Security)** upgrades HTTP to **HTTPS**:\n1. Server presents a **Digital Certificate** signed by a trusted Certificate Authority (CA) proving identity.\n2. Client and server perform an asymmetric handshake (ECDHE) to agree on a shared session key.\n3. All data flows encrypted with ultra-fast symmetric **AES-GCM**, guaranteeing both confidentiality and integrity.\n\nA **VPN (Virtual Private Network)** wraps *all* device traffic inside an encrypted tunnel (WireGuard/IPsec) over untrusted public Wi-Fi.',
        keyIdea: 'HTTPS verifies identity via CA certificates AND encrypts every byte with a fresh session key.',
      },
      {
        heading: '5. Defense-in-Depth & Zero Trust',
        explanation:
          'Never rely on a single lock. **Defense-in-Depth** layers strong passwords + **MFA (Multi-Factor Authentication)**, least-privilege permissions, timely OS patches, network segmentation, and encrypted backups—and **Zero Trust** authenticates every request even inside the office LAN.',
      },
    ],
    commonMistakes: [
      'Assuming a VPN alone makes you anonymous or safe from phishing/malware—a VPN only encrypts the tunnel between your device and the VPN server.',
      'Confusing **Authentication** (proving *who* you are) with **Authorization** (checking *what* you are allowed to do).',
      'Putting database servers directly on the public Internet instead of isolating them behind the DMZ.',
    ],
    workedExamples: [
      {
        id: 'cs-sec-ex1',
        title: 'Designing Firewall Rules for a School Web Server',
        problem: 'Write minimal stateful firewall rules for a public HTTPS web server (`10.20.1.10`) and admin SSH (`port 22`).',
        solution:
          '1. `ALLOW TCP ANY -> 10.20.1.10:443` (public HTTPS).\n2. `ALLOW TCP <Admin-VPN-IP> -> 10.20.1.10:22` (SSH restricted strictly to admin VPN).\n3. `DENY ALL ANY -> 10.20.1.10:*` (default-deny everything else).',
      },
      {
        id: 'cs-sec-ex2',
        title: 'Mapping Incidents to the CIA Triad',
        problem: 'Match each attack to C, I, or A: (a) ransomware locking hospital records, (b) Wi-Fi packet sniffer reading HTTP cookies, (c) MitM changing a bank transfer amount.',
        solution:
          '(a) **Availability** (authorized doctors cannot access files).\n(b) **Confidentiality** (private session cookie leaked).\n(c) **Integrity** (transfer amount silently altered in transit).',
      },
      {
        id: 'cs-sec-ex3',
        title: 'Why Plain HTTP + Login Form Fails on Café Wi-Fi',
        problem: 'Explain what an attacker on open coffee-shop Wi-Fi sees vs. when HTTPS is enabled.',
        solution:
          'Over plain HTTP, anyone capturing wireless frames reads the `POST` body containing `username` and `password` in cleartext. With HTTPS (TLS), only the domain SNI and encrypted ciphertext bytes are visible; tampering breaks the authentication tag immediately.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-sec-q1',
        difficulty: 'Foundation',
        prompt: 'Define **Confidentiality**, **Integrity**, and **Availability** in one crisp sentence each.',
        hint: 'Think read access, tampering protection, and uptime.',
        answer: '**Confidentiality** prevents unauthorized reading of secrets; **Integrity** prevents unauthorized or undetected modification of data; **Availability** ensures authorized users can access systems reliably when needed.',
      },
      {
        id: 'cs-sec-q2',
        difficulty: 'Standard',
        prompt: 'What is the difference between a stateless packet filter and a stateful firewall?',
        hint: 'Consider whether the firewall remembers ongoing TCP connections.',
        answer: 'A stateless filter inspects each packet in isolation by IP/port rules alone, whereas a stateful firewall tracks connection state tables so return packets belonging to valid outbound sessions are permitted automatically.',
      },
      {
        id: 'cs-sec-q3',
        difficulty: 'Standard',
        prompt: 'Why is a **DMZ** used to host public websites instead of placing them on the internal LAN?',
        hint: 'Think blast-radius containment if the public server gets hacked.',
        answer: 'Because public servers face untrusted Internet traffic 24/7, putting them inside a DMZ isolated between two firewalls prevents an attacker who breaches the web server from pivoting directly into internal databases.',
      },
      {
        id: 'cs-sec-q4',
        difficulty: 'Exam',
        prompt: 'Explain why TLS uses BOTH asymmetric (public-key) cryptography and symmetric (AES) cryptography during one HTTPS connection.',
        hint: 'Compare key-exchange safety vs bulk encryption speed.',
        answer: 'Asymmetric cryptography solves key distribution over an untrusted network (proving server identity via CA certificates and agreeing on a shared secret without transmitting it in cleartext), while symmetric AES then encrypts megabytes of page/video traffic orders of magnitude faster than asymmetric math could.',
      },
    ],
    quickRecap: [
      'Security balances Confidentiality, Integrity, and Availability (CIA Triad).',
      'Stateful firewalls, DMZs, and IPS block untrusted ports and contain breaches.',
      'TLS/HTTPS authenticates servers with CA certificates and encrypts traffic end-to-end.',
      'Layer defenses: MFA, least privilege, patching, segmentation, and offline backups.',
    ],
  },

  'cs-ext-cybersecurity': {
    topicId: 'cs-ext-cybersecurity',
    overview:
      'Modern cryptography is the mathematical engine behind HTTPS, WhatsApp end-to-end encryption, mobile banking PINs, and digital software signatures. Far beyond secret Caesar shifts, applied cryptography pairs fast symmetric block ciphers, clever asymmetric public-key math (RSA & Diffie–Hellman), and one-way cryptographic hashes.',
    sections: [
      {
        heading: '1. Classical Ciphers & Why Frequency Analysis Breaks Them',
        explanation:
          'A **Caesar cipher** shifts every letter by $k$ (`E(x) = (x + k) mod 26`)—only 25 keys, broken by hand in 30 seconds! **Substitution ciphers** have $26! \\approx 4\\times 10^{26}$ keys, yet still fall immediately to **frequency analysis** because `' + "'E', 'T', 'A'" + '` appear most often in English.\n\n**Lesson:** Never invent home-brew ciphers; rely on publicly audited standard algorithms where security rests solely in the **key** (Kerckhoffs’s Principle).',
        keyIdea: 'Security must depend on keeping the key secret, never on hiding the algorithm.',
      },
      {
        heading: '2. Symmetric Encryption (AES & Modes)',
        explanation:
          'In **Symmetric Encryption**, sender and receiver share the **exact same secret key** $K$. Today’s global gold standard is **AES (128 or 256-bit)**.\n\nNever encrypt blocks directly in **ECB mode** (identical plaintext blocks produce identical ciphertext blocks—the famous encrypted penguin problem!). Use **CBC** or authenticated **GCM mode** with a fresh random **Nonce / IV** every message.',
        formula: 'C = E_K(P), \\qquad P = D_K(C)',
      },
      {
        heading: '3. Asymmetric Cryptography (RSA & Diffie–Hellman)',
        explanation:
          'How do two strangers who have never met agree on a secret key over a wiretapped Internet? **Public-Key Cryptography** gives each user two mathematically linked keys:\n- **Public Key:** Shared openly with the world—used to **encrypt** messages to you or **verify** your signatures.\n- **Private Key:** Guarded strictly on your device—used to **decrypt** or **sign**.\n\nIn **RSA**, multiplying two giant 1024-bit primes $n = p \\cdot q$ takes microseconds, whereas factoring $n$ back into $p$ and $q$ takes centuries! **Diffie–Hellman** lets two parties mix modular powers ($g^{ab} \\bmod p$) to derive an identical shared secret openly without ever sending $a$ or $b$.',
      },
      {
        heading: '4. Cryptographic Hash Functions (SHA-256) & Password Storage',
        explanation:
          'A **hash function** like **SHA-256** turns any file (1 byte or 10 GB) into a fixed 256-bit fingerprint. Four vital rules:\n1. **One-way (Pre-image resistant):** Impossible to reverse a hash back into the input.\n2. **Avalanche effect:** Changing 1 bit changes ~50% of output bits.\n3. **Collision resistant:** Practically impossible to find two inputs sharing one hash.\n\n### Storing Passwords Safely\nNever store plaintext passwords—and never store plain `SHA256(password)` (vulnerable to rainbow tables!). Always store **`bcrypt` / `Argon2`** with a unique random **Salt** per user so identical passwords hash completely differently and brute-force attacks slow down massively.',
        keyIdea: 'Encryption is two-way (decryptable with a key); Hashing is strictly one-way (for verification and integrity).',
      },
      {
        heading: '5. Digital Signatures & Certificates',
        explanation:
          'To prove a software update or bank instruction truly came from its author and was not tampered with: the sender hashes the document (`h = SHA256(doc)`) and **signs `h` with their Private Key**. Anyone uses the sender’s **Public Key** to verify the signature matches the document’s hash—providing **authentication, integrity, and non-repudiation**.',
      },
    ],
    commonMistakes: [
      'Thinking hashing is "encrypting"—you cannot decrypt a SHA-256 hash back to the original password.',
      'Reusing the same Nonce/IV with an AES-GCM or stream cipher key, which completely breaks confidentiality.',
      'Using fast hashes like MD5 or raw SHA-256 for user passwords instead of slow salted algorithms like `Argon2id` or `bcrypt`.',
    ],
    workedExamples: [
      {
        id: 'cs-cryp-ex1',
        title: 'Encrypting & Decrypting with Small RSA Numbers',
        problem: 'Choose $p=3, q=11$, public exponent $e=3$. Compute $n, \\phi(n), d$, and encrypt message $M = 4$.',
        solution:
          '1. $n = 3 \\times 11 = 33$; $\\phi(n) = (3-1)(11-1) = 20$.\n2. Find private key $d$: $3d \\equiv 1 \\pmod{20} \\implies d = 7$ (since $3 \\times 7 = 21 \\equiv 1$).\n3. Encrypt: $C = M^e \\bmod n = 4^3 \\bmod 33 = 64 \\bmod 33 = \\mathbf{31}$.\n4. Decrypt check: $31^7 \\bmod 33 = (-2)^7 \\bmod 33 = -128 \\bmod 33 = \\mathbf{4}$. Exact recovery!',
      },
      {
        id: 'cs-cryp-ex2',
        title: 'Why Adding a Salt Defeats Precomputed Attacks',
        problem: 'Two users both pick `"Password123!"`. How does salting protect their database rows?',
        solution:
          'User A gets random salt `9f2a...` and User B gets `c41b...`. Storing `bcrypt(saltA + pw)` and `bcrypt(saltB + pw)` produces totally unrelated hashes—so an attacker cannot spot duplicate passwords or look up one precomputed rainbow table.',
      },
      {
        id: 'cs-cryp-ex3',
        title: 'Verifying a Signed Software Release',
        problem: 'How does your OS confirm an update ZIP really came from the developer?',
        solution:
          '1. Compute `h1 = SHA256(update.zip)` locally.\n2. Decrypt/verify the attached digital signature using the developer’s trusted Public Key to recover `h2`.\n3. Accept the update **only if `h1 == h2`**.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-cryp-q1',
        difficulty: 'Foundation',
        prompt: 'Encrypt `"CAT"` using a Caesar cipher with shift $+3$ (`A=0 .. Z=25`).',
        hint: 'Shift each letter forward 3 places: C->F, A->D, T->W.',
        answer: '**`"FDW"`**.',
      },
      {
        id: 'cs-cryp-q2',
        difficulty: 'Standard',
        prompt: 'Explain the key difference between Symmetric encryption and Asymmetric encryption, and name one real standard for each.',
        hint: 'Count how many keys exist and whether they can be shared publicly.',
        answer: 'Symmetric uses **one shared secret key** for both encryption and decryption (e.g., **AES-256**). Asymmetric uses a linked **Public/Private key pair** (e.g., **RSA**, **ECC**) where anyone can use the public key, while only the holder has the private key.',
      },
      {
        id: 'cs-cryp-q3',
        difficulty: 'Standard',
        prompt: 'Why should developers NEVER store passwords with plain `SHA-256(password)` without salting and stretching?',
        hint: 'Think about GPUs trying billions of hashes per second and shared passwords.',
        answer: 'SHA-256 is intentionally ultra-fast, letting modern GPUs brute-force billions of guesses per second, and unsalted hashes let attackers crack all users with common passwords simultaneously using precomputed lookup tables.',
      },
      {
        id: 'cs-cryp-q4',
        difficulty: 'Exam',
        prompt: 'Walk through how Digital Signatures prove BOTH **authenticity** and **integrity** of a message $M$.',
        hint: 'Show which key signs the hash and which key verifies it.',
        answer: '1. Sender computes hash $h = H(M)$ and signs $h$ using their **Private Key** (only they possess it -> **authenticity / non-repudiation**). 2. Receiver recomputes $H(M)$ and verifies the signature with the sender’s **Public Key**. If even 1 bit of $M$ changed in transit, the hashes mismatch (**integrity**).',
      },
    ],
    quickRecap: [
      'Symmetric AES encrypts bulk data super fast with a shared key + unique nonce.',
      'Asymmetric RSA/ECC solves key exchange and enables Digital Signatures.',
      'Cryptographic hashes (SHA-256) are one-way integrity fingerprints, never reversible.',
      'Passwords must always be salted and stretched using `Argon2` or `bcrypt`.',
    ],
  },

  'cs-v-oop-paradigm': {
    topicId: 'cs-v-oop-paradigm',
    overview:
      'Procedural scripts work great for 100 lines, but when an app grows to 50,000 lines—students, timetables, bank accounts, UI widgets—tangling data and functions globally turns into chaos. Object-Oriented Programming (OOP) models software around clean, self-contained **Objects** that bundle state (attributes) and behavior (methods) behind clear boundaries.',
    sections: [
      {
        heading: '1. Programming Paradigms Compared',
        explanation:
          '- **Procedural (C, basic Python):** Programs are step-by-step recipes of functions acting on separate global/local data.\n- **Object-Oriented (Java, C++, Python):** Bundles data + behavior inside **Classes** and **Objects** interacting via messages.\n- **Functional (Haskell, JS array pipelines):** Treats computation as pure functions transforming immutable values without side-effects.',
      },
      {
        heading: '2. Classes vs. Objects (Blueprint vs. House)',
        explanation:
          'A **Class** is the architectural blueprint (`Student`), defining what fields (`name`, `gpa`) and methods (`enroll()`, `promote()`) every student has. An **Object** is a concrete house built in memory from that blueprint (`amina = Student("Amina", 3.9)`). You can build thousands of independent objects from one class!',
        keyIdea: 'Class = blueprint; Object = live instance occupying its own memory.',
      },
      {
        heading: '3. Pillar 1 & 2: Abstraction & Encapsulation',
        explanation:
          '- **Abstraction:** Show *what* an object can do while hiding messy internal mechanics—just like a car pedal hides fuel injection physics.\n- **Encapsulation:** Keep sensitive attributes **`private`** so external code cannot corrupt them (`account.balance = -9999`), forcing callers through validated **`public` methods** like `withdraw(amount)`.',
        codeSnippet: 'class BankAccount:\n    def __init__(self, owner, bal):\n        self.owner = owner\n        self.__balance = bal  # private\n    def deposit(self, amt):\n        if amt > 0: self.__balance += amt',
      },
      {
        heading: '4. Pillar 3: Inheritance ("IS-A" Reuse)',
        explanation:
          '**Inheritance** lets a subclass reuse fields and methods from a parent superclass (`CheckingAccount` **is a** `BankAccount`; `Teacher` **is a** `Person`), adding specialized features without copy-pasting code. Prefer **Composition ("HAS-A")** when an object merely owns parts (`Car` **has an** `Engine`) rather than forcing fake inheritance hierarchies.',
        keyIdea: 'Use Inheritance for true "IS-A" relationships; use Composition ("HAS-A") for flexible parts.',
      },
      {
        heading: '5. Pillar 4: Polymorphism ("Many Forms")',
        explanation:
          '**Polymorphism** allows one shared interface call like `shape.area()` or `vehicle.move()` to trigger the right specific behavior automatically depending on whether the object is a `Circle`, `Rectangle`, or `Triangle`—eliminating giant `if/elif` type checks.',
      },
    ],
    commonMistakes: [
      'Confusing a Class (the single code definition) with an Object (many runtime instances).',
      'Overusing deep inheritance trees when Composition ("Car has an Engine") is cleaner and less brittle.',
      'Making every field `public` and bypassing validation setters—breaking Encapsulation.',
    ],
    workedExamples: [
      {
        id: 'cs-oop1-ex1',
        title: 'Protecting Invariants with Encapsulation',
        problem: 'Why should `Student.gpa` be private with `setGpa(val)` rather than a raw public variable?',
        solution:
          'If `gpa` is public, buggy code could write `student.gpa = 9.5` or `-2.0`. A private attribute paired with `setGpa(val)` enforces `0.0 <= val <= 4.0` in one central place.',
      },
      {
        id: 'cs-oop1-ex2',
        title: 'Inheritance vs. Composition Check',
        problem: 'Should `Order` inherit from `Customer`, or hold a `customer` reference? Explain.',
        solution:
          'An `Order` is **NOT** a `Customer`! Using inheritance here would be wrong. `Order` **HAS-A** `Customer` (Composition), so `Order` stores `self.customer = customer`.',
      },
      {
        id: 'cs-oop1-ex3',
        title: 'Polymorphic `area()` Across Shapes',
        problem: 'Show how a loop sums total area across `[Circle(5), Rectangle(4, 6)]` using polymorphism.',
        solution:
          'Both classes define `area()`. One clean loop `total = sum(s.area() for s in shapes)` calls `Circle.area()` ($\\pi r^2$) on item 0 and `Rectangle.area()` ($w\\cdot h$) on item 1 with zero `if isinstance(...)` checks.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-oop1-q1',
        difficulty: 'Foundation',
        prompt: 'Distinguish between a **Class** and an **Object** with a real-world example.',
        hint: 'Think recipe vs cooked meals, or blueprint vs houses.',
        answer: 'A **Class** is the template defining attributes and methods (e.g., `Phone` blueprint); an **Object** is a specific runtime instance with its own data (`my_phone` with 128 GB, `ali_phone` with 256 GB).',
      },
      {
        id: 'cs-oop1-q2',
        difficulty: 'Foundation',
        prompt: 'Name the four core pillars of Object-Oriented Programming.',
        hint: 'A-E-I-P.',
        answer: '**Abstraction**, **Encapsulation**, **Inheritance**, and **Polymorphism**.',
      },
      {
        id: 'cs-oop1-q3',
        difficulty: 'Standard',
        prompt: 'How do **Encapsulation** and **Abstraction** differ when designing a `CoffeeMachine` class?',
        hint: 'One hides *implementation details* behind a simple button; the other protects internal *state* from direct tampering.',
        answer: '**Abstraction** exposes simple actions like `brewEspresso()` without making callers manage water temperature math. **Encapsulation** keeps `waterTemp` and `beansLeft` private so callers cannot overwrite them directly.',
      },
      {
        id: 'cs-oop1-q4',
        difficulty: 'Exam',
        prompt: 'Explain how **Polymorphism** obeys the Open-Closed Principle when adding a new `Triangle` shape to a drawing app.',
        hint: 'Do you need to edit the existing `renderAll(shapes)` function?',
        answer: 'Because `renderAll(shapes)` simply calls `s.draw()` on a common base interface, adding `Triangle` with its own `draw()` method requires **zero modifications** to `renderAll`—open for extension, closed for modification.',
      },
    ],
    quickRecap: [
      'Classes define reusable templates; Objects are independent runtime instances.',
      'Encapsulation guards private state behind validated public methods.',
      'Abstraction hides internal complexity behind clean interfaces.',
      'Inheritance shares "IS-A" behavior; Polymorphism lets one call adapt per subclass.',
    ],
  },

  'cs-v-oop-constructs': {
    topicId: 'cs-v-oop-constructs',
    overview:
      'Turning OOP diagrams into real C++, Java, or Python software requires mastering constructors, memory cleanup (destructors/RAII), static vs. dynamic binding (`virtual` methods), generic templates, persistent file handling, and stack recursion. These constructs power every desktop app, game engine, and compiler.',
    sections: [
      {
        heading: '1. Constructors, Destructors & Lifecycle',
        explanation:
          '- **Constructor (`ClassName(...)` / `__init__`):** Runs automatically when an object is created to initialize attributes cleanly (and can be overloaded with default or copy parameters).\n- **Destructor (`~ClassName()` in C++):** Runs automatically when an object leaves scope to release memory, close open files, or unlock sockets (**RAII** — Resource Acquisition Is Initialization).',
        codeSnippet: 'class Timer {\npublic:\n  Timer()  { /* start clock */ }\n  ~Timer() { /* automatically stop & log */ }\n};',
        keyIdea: 'Constructors guarantee valid starting state; C++ destructors guarantee automatic cleanup when scope ends.',
      },
      {
        heading: '2. Compile-Time vs. Runtime Polymorphism (`virtual` & Overloading)',
        explanation:
          '- **Method / Operator Overloading (Compile-Time):** Two functions share a name with different parameter types (`add(int, int)` vs `add(double, double)`), or operators like `+` work on `Vector` objects.\n- **Method Overriding + `virtual` (Runtime):** Marking a base method **`virtual`** in C++ creates a **vtable** lookup so `Base* ptr = new Derived(); ptr->speak();` invokes `Derived::speak()` instead of the base version!',
      },
      {
        heading: '3. Templates (Generics) & the Standard Template Library (STL)',
        explanation:
          'Why write `sortInts()`, `sortFloats()`, and `sortStrings()` separately? **C++ Templates** (`template <typename T>`) let the compiler generate type-safe code for *any* type `T`. Paired with **STL containers** (`std::vector`, `std::map`, `std::set`, `std::sort`), you get high-speed dynamic arrays and $O(\\log n)$ trees out of the box.',
        codeSnippet: 'template <typename T>\nT maxVal(T a, T b) { return (a > b) ? a : b; }',
        keyIdea: 'Templates give both generic code reuse AND full compiled native speed.',
      },
      {
        heading: '4. File Handling & Exception Safety',
        explanation:
          'RAM vanishes on shutdown; **file streams** (`std::ifstream` / `std::ofstream` in C++, `with open(...)` in Python) persist data to disk safely. Always check `file.is_open()` and use **`try / catch` exception blocks** (or Python context managers) so missing files or bad input report clean errors instead of crashing.',
      },
      {
        heading: '5. Recursion & Call-Stack Execution',
        explanation:
          'Every function call pushes a **Stack Frame** (parameters, local variables, return address) onto the CPU Call Stack. **Recursion** solves a problem by calling itself on smaller inputs until hitting a **Base Case**—if you omit the base case, stack frames pile up until triggering **Stack Overflow**!',
      },
    ],
    commonMistakes: [
      'Forgetting the `virtual` keyword on a C++ base method (and destructor!), causing `Base*` pointers to call the parent method instead of the child override.',
      'Writing recursive functions without a guaranteed base case, crashing with a Stack Overflow.',
      'Forgetting to close file handles (use `with open(...)` in Python or RAII streams in C++).',
    ],
    workedExamples: [
      {
        id: 'cs-oop2-ex1',
        title: 'Tracing Recursive `factorial(4)` Stack Frames',
        problem: 'Trace call frames pushed and popped for `factorial(4)`.',
        solution:
          'Push down: `fact(4) -> fact(3) -> fact(2) -> fact(1)` (hits base case `1`).\nUnwind up: `fact(2) = 2*1 = 2`, `fact(3) = 3*2 = 6`, `fact(4) = 4*6 =` **`24`**.',
      },
      {
        id: 'cs-oop2-ex2',
        title: 'Why `virtual` Matters in C++ Pointers',
        problem: 'Compare output of `Shape* s = new Circle(); s->draw();` with and without `virtual` on `Shape::draw()`.',
        solution:
          'Without `virtual`, C++ uses **static binding** on pointer type `Shape*` and prints `Shape::draw`. With **`virtual`**, C++ uses the runtime **vtable** and correctly prints **`Circle::draw`**.',
      },
      {
        id: 'cs-oop2-ex3',
        title: 'Using `std::vector` and `std::sort` Safely',
        problem: 'Show how C++ STL stores and sorts 5 exam marks cleanly without manual `new[]/delete[]`.',
        solution:
          '`std::vector<int> marks = {72, 91, 64, 88, 79}; std::sort(marks.begin(), marks.end());` — automatically manages heap memory and sorts in $O(n \\log n)$ time.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-oop2-q1',
        difficulty: 'Foundation',
        prompt: 'What is the purpose of a Constructor and a Destructor in a C++ class?',
        hint: 'Think object birth vs object cleanup.',
        answer: 'A **Constructor** initializes an object’s members and invariants when created; a **Destructor** runs automatically when the object is destroyed to free heap memory, close files, or release locks.',
      },
      {
        id: 'cs-oop2-q2',
        difficulty: 'Standard',
        prompt: 'Distinguish between **Function Overloading** and **Function Overriding**.',
        hint: 'Same class with different parameters vs subclass replacing parent behavior.',
        answer: '**Overloading** defines multiple functions with the same name but different parameter lists (resolved at compile time). **Overriding** redefines an inherited parent method with the same signature in a child class (resolved at runtime via `virtual`).',
      },
      {
        id: 'cs-oop2-q3',
        difficulty: 'Standard',
        prompt: 'Why is `template <typename T>` better than copy-pasting separate `StackInt` and `StackDouble` classes?',
        hint: 'Consider DRY maintenance and compile-time type safety.',
        answer: 'Templates keep one single maintainable implementation while letting the compiler generate type-checked machine code for any data type `T` with zero runtime casting overhead.',
      },
      {
        id: 'cs-oop2-q4',
        difficulty: 'Exam',
        prompt: 'Compare iteration vs. recursion on memory usage and readability for computing `sum(1..n)` when $n = 1,000,000$.',
        hint: 'How much Call Stack RAM does 1 million un-tail-optimized frames consume?',
        answer: 'Iteration uses **$O(1)$ stack memory** (just one loop counter) and runs cleanly for $n=10^6$. Naive recursion allocates 1,000,000 stack frames ($O(n)$ RAM), almost certainly causing a **Stack Overflow** crash even though recursion reads nicely for tree/divide-and-conquer tasks.',
      },
    ],
    quickRecap: [
      'Constructors initialize valid state; destructors enforce automatic RAII cleanup.',
      '`virtual` enables true runtime polymorphism across base pointers.',
      'Templates + STL (`vector`, `map`) give generic, fast, memory-safe containers.',
      'Always define a reachable Base Case in recursion to avoid Stack Overflow.',
    ],
  },

  'cs-ext-python-track': {
    topicId: 'cs-ext-python-track',
    overview:
      'Python is the world’s favorite teaching, data-science, automation, and AI language because its clean readable syntax lets you focus directly on problem solving instead of boilerplate brackets. This 16-lesson interactive track takes you step-by-step from your first variable and `print()` statement all the way to recursion, sorting, binary search, dynamic programming, and physics simulations—and every lesson runs live in your browser!',
    sections: [
      {
        heading: '1. Foundations: Variables, Types, Operators & Control Flow',
        explanation:
          'Module 1 builds core fluency: storing `str`, `int`, `float`, and `bool` variables; dividing cleanly with `/` vs floor `//` vs remainder `%`; and steering program logic with `if / elif / else` and boolean `and / or / not` checks. Remember that Python uses **4-space indentation** (never `{}`) to mark code blocks.',
        keyIdea: 'Python uses clean indentation to group blocks and `//` vs `%` for integer quotient and remainder.',
      },
      {
        heading: '2. Repetition & Modular Functions',
        explanation:
          'Module 2 introduces `for` loops (`range(start, stop)`), `while` loops for unknown repeat counts, and **`def` functions** with parameters and `return` values—letting you break messy scripts into crisp, testable building blocks.',
      },
      {
        heading: '3. Collections: Lists, Loops & Dictionaries',
        explanation:
          'Module 3 covers ordered **Lists** (`scores = [78, 85, 92]`, `append()`, indexing from `0`) and key-value **Dictionaries** (`grades = {"Amina": 92}`) for instant $O(1)$ lookups—essential for frequency counting, student records, and JSON APIs.',
      },
      {
        heading: '4. Higher Algorithms: Recursion, Bubble Sort & Binary Search',
        explanation:
          'Module 4 bridges Python straight into Form VI Computer Science: writing recursive functions (`factorial`, `fibonacci`, Euclid’s `gcd`), sorting arrays with nested loops ($O(n^2)$), and halving sorted arrays in $O(\\log n)$ steps with **Binary Search**.',
      },
      {
        heading: '5. Applied Python: Dynamic Programming, Numerical Roots & Physics Sims',
        explanation:
          'Module 5 (brand new!) connects Python to real science and mathematics: bottom-up **Dynamic Programming** tables (`fib_fast`, Coin Change), **Data Bucket Analytics**, solving $x^3 - 2x - 5 = 0$ via **Bisection**, and simulating **2D Projectile Motion** with Euler steps `dt`!',
        keyIdea: 'Launch any of the 16 interactive Python lessons below or open Python & C++ Code Lab in Studio to experiment live.',
      },
    ],
    commonMistakes: [
      'Using single `=` (assignment) instead of `==` (equality test) inside an `if` condition.',
      'Forgetting `return` inside a function (returning `None` instead of the computed number).',
      'Going past `len(arr) - 1` when indexing `arr[j + 1]` in sorting loops.',
    ],
    workedExamples: [
      {
        id: 'cs-py-ex1',
        title: 'Splitting Minutes with `//` and `%`',
        problem: 'Convert `145` minutes into hours and remaining minutes in Python.',
        solution: '`hours = 145 // 60` gives `2`, and `mins = 145 % 60` gives `25` -> **`2h 25m`**.',
      },
      {
        id: 'cs-py-ex2',
        title: 'Tracing Binary Search Steps on 11 Items',
        problem: 'How many comparisons does `binary_search([4, 9, 15, 21, 28, 34, 41, 49, 54, 63, 78], 54)` take?',
        solution: 'Mid 1 is index 5 (`34 < 54`, move `low=6`). Mid 2 is index 8 (`54 == 54`!). Found in just **2 comparisons**.',
      },
      {
        id: 'cs-py-ex3',
        title: 'Tabulated Fibonacci vs. Naive Recursion',
        problem: 'Why does `dp = [0, 1]` loop finish `fib(50)` in 50 additions while naive recursion stalls?',
        solution: 'Naive recursion branches $2^{50} \\approx 10^{15}$ calls; bottom-up `dp.append(dp[i-1] + dp[i-2])` adds only 49 times in under a microsecond.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-py-q1',
        difficulty: 'Foundation',
        prompt: 'What is the output of `print(17 // 5, 17 % 5)`?',
        hint: 'Quotient and remainder of 17 divided by 5.',
        answer: '**`3 2`** (5 goes into 17 three whole times with remainder 2).',
      },
      {
        id: 'cs-py-q2',
        difficulty: 'Standard',
        prompt: 'Write a 3-line Python `for` loop to sum only the even numbers in `nums = [3, 4, 7, 10, 12]`.',
        hint: 'Check `if x % 2 == 0:` inside the loop.',
        answer: '`total = 0`\n`for x in nums:`\n`    if x % 2 == 0: total += x` -> `26`.',
      },
      {
        id: 'cs-py-q3',
        difficulty: 'Standard',
        prompt: 'In Binary Search, what precondition MUST the input list satisfy before searching?',
        hint: 'Otherwise discarding half the list could throw away the target.',
        answer: 'The list MUST already be **sorted** in ascending (or known monotonic) order.',
      },
      {
        id: 'cs-py-q4',
        difficulty: 'Exam',
        prompt: 'Explain why a dictionary lookup `grades["Amina"]` is faster than searching a list of 100,000 `[name, score]` pairs.',
        hint: 'Compare hash-table direct indexing vs linear scan.',
        answer: 'A dictionary uses a **hash table** to jump straight to `"Amina"` in **$O(1)$** average time regardless of size, whereas searching an unsorted list scans up to $100,000$ items in **$O(n)$** time.',
      },
    ],
    quickRecap: [
      '16 interactive lessons progress from Basics -> Loops/Functions -> Collections -> Algorithms -> Applied DP & Sims.',
      'Indentation defines blocks; `//` gives whole quotient and `%` gives remainder.',
      'Functions encapsulate reusable logic; Dictionaries provide $O(1)$ key-value lookups.',
      'Dynamic programming and Binary Search eliminate exponential and linear bottlenecks.',
    ],
  },

  'cs-v-operating-systems': {
    topicId: 'cs-v-operating-systems',
    overview:
      'An Operating System (Windows, Linux, macOS, Android) is the traffic police, memory landlord, and hardware translator sitting between your apps and raw silicon. Without an OS, two apps would overwrite each other’s RAM, fight over the Wi-Fi card, and freeze the CPU completely.',
    sections: [
      {
        heading: '1. Role, Evolution & Kernel Architectures',
        explanation:
          'Early batch mainframes ran one punch-card job at a time. Time-sharing and modern multitasking OSes run hundreds of apps smoothly by exposing a clean **Kernel** handling hardware interrupts, drivers, scheduling, and security boundaries (User Mode vs. privileged Kernel Mode via **System Calls**).\n- **Monolithic Kernel (Linux):** Drivers and core services live in Kernel space—super fast syscalls.\n- **Microkernel (QNX / seL4):** Keeps only IPC & minimal scheduling in kernel; drivers run safely in user space.',
      },
      {
        heading: '2. Processes, Threads & Lifecycle States',
        explanation:
          '- **Process:** A running program with its **own isolated virtual memory** and PCB (Process Control Block).\n- **Thread:** A lightweight execution unit **inside** a process sharing memory with sibling threads (e.g., Chrome rendering UI on one thread while downloading on another).\n- **5 Process States:** `New -> Ready -> Running` (plus `Waiting/Blocked` for I/O or `Terminated`).',
        keyIdea: 'Processes are isolated from each other for safety; threads share process memory for fast teamwork.',
      },
      {
        heading: '3. CPU Scheduling Algorithms',
        explanation:
          'When 20 tasks sit in the Ready queue for 1 CPU core, who goes next?\n- **FCFS (First-Come, First-Served):** Simple queue, but suffers the **Convoy Effect** when one huge task blocks tiny interactive ones.\n- **SJF / SRTF (Shortest Job First):** Minimizes average waiting time mathematically, though long jobs risk starvation.\n- **Round Robin (Time Quantum $q$):** Every task gets a short slice (e.g., `10 ms`) then rotates—fair and snappy for interactive desktops!\n- **Priority + Aging:** Critical kernel tasks run first, while aging gradually boosts waiting tasks so nobody starves.',
      },
      {
        heading: '4. Deadlocks: Coffman Conditions & Solutions',
        explanation:
          'A **Deadlock** happens when Process A holds Printer and waits for Scanner, while Process B holds Scanner and waits for Printer—both frozen forever! Four **Coffman Conditions** must ALL hold simultaneously:\n1. **Mutual Exclusion** (resource cannot be shared)\n2. **Hold and Wait**\n3. **No Preemption**\n4. **Circular Wait**\n\nBreak **any single one** (e.g., always request locks in numbered order to kill Circular Wait) to prevent deadlocks, or use **Banker’s Algorithm** for safe avoidance.',
        keyIdea: 'Break Circular Wait by enforcing strict lock ordering—and deadlocks become impossible.',
      },
      {
        heading: '5. Virtual Memory, Paging & File Systems',
        explanation:
          '**Virtual Memory** gives every process the illusion of huge contiguous private RAM by slicing memory into fixed 4 KB **Pages** (mapped to physical RAM **Frames** via a **Page Table + TLB cache**). Unneeded pages swap temporarily to disk—if RAM fills up and the OS swaps nonstop, **Thrashing** kills performance!\n\nOn disk, **File Systems** (ext4, NTFS) organize blocks into directories, **inodes** (permissions/metadata + block pointers), and journaling logs to prevent corruption on power cuts.',
      },
    ],
    commonMistakes: [
      'Confusing a Process (isolated memory) with a Thread (shared heap/code inside one process).',
      'Choosing a tiny Round-Robin quantum (`0.1 ms`), which wastes huge CPU time on context switches instead of useful work.',
      'Thinking Virtual Memory replaces physical RAM speed—disk paging is ~100,000x slower than DRAM, causing thrashing if overcommitted.',
    ],
    workedExamples: [
      {
        id: 'cs-os-ex1',
        title: 'Comparing Average Waiting Time: FCFS vs. SJF',
        problem: 'Three jobs arrive at $t=0$: `P1 = 24 ms`, `P2 = 3 ms`, `P3 = 3 ms`. Find average waiting time under FCFS vs. SJF.',
        solution:
          '- **FCFS (`P1 -> P2 -> P3`):** Wait times `0, 24, 27`. Average $= (0+24+27)/3 = \\mathbf{17\\text{ ms}}$.\n- **SJF (`P2 -> P3 -> P1`):** Wait times `0, 3, 6`. Average $= (0+3+6)/3 = \\mathbf{3\\text{ ms}}$ (nearly 6x better!).',
      },
      {
        id: 'cs-os-ex2',
        title: 'Translating a Virtual Address via Page Table',
        problem: 'Page size is `4096 bytes` ($4\\text{ KB}$). Virtual address `9000` sits on what page and offset? If that page maps to Frame `5`, what is the physical address?',
        solution:
          '1. Page number $= 9000 \\div 4096 = \\mathbf{2}$, Offset $= 9000 \\bmod 4096 = \\mathbf{808}$.\n2. Frame `5` starts at $5 \\times 4096 = 20480$.\n3. Physical address $= 20480 + 808 = \\mathbf{21288}$.',
      },
      {
        id: 'cs-os-ex3',
        title: 'Stopping a Dining/Resource Deadlock',
        problem: 'Two threads need locks `MutexA` and `MutexB`. Thread 1 locks `A` then `B`; Thread 2 locks `B` then `A`. Fix it.',
        solution:
          'Break **Circular Wait**: require EVERY thread to acquire locks in ascending order (**always `MutexA` before `MutexB`**). Now a cycle can never form.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-os-q1',
        difficulty: 'Foundation',
        prompt: 'What happens during a **Context Switch** when the OS switches the CPU from Process A to Process B?',
        hint: 'Think about registers and Program Counter saved inside the PCB.',
        answer: 'The OS saves Process A’s CPU registers, Program Counter, and state into its Process Control Block (PCB), loads Process B’s saved state from its PCB, and switches page-table mappings.',
      },
      {
        id: 'cs-os-q2',
        difficulty: 'Standard',
        prompt: 'List the four Coffman conditions required for a deadlock to occur.',
        hint: 'ME, HW, NP, CW.',
        answer: '1. **Mutual Exclusion**, 2. **Hold and Wait**, 3. **No Preemption**, 4. **Circular Wait**.',
      },
      {
        id: 'cs-os-q3',
        difficulty: 'Standard',
        prompt: 'Why is **Round Robin** preferred over pure SJF for interactive desktop & mobile operating systems?',
        hint: 'Think about responsiveness when typing or moving a mouse while a video exports.',
        answer: 'Round Robin gives every ready app regular short time slices, guaranteeing instant UI responsiveness and zero starvation, whereas SJF can starve long tasks indefinitely.',
      },
      {
        id: 'cs-os-q4',
        difficulty: 'Exam',
        prompt: 'Explain what **Thrashing** is in Virtual Memory and how adding physical RAM or shrinking working sets stops it.',
        hint: 'Compare time spent paging to disk vs executing CPU instructions.',
        answer: 'Thrashing occurs when active processes need more memory pages than physical RAM frames available: the OS continuously swaps pages in and out of slow SSD/HDD (`page faults`), collapsing CPU utilization toward zero. Adding RAM or reducing concurrent heavy apps restores the active working set into DRAM.',
      },
    ],
    quickRecap: [
      'Kernels manage processes, memory protection, I/O drivers, and syscalls.',
      'Threads share process memory; processes stay strictly isolated via virtual memory.',
      'Round Robin balances fairness and UI responsiveness; SJF minimizes wait time.',
      'Break any one of the 4 Coffman conditions to prevent deadlocks.',
      'Paging maps virtual pages to physical frames via TLB-cached Page Tables.',
    ],
  },

  'cs-v-databases': {
    topicId: 'cs-v-databases',
    overview:
      'Apps come and go, but clean structured data lasts for decades. Databases solve the chaos of duplicate spreadsheets by modeling entities clearly (ER diagrams), eliminating update anomalies via Normalization (1NF -> 2NF -> 3NF), querying fast with SQL joins and B-Tree indexes, and guaranteeing reliable transactions (ACID) alongside modern NoSQL options.',
    sections: [
      {
        heading: '1. File-Based Pitfalls & Relational Keys',
        explanation:
          'Storing school marks in separate CSV spreadsheets creates duplicate student addresses, conflicting edits (**update anomalies**), and missing security. **Relational Databases (RDBMS)** organize tables around strict keys:\n- **Primary Key (`PK`):** Uniquely identifies every row (`student_id`), never `NULL`.\n- **Foreign Key (`FK`):** Links cleanly to a `PK` in another table, enforcing **Referential Integrity** (you cannot record a grade for a nonexistent student!).',
      },
      {
        heading: '2. Normalization: 1NF -> 2NF -> 3NF',
        explanation:
          'Normalization removes redundancy step-by-step:\n- **1NF (First Normal Form):** Atomic cells only (no comma-separated lists like `"Math, Physics"` in one cell) + a Primary Key.\n- **2NF (Second Normal Form):** Already 1NF, plus **no partial dependencies**—every non-key column must depend on the *entire* composite primary key (e.g., move `student_name` out of `(student_id, course_id)`!).\n- **3NF (Third Normal Form):** Already 2NF, plus **no transitive dependencies**—non-key attributes cannot depend on other non-key attributes (`dept_head` depends on `dept_id`, not directly on `student_id`).',
        keyIdea: 'Key mantra for 3NF: "Every non-key column depends on the key, the whole key (2NF), and nothing but the key (3NF)."',
      },
      {
        heading: '3. Essential SQL Queries (`SELECT`, `JOIN`, `GROUP BY`)',
        explanation:
          'SQL lets you ask declarative questions without writing manual loops:\n- `SELECT ... FROM ... WHERE ...` filters rows.\n- `INNER JOIN` connects matching `PK = FK` rows across normalized tables.\n- `GROUP BY` + aggregates (`COUNT, AVG, SUM, MAX`) summarise groups, filtered further with `HAVING`.\n- `INSERT`, `UPDATE`, `DELETE` always need a careful `WHERE` clause!',
        codeSnippet: 'SELECT s.name, AVG(e.score) AS mean\nFROM students s\nJOIN enrollments e ON s.id = e.student_id\nGROUP BY s.id, s.name\nHAVING AVG(e.score) >= 80;',
      },
      {
        heading: '4. ACID Transactions & Concurrency',
        explanation:
          'When transferring TZS 50,000 from Account A to Account B, debiting A without crediting B on a power loss would destroy money! **Transactions** wrap multi-step writes under **ACID**:\n- **Atomicity:** All steps succeed together (`COMMIT`) or undo cleanly (`ROLLBACK`).\n- **Consistency:** Constraints (`balance >= 0`) always remain valid.\n- **Isolation:** Concurrent users do not read half-finished writes.\n- **Durability:** Once committed, data survives power failure.',
      },
      {
        heading: '5. Indexes & When to Use NoSQL',
        explanation:
          'Adding a **B-Tree Index** on frequently searched columns (like `email` or `student_id`) speeds up reads massively at slight write/storage cost.\n\n**NoSQL** stores (Document JSON like MongoDB, Key-Value Redis, Graph Neo4j) shine when schemas vary per item or horizontal sharding across massive unstructured feeds matters more than strict multi-table SQL joins.',
      },
    ],
    commonMistakes: [
      'Running `UPDATE` or `DELETE` without a `WHERE` filter—wiping or overwriting every single row in the table!',
      'Using `WHERE` instead of `HAVING` to filter aggregated values like `AVG(score) >= 80`.',
      'Stopping at 1NF and duplicating `teacher_phone` inside 500 attendance rows, causing inconsistent edits later.',
    ],
    workedExamples: [
      {
        id: 'cs-db-ex1',
        title: 'Normalizing a School Enrollment Table to 3NF',
        problem: 'Normalize `Results(student_id, student_name, subject_id, subject_title, teacher_name, teacher_office, mark)` to 3NF.',
        solution:
          '1. **Students(`student_id` PK, `student_name`)** — removes partial dependency on `student_id`.\n2. **Teachers(`teacher_id` PK, `teacher_name`, `teacher_office`)** — removes transitive dependency `teacher_name -> teacher_office`.\n3. **Subjects(`subject_id` PK, `subject_title`, `teacher_id` FK)**.\n4. **Enrollments(`student_id` PK/FK, `subject_id` PK/FK, `mark`)** — clean 3NF with zero duplication!',
      },
      {
        id: 'cs-db-ex2',
        title: 'Writing a Multi-Table SQL Aggregate Query',
        problem: 'Find each subject’s name and top mark from `Subjects(id, title)` and `Marks(student_id, subject_id, score)`.',
        solution:
          '```sql\nSELECT sub.title, MAX(m.score) AS top_score\nFROM Subjects sub\nINNER JOIN Marks m ON sub.id = m.subject_id\nGROUP BY sub.id, sub.title\nORDER BY top_score DESC;\n```',
      },
      {
        id: 'cs-db-ex3',
        title: 'Protecting a Mobile Money Transfer with ACID',
        problem: 'Explain how Atomicity prevents half-completed bank transfers.',
        solution:
          'Wrap `UPDATE accounts SET bal = bal - 50000 WHERE id=1;` and `UPDATE accounts SET bal = bal + 50000 WHERE id=2;` inside `BEGIN TRANSACTION ... COMMIT;`. If step 2 fails, `ROLLBACK` restores step 1 automatically.',
      },
    ],
    practiceQuestions: [
      {
        id: 'cs-db-q1',
        difficulty: 'Foundation',
        prompt: 'What is the difference between a **Primary Key** and a **Foreign Key**?',
        hint: 'Unique row ID vs cross-table link.',
        answer: 'A **Primary Key** uniquely identifies each row within its own table and cannot be `NULL`; a **Foreign Key** references a Primary Key in another (or same) table to enforce valid links between records.',
      },
      {
        id: 'cs-db-q2',
        difficulty: 'Standard',
        prompt: 'Why does `SELECT subject, COUNT(*) FROM marks WHERE COUNT(*) > 5 GROUP BY subject` fail in SQL, and how do you fix it?',
        hint: '`WHERE` runs *before* grouping; `HAVING` runs *after* grouping.',
        answer: 'Aggregate functions like `COUNT(*)` cannot appear inside `WHERE` because rows haven’t been grouped yet. Move the filter after `GROUP BY` using **`HAVING COUNT(*) > 5`**.',
      },
      {
        id: 'cs-db-q3',
        difficulty: 'Standard',
        prompt: 'Identify which normal form is violated when a non-key attribute `room_capacity` depends on another non-key attribute `room_id` inside `Classes(class_id, subject, room_id, room_capacity)`.',
        hint: 'Transitive dependency!',
        answer: 'Violates **3NF (Third Normal Form)** due to the transitive dependency `class_id -> room_id -> room_capacity`. Extract `Rooms(room_id PK, room_capacity)`.',
      },
      {
        id: 'cs-db-q4',
        difficulty: 'Exam',
        prompt: 'Compare when a school exam portal should choose an ACID SQL database vs. a NoSQL cache/store.',
        hint: 'Think structured grades/payments vs high-speed session tokens or flexible logs.',
        answer: 'Use **ACID SQL** for core student profiles, exam marks, fee ledgers, and enrollments where strict schema, referential integrity, and multi-row transactions matter. Pair with **NoSQL** (like Redis) for fast expiring login sessions, leaderboards, or unstructured clickstream logs.',
      },
    ],
    quickRecap: [
      '3NF eliminates duplicate data and update anomalies via atomic cells, full key dependency, and no transitive dependencies.',
      '`INNER JOIN` reconnects normalized tables; `GROUP BY` + `HAVING` summarise grouped stats.',
      'ACID transactions ensure multi-step writes succeed completely or roll back safely.',
      'B-Tree indexes speed up lookups; NoSQL fits flexible documents or ultra-fast key-value caches.',
    ],
  },
};
