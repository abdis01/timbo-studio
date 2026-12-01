import type { TopicStudyGuide } from './types';

export const PHY_FORM_VI_GUIDES: Record<string, TopicStudyGuide> = {
  'phy-vi-current-electricity': {
    topicId: 'phy-vi-current-electricity',
    overview:
      'Every household grid, solar inverter, and computer circuit board obeys the rules of **Current Electricity**. Moving beyond simple $V = IR$, Form VI equips you to solve multi-loop battery networks (**Kirchhoff’s Laws**), balance **Wheatstone / Metre Bridges** and **Potentiometers** with zero current draw, track exponential **$RC$ capacitor charging/discharging**, and analyse **AC phasor impedance ($RLC$ resonance)**.',
    sections: [
      {
        heading: '1. Drift Velocity, Internal Resistance & Kirchhoff’s Laws',
        explanation:
          '- **Microscopic Current:** $I = n A v_d e$ (where $n$ is charge carriers per $\\text{m}^3$, $A$ wire area, $v_d$ drift speed).\n- **Real Cell EMF ($\\mathcal{E}$) & Internal Resistance ($r$):** Terminal voltage drops under load: **$V = \\mathcal{E} - I r$** (plotting $V$ vs $I$ gives slope $-r$ and intercept $\\mathcal{E}$!). Maximum power transfers to load $R$ when **$R = r$**.\n- **Kirchhoff’s First Law (Junction / Conservation of Charge):** $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$.\n- **Kirchhoff’s Second Law (Loop / Conservation of Energy):** Around any closed loop, **$\\sum \\mathcal{E} = \\sum I R$** (or $\\sum \\Delta V = 0$).',
        formula: 'V = \\mathcal{E} - I r, \\qquad \\sum I_{\\text{in}} = \\sum I_{\\text{out}}, \\qquad \\sum \\Delta V_{\\text{loop}} = 0',
      },
      {
        heading: '2. Wheatstone / Metre Bridge & The Potentiometer',
        explanation:
          '- **Balanced Wheatstone / Metre Bridge:** Adjust jockey along a uniform $100\\,\\text{cm}$ wire until the centre galvanometer reads **zero** (**null deflection** at length $l$):\n  $$\\frac{R_1}{R_2} = \\frac{l}{100 - l}$$\n- **Potentiometer (Ideal Infinite-Resistance Voltmeter):** Matches unknown EMF $\\mathcal{E}_x$ at null balance length $l$ without drawing *any* current from $\\mathcal{E}_x$, giving true EMF $\\frac{\\mathcal{E}_1}{\\mathcal{E}_2} = \\frac{l_1}{l_2}$ and internal resistance **$r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)$**!',
        formula: '\\frac{R_x}{R_s} = \\frac{l}{100 - l}, \\qquad r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)',
        keyIdea: 'A balanced potentiometer draws ZERO current from the test cell—measuring its true open-circuit EMF $\\mathcal{E}$!',
      },
      {
        heading: '3. $RC$ Exponential Transients ($\\tau = RC$)',
        explanation:
          'Charging capacitor $C$ through resistor $R$ from supply $V_0$ builds up voltage exponentially with **Time Constant $\\tau = RC$** (seconds):\n- **Charging:** $V_C(t) = V_0\\left(1 - e^{-t/(RC)}\\right)$ (reaches $63.2\\%$ in $1\\tau$!)\n- **Discharging:** $V_C(t) = V_0\\,e^{-t/(RC)}$ (drops to $36.8\\%$ in $1\\tau$, half-life $t_{1/2} = RC\\ln 2$).',
        formula: '\\tau = RC, \\qquad V_{\\text{charge}}(t) = V_0(1 - e^{-t/\\tau}), \\qquad V_{\\text{discharge}}(t) = V_0 e^{-t/\\tau}',
      },
      {
        heading: '4. Alternating Current (AC), RMS Values & $RLC$ Impedance',
        explanation:
          'Sinusoidal mains current $I = I_0\\sin(\\omega t)$ has effective heating value **$I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}}$** and **$V_{\\text{rms}} = \\frac{V_0}{\\sqrt{2}}$** ($P_{\\text{avg}} = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi$).\n\nIn AC, inductors and capacitors create frequency-dependent **Reactance**:\n- **Inductive ($X_L = \\omega L = 2\\pi f L$):** Voltage **leads** current by $90^\\circ$.\n- **Capacitive ($X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}$):** Current **leads** voltage by $90^\\circ$ (**CIVIL**!).\n- **Series $RLC$ Impedance:** $Z = \\sqrt{R^2 + (X_L - X_C)^2}$. At **Resonance ($X_L = X_C$)**, $Z = R$ (minimum) and **$f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$**!',
        formula: 'Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\qquad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}',
      },
    ],
    commonMistakes: [
      'Forgetting the negative sign across a resistor when walking *with* current in Kirchhoff’s Loop Rule ($-IR$), or getting battery polarity backwards.',
      'Adding $R$, $X_L$, and $X_C$ arithmetically ($R + X_L + X_C$) instead of using phasor vector Pythagoras $\\sqrt{R^2 + (X_L - X_C)^2}$.',
      'Confusing peak AC voltage $V_0$ with RMS voltage $V_{\\text{rms}}$ when computing average power ($230\\,\\text{V}$ mains is RMS; peak is $325\\,\\text{V}$!).',
    ],
    workedExamples: [
      {
        id: 'phy-ce-ex1',
        title: 'Metre Bridge Unknown Resistance',
        problem: 'In a $100\\,\\text{cm}$ Metre Bridge, $R_1 = 6.0\\,\\Omega$ sits in the left gap and unknown $X$ in the right gap. Null balance occurs at $l = 40.0\\,\\text{cm}$ from the left end. Find $X$.',
        solution:
          '$\\frac{6.0}{X} = \\frac{40.0}{100 - 40.0} = \\frac{40}{60} = \\frac{2}{3} \\implies X = \\frac{3 \\times 6.0}{2} = \\mathbf{9.0\\,\\Omega}$.',
      },
      {
        id: 'phy-ce-ex2',
        title: 'Two-Loop Kirchhoff Circuit',
        problem: 'Battery $12\\,\\text{V}$ (through $2\\,\\Omega$) and battery $6\\,\\text{V}$ (through $4\\,\\Omega$) both push current upward into a shared central $6\\,\\Omega$ load resistor going down. Find the current through the $6\\,\\Omega$ resistor.',
        solution:
          '1. Let $I_1$ come from $12\\,\\text{V}$ branch, $I_2$ from $6\\,\\text{V}$ branch, so centre current $I_3 = I_1 + I_2$.\n2. Left loop: $12 - 2I_1 - 6(I_1 + I_2) = 0 \\implies 8I_1 + 6I_2 = 12$.\n3. Right loop: $6 - 4I_2 - 6(I_1 + I_2) = 0 \\implies 6I_1 + 10I_2 = 6$.\n4. Solve simultaneously: multiply left by $3$ ($24I_1 + 18I_2 = 36$), right by $4$ ($24I_1 + 40I_2 = 24$), subtract $\\implies 22I_2 = -12 \\implies I_2 = -\\frac{6}{11}\\,\\text{A}$ (charging!).\n5. Then $8I_1 = 12 - 6(-6/11) = \\frac{168}{11} \\implies I_1 = \\frac{21}{11}\\,\\text{A}$. Centre current $I_3 = \\frac{21 - 6}{11} = \\frac{15}{11} \\approx \\mathbf{1.36\\text{ A}}$.',
      },
      {
        id: 'phy-ce-ex3',
        title: 'Series $RLC$ Impedance & Resonance Frequency',
        problem: 'A series circuit has $R = 30\\,\\Omega$, $L = 0.20\\,\\text{H}$, $C = 50\\,\\mu\\text{F}$ driven at $f = 50\\,\\text{Hz}$ ($V_{\\text{rms}} = 100\\,\\text{V}$). Find $Z$, $I_{\\text{rms}}$, and resonant frequency $f_0$.',
        solution:
          '1. $\\omega = 2\\pi(50) = 100\\pi \\approx 314.16\\,\\text{rad/s}$.\n2. $X_L = 314.16(0.20) = 62.83\\,\\Omega$; $X_C = \\frac{1}{314.16(50\\times 10^{-6})} = 63.66\\,\\Omega$.\n3. $Z = \\sqrt{30^2 + (62.83 - 63.66)^2} = \\sqrt{900 + 0.69} \\approx \\mathbf{30.01\\,\\Omega}$ (very close to resonance!).\n4. $I_{\\text{rms}} = \\frac{100}{30.01} \\approx \\mathbf{3.33\\text{ A}}$. Resonance $f_0 = \\frac{1}{2\\pi\\sqrt{0.20 \\times 50\\times 10^{-6}}} \\approx \\mathbf{50.3\\text{ Hz}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-ce-q1',
        difficulty: 'Foundation',
        prompt: 'A $12.0\\,\\text{V}$ car battery with internal resistance $r = 0.05\\,\\Omega$ delivers $80\\,\\text{A}$ to the starter motor. What is the terminal voltage during cranking?',
        hint: 'Use $V = \\mathcal{E} - Ir$.',
        answer: '$V = 12.0 - 80(0.05) = 12.0 - 4.0 = \\mathbf{8.0\\text{ V}}$.',
      },
      {
        id: 'phy-ce-q2',
        difficulty: 'Standard',
        prompt: 'A potentiometer balances an open-circuit cell at $l_1 = 75.0\\,\\text{cm}$. When a $10.0\\,\\Omega$ resistor is connected across the cell, the balance length drops to $l_2 = 60.0\\,\\text{cm}$. Find the cell’s internal resistance $r$.',
        hint: 'Apply $r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)$.',
        answer: '$r = 10.0\\left(\\frac{75.0 - 60.0}{60.0}\\right) = 10.0\\left(\\frac{15}{60}\\right) = \\mathbf{2.5\\,\\Omega}$.',
      },
      {
        id: 'phy-ce-q3',
        difficulty: 'Standard',
        prompt: 'A $200\\,\\mu\\text{F}$ capacitor charged to $12\\,\\text{V}$ discharges through a $50\\,\\text{k}\\Omega$ resistor. How long does it take to drop to $3.0\\,\\text{V}$?',
        hint: 'Find $\\tau = RC$ first, then solve $3 = 12 e^{-t/\\tau}$.',
        answer: '$\\tau = (50\\times 10^3)(200\\times 10^{-6}) = 10\\,\\text{s}$. Solving $e^{-t/10} = 0.25 \\implies t = 10\\ln 4 \\approx \\mathbf{13.86\\text{ s}}$.',
      },
      {
        id: 'phy-ce-q4',
        difficulty: 'Exam',
        prompt: 'An AC source $V_{\\text{rms}} = 120\\,\\text{V}$ drives a series $R = 40\\,\\Omega$ and $L$ coil with $X_L = 30\\,\\Omega$. Calculate impedance $Z$, current $I_{\\text{rms}}$, phase angle $\\phi$, and true average power $P$ dissipated.',
        hint: 'Only the resistor dissipates real power: $P = I_{\\text{rms}}^2 R = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi$.',
        answer: '$Z = \\sqrt{40^2 + 30^2} = \\mathbf{50\\,\\Omega}$. $I_{\\text{rms}} = 120/50 = \\mathbf{2.4\\text{ A}}$. Phase $\\tan\\phi = 30/40 \\implies \\phi = \\mathbf{36.9^\\circ}$ (voltage leads). Power $P = (2.4)^2(40) = \\mathbf{230.4\\text{ W}}$.',
      },
    ],
    quickRecap: [
      'Kirchhoff’s Laws: $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$ at junctions, $\\sum \\Delta V = 0$ around closed loops.',
      'Potentiometer null balance measures true EMF without drawing current ($r = R(l_1 - l_2)/l_2$).',
      'RC capacitor step response obeys $\\tau = RC$ exponential curves.',
      'AC impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2}$ hits minimum $R$ at resonance $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$.',
    ],
  },

  'phy-vi-electromagnetism': {
    topicId: 'phy-vi-electromagnetism',
    overview:
      'Electricity and Magnetism are two halves of one unified force (**Electromagnetism**)—spinning electric generators, driving electric motors, stepping grid voltages in transformers, steering particle beams in mass spectrometers, and carrying radio/Wi-Fi/light across empty space as **Electromagnetic Waves**.\n\nMaster Lorentz force, Biot–Savart & Ampère’s laws, Faraday–Lenz induction, transformers, and Maxwell’s EM waves.',
    sections: [
      {
        heading: '1. Magnetic Forces on Moving Charges & Wires',
        explanation:
          'A magnetic field $\\mathbf{B}$ (Tesla, $\\text{T}$) pushes **moving** charges at right angles to both velocity and $\\mathbf{B}$:\n- **Lorentz Magnetic Force:** $F = q v B\\sin\\theta$ (direction via Right-Hand Rule; does **zero work** since $F \\perp v$, bending paths into circles of radius **$r = \\frac{mv}{qB}$**!).\n- **Force on a Current Wire:** $F = B I L\\sin\\theta$ (Fleming’s Left-Hand Motor Rule).\n- **Parallel Current Wires:** Force per unit length $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$ (**same direction attracts**, opposite repels!).',
        formula: 'F = qvB\\sin\\theta, \\qquad r = \\frac{mv}{qB}, \\qquad F_{\\text{wire}} = B I L\\sin\\theta',
      },
      {
        heading: '2. Creating Magnetic Fields: Biot–Savart & Ampère’s Laws',
        explanation:
          'Electric currents generate magnetic loops:\n- **Long Straight Wire:** $B = \\frac{\\mu_0 I}{2\\pi r}$ (Right-Hand Grip Rule).\n- **Centre of Circular Coil ($N$ turns, radius $R$):** $B = \\frac{\\mu_0 N I}{2R}$.\n- **Inside Long Solenoid ($n = N/L$ turns per metre):** Uniform field **$B = \\mu_0 n I$**.',
        formula: 'B_{\\text{wire}} = \\frac{\\mu_0 I}{2\\pi r}, \\qquad B_{\\text{solenoid}} = \\mu_0 n I',
      },
      {
        heading: '3. Faraday’s & Lenz’s Laws, Inductance & Transformers',
        explanation:
          'Changing magnetic flux $\\Phi_B = B A\\cos\\theta$ (Webers, $\\text{Wb}$) induces an EMF:\n$$\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$$\n**Lenz’s Law** (the minus sign!) guarantees induced current **ALWAYS opposes the flux change causing it** (conservation of energy!).\n- **Motional EMF on moving rod:** $\\mathcal{E} = B L v$.\n- **Self-Inductance ($L$):** $\\mathcal{E} = -L\\frac{dI}{dt}$; stored magnetic energy $U = \\frac{1}{2}L I^2$.\n- **Ideal Transformer:** $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}$ (step up voltage to lower $I$ and slash $I^2 R$ grid power line heat!).',
        formula: '\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}, \\qquad \\frac{V_s}{V_p} = \\frac{N_s}{N_p}',
        keyIdea: 'A transformer ONLY works on **Alternating Current (AC)** because DC produces zero flux change $d\\Phi_B/dt = 0$!',
      },
      {
        heading: '4. Maxwell’s Equations & Electromagnetic Waves',
        explanation:
          'James Clerk Maxwell showed that a changing $\\mathbf{B}$ creates $\\mathbf{E}$ and a changing $\\mathbf{E}$ creates $\\mathbf{B}$, propelling self-sustaining transverse **Electromagnetic Waves** through vacuum at exact speed:\n$$c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3.00 \\times 10^8\\,\\text{m/s}$$\nAll EM radiation—from radio ($\\text{km}$), microwaves, IR, visible ($400\\text{–}700\\,\\text{nm}$), UV, X-rays to gamma rays—travels at $c$ in vacuum and obeys $c = f\\lambda$.',
      },
    ],
    commonMistakes: [
      'Thinking a stationary charge experiences a magnetic force ($v = 0 \\implies F_B = 0$), or thinking a steady DC magnetic flux induces transformer EMF.',
      'Forgetting the factor of $N$ (number of coil turns) in $\\mathcal{E} = -N\\Delta\\Phi/\\Delta t$.',
      'Using $\\theta$ between the field $\\mathbf{B}$ and the *plane* of the coil inside $\\Phi = B A\\cos\\theta$—$\\theta$ is the angle between $\\mathbf{B}$ and the **area normal**!',
    ],
    workedExamples: [
      {
        id: 'phy-em-ex1',
        title: 'Cyclotron Radius & Frequency of a Proton in a $\\mathbf{B}$-Field',
        problem: 'A proton ($m = 1.67\\times 10^{-27}\\,\\text{kg}, q = 1.60\\times 10^{-19}\\,\\text{C}$) enters a $0.50\\,\\text{T}$ perpendicular field at $2.0\\times 10^6\\,\\text{m/s}$. Find its circular radius $r$.',
        solution:
          '$r = \\frac{mv}{qB} = \\frac{(1.67\\times 10^{-27})(2.0\\times 10^6)}{(1.60\\times 10^{-19})(0.50)} = \\mathbf{0.0418\\text{ m} = 4.18\\text{ cm}}$.',
      },
      {
        id: 'phy-em-ex2',
        title: 'Faraday Induced EMF in a Flipping Coil',
        problem: 'A $200$-turn square coil ($0.10\\,\\text{m} \\times 0.10\\,\\text{m}$) sits perpendicular to $B = 0.40\\,\\text{T}$ and flips $180^\\circ$ in $0.050\\,\\text{s}$. Find average induced EMF.',
        solution:
          '1. Area $A = 0.010\\,\\text{m}^2$. Flux flips from $+BA$ to $-BA$, so $|\\Delta\\Phi| = 2 B A = 2(0.40)(0.010) = 0.0080\\,\\text{Wb}$.\n2. $|\\mathcal{E}| = N\\frac{|\\Delta\\Phi|}{\\Delta t} = 200\\left(\\frac{0.0080}{0.050}\\right) = \\mathbf{32\\text{ V}}$.',
      },
      {
        id: 'phy-em-ex3',
        title: 'Why High Voltage Slashes Grid Transmission Heat Loss',
        problem: 'A generator sends $100\\,\\text{kW}$ down a $2.0\\,\\Omega$ cable. Compare cable heat loss $I^2 R$ at $1\\,\\text{kV}$ vs stepping up to $20\\,\\text{kV}$.',
        solution:
          '1. At $1\\,\\text{kV}$: $I = \\frac{100{,}000}{1000} = 100\\,\\text{A} \\implies P_{\\text{loss}} = 100^2(2.0) = \\mathbf{20{,}000\\text{ W}}$ ($20\\%$ wasted!).\n2. At $20\\,\\text{kV}$: $I = \\frac{100{,}000}{20{,}000} = 5\\,\\text{A} \\implies P_{\\text{loss}} = 5^2(2.0) = \\mathbf{50\\text{ W}}$ ($0.05\\%$ loss—$400\\times$ cleaner!).',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-em-q1',
        difficulty: 'Foundation',
        prompt: 'A $0.40\\,\\text{m}$ wire carrying $5.0\\,\\text{A}$ sits at $30^\\circ$ to a uniform $0.80\\,\\text{T}$ magnetic field. Find the magnetic force on the wire.',
        hint: 'Apply $F = BIL\\sin\\theta$.',
        answer: '$F = (0.80)(5.0)(0.40)\\sin 30^\\circ = 1.60(0.5) = \\mathbf{0.80\\text{ N}}$.',
      },
      {
        id: 'phy-em-q2',
        difficulty: 'Standard',
        prompt: 'A long solenoid of length $0.50\\,\\text{m}$ has $1000$ turns carrying $3.0\\,\\text{A}$. Calculate the magnetic flux density $B$ inside its core ($\\mu_0 = 4\\pi\\times 10^{-7}$).',
        hint: 'Compute turn density $n = N/L$, then $B = \\mu_0 n I$.',
        answer: '$n = 1000/0.50 = 2000\\,\\text{m}^{-1}$; $B = (4\\pi\\times 10^{-7})(2000)(3.0) = \\mathbf{7.54\\times 10^{-3}\\text{ T} = 7.54\\text{ mT}}$.',
      },
      {
        id: 'phy-em-q3',
        difficulty: 'Standard',
        prompt: 'An airplane with $40\\,\\text{m}$ wingspan flies level at $250\\,\\text{m/s}$ where Earth’s vertical magnetic field is $5.0\\times 10^{-5}\\,\\text{T}$. Calculate the motional EMF between wingtips.',
        hint: 'Apply $\\mathcal{E} = B L v$.',
        answer: '$\\mathcal{E} = (5.0\\times 10^{-5})(40)(250) = \\mathbf{0.50\\text{ V}}$.',
      },
      {
        id: 'phy-em-q4',
        difficulty: 'Exam',
        prompt: 'A $90\\%$ efficient step-down transformer steps $240\\,\\text{V}$ down to $12\\,\\text{V}$ to power a $36\\,\\text{W}$ lamp. Find the secondary current and primary current.',
        hint: 'Output power $P_s = 36\\,\\text{W}$; input power $P_p = P_s / 0.90$.',
        answer: '$I_s = \\frac{36}{12} = \\mathbf{3.0\\text{ A}}$. Input power $P_p = \\frac{36}{0.90} = 40\\,\\text{W} \\implies I_p = \\frac{40}{240} \\approx \\mathbf{0.167\\text{ A}}$.',
      },
    ],
    quickRecap: [
      'Magnetic force $F = qvB\\sin\\theta$ acts perpendicular to motion, curving charges into $r = mv/(qB)$.',
      'Solenoid field $B = \\mu_0 n I$; long straight wire $B = \\mu_0 I/(2\\pi r)$.',
      'Faraday–Lenz $\\mathcal{E} = -N\\,d\\Phi/dt$: induced currents always oppose the change in flux.',
      'High-voltage AC transformers slash $I^2R$ grid transmission losses.',
    ],
  },

  'phy-vi-electronics': {
    topicId: 'phy-vi-electronics',
    overview:
      'Electronics puts physics to work amplifying faint signals, converting AC mains into smooth phone-charger DC, switching heavy motors with tiny microchips, and transmitting voices across satellites. Here you connect **Band Theory & $p$-$n$ Diodes**, **Bipolar Junction Transistors (BJTs)**, **Operational Amplifiers (Op-Amps)**, **Digital Logic Gates**, and **AM/FM/Satellite Telecommunications**.',
    sections: [
      {
        heading: '1. Band Theory, Rectifier Diodes & Smoothing',
        explanation:
          'A **silicon $p$-$n$ diode** conducts forward above $\\sim 0.7\\,\\text{V}$ and blocks reverse current:\n- **Half-Wave Rectifier (1 diode):** Passes only positive half-cycles.\n- **Full-Wave Bridge Rectifier (4 diodes):** Flips negative half-cycles upright so every half-cycle charges the load! Adding a parallel **smoothing capacitor** fills the dips into near-flat DC.',
      },
      {
        heading: '2. Bipolar Junction Transistors (NPN / PNP)',
        explanation:
          'An **NPN transistor** has three legs: **Emitter (E)**, thin lightly-doped **Base (B)**, and **Collector (C)**. A tiny base current $I_B$ controls a huge collector current $I_C$:\n$$I_E = I_B + I_C, \\qquad \\beta = \\frac{I_C}{I_B} \\quad (\\text{Current gain } \\sim 50\\text{–}300)$$\n- **As an Amplifier (Active region):** Small input $\\Delta V_B$ swings large $V_{CE}$ across load $R_C$.\n- **As a Digital Switch:** $I_B = 0$ (**Cut-off / OFF**); large $I_B$ drives $V_{CE} \\approx 0$ (**Saturation / ON**).',
        formula: 'I_E = I_B + I_C, \\qquad \\beta = \\frac{I_C}{I_B}',
      },
      {
        heading: '3. Operational Amplifiers (Op-Amps)',
        explanation:
          'An ideal Op-Amp with **negative feedback** obeys two **Golden Rules**: (1) **Zero current** enters the `+` and `-` inputs ($R_{\\text{in}} \\to \\infty$), and (2) Feedback forces **$V_+ \\approx V_-$** (**Virtual Earth** when `+` is grounded!):\n- **Inverting Amplifier:** $A_v = \\frac{V_{\\text{out}}}{V_{\\text{in}}} = -\\frac{R_f}{R_{\\text{in}}}$\n- **Non-Inverting Amplifier:** $A_v = 1 + \\frac{R_f}{R_1}$',
        formula: 'A_{\\text{inv}} = -\\frac{R_f}{R_{\\text{in}}}, \\qquad A_{\\text{non-inv}} = 1 + \\frac{R_f}{R_1}',
        keyIdea: 'In an inverting op-amp, the `-` pin is held at $0\\,\\text{V}$ (**Virtual Earth**), so current $I = V_{\\text{in}}/R_{\\text{in}}$ flows straight through $R_f$!',
      },
      {
        heading: '4. Logic Gates & Telecommunication Links',
        explanation:
          'Digital chips use saturation/cut-off transistors to implement **AND, OR, NOT, NAND, NOR, XOR** (open our **Logic Gates & Adders Studio**!). **NAND** and **NOR** are **universal gates**—you can build *any* circuit from them.\n\nFor long-distance **Telecommunications**: high-frequency carrier waves carry voice/data via **AM** (amplitude varies; bounces off ionosphere) or **FM** (frequency varies; static-free high quality), while **Geostationary Satellites** ($35{,}786\\,\\text{km}$ above the equator, $24\\,\\text{h}$ period) relay signals across whole continents.',
      },
    ],
    commonMistakes: [
      'Forgetting the `+ 1` on a Non-Inverting Op-Amp gain ($1 + R_f/R_1$, never negative and always $\\ge 1$).',
      'Assuming Op-Amp output can exceed its power supply rails (e.g. predicting $+18\\,\\text{V}$ out of a $\\pm 12\\,\\text{V}$ supply—it **saturates** at $\\pm 12\\,\\text{V}$!).',
      'Mixing up transistor emitter vs collector currents: **Emitter** always carries the sum $I_B + I_C$.',
    ],
    workedExamples: [
      {
        id: 'phy-el-ex1',
        title: 'NPN Transistor Current Gain & Collector Voltage',
        problem: 'An NPN transistor ($\\beta = 100$) has base current $I_B = 40\\,\\mu\\text{A}$, collector resistor $R_C = 1.5\\,\\text{k}\\Omega$, and $V_{CC} = 10\\,\\text{V}$. Find $I_C$, $I_E$, and output voltage $V_{CE}$.',
        solution:
          '1. $I_C = \\beta I_B = 100(40\\,\\mu\\text{A}) = \\mathbf{4.0\\text{ mA}}$.\n2. $I_E = I_B + I_C = 0.04 + 4.0 = \\mathbf{4.04\\text{ mA}}$.\n3. $V_{CE} = V_{CC} - I_C R_C = 10 - (0.004)(1500) = 10 - 6 = \\mathbf{4.0\\text{ V}}$.',
      },
      {
        id: 'phy-el-ex2',
        title: 'Inverting vs Non-Inverting Op-Amp Output',
        problem: 'An op-amp ($\\pm 15\\,\\text{V}$ rails) has $R_{\\text{in}} = 2.0\\,\\text{k}\\Omega$ and feedback $R_f = 20\\,\\text{k}\\Omega$. Find $V_{\\text{out}}$ when $V_{\\text{in}} = +0.50\\,\\text{V}$ in (a) inverting mode and (b) non-inverting mode.',
        solution:
          '(a) Inverting: $A_v = -\\frac{20}{2.0} = -10 \\implies V_{\\text{out}} = -10(0.50) = \\mathbf{-5.0\\text{ V}}$.\n(b) Non-inverting: $A_v = 1 + \\frac{20}{2.0} = +11 \\implies V_{\\text{out}} = +11(0.50) = \\mathbf{+5.5\\text{ V}}$.',
      },
      {
        id: 'phy-el-ex3',
        title: 'Bandwidth of an AM Broadcast Signal',
        problem: 'An AM radio station on $800\\,\\text{kHz}$ broadcasts music frequencies up to $5\\,\\text{kHz}$. State the upper sideband, lower sideband, and total channel bandwidth.',
        solution:
          'Lower sideband $= 800 - 5 = 795\\,\\text{kHz}$; Upper sideband $= 800 + 5 = 805\\,\\text{kHz}$.\nTotal Bandwidth $= 2 f_m = \\mathbf{10\\text{ kHz}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-el-q1',
        difficulty: 'Foundation',
        prompt: 'A full-wave bridge rectifier fed by a $50\\,\\text{Hz}$ AC transformer outputs pulsating DC. What is the ripple frequency before smoothing?',
        hint: 'Both positive and negative AC halves produce positive pulses in one $50\\,\\text{Hz}$ period.',
        answer: 'Every AC cycle produces **two** positive pulses, so ripple frequency $= 2 \\times 50 = \\mathbf{100\\text{ Hz}}$.',
      },
      {
        id: 'phy-el-q2',
        difficulty: 'Standard',
        prompt: 'Design an inverting op-amp using $R_{\\text{in}} = 10\\,\\text{k}\\Omega$ that gives gain $-6$. If the supply rails are $\\pm 9\\,\\text{V}$, what happens when $V_{\\text{in}} = +2.0\\,\\text{V}$?',
        hint: 'Check $A_v V_{\\text{in}}$ against the supply rail limit.',
        answer: 'Choose $R_f = 6 \\times 10\\,\\text{k}\\Omega = \\mathbf{60\\text{ k}\\Omega}$. Ideally $-6(2.0) = -12\\,\\text{V}$, which exceeds the $-9\\,\\text{V}$ rail, so the op-amp **clips/saturates at $-9\\,\\text{V}$**!',
      },
      {
        id: 'phy-el-q3',
        difficulty: 'Standard',
        prompt: 'If a single-stage transistor has $I_E = 5.05\\,\\text{mA}$ and $I_B = 50\\,\\mu\\text{A}$, calculate $I_C$ and current gain $\\beta$.',
        hint: 'Convert $50\\,\\mu\\text{A} = 0.05\\,\\text{mA}$ and subtract from $I_E$.',
        answer: '$I_C = 5.05 - 0.05 = \\mathbf{5.00\\text{ mA}}$; $\\beta = \\frac{5.00}{0.05} = \\mathbf{100}$.',
      },
      {
        id: 'phy-el-q4',
        difficulty: 'Exam',
        prompt: 'Write the truth table for a 2-input **NAND** gate with its output wired directly into both inputs of a second **NAND** gate. Which single standard gate does this 2-gate circuit behave like?',
        hint: 'Wiring both inputs of a NAND gate together turns it into a NOT gate!',
        answer: 'First gate gives $\\overline{A\\cdot B}$; second NAND-as-NOT inverts it back to $\\overline{\\overline{A\\cdot B}} = \\mathbf{A\\cdot B}$—making an **AND gate** (`0, 0, 0, 1`)!',
      },
    ],
    quickRecap: [
      'Full-wave bridge rectifiers flip both AC halves; smoothing capacitors reduce ripple.',
      'Transistors obey $I_E = I_B + I_C$ and $I_C = \\beta I_B$.',
      'Op-Amps with negative feedback obey Virtual Earth ($V_+ \\approx V_-$) and saturate at supply rails.',
      'FM resists amplitude noise better than AM; geostationary satellites orbit at $24\\,\\text{h}$ period.',
    ],
  },

  'phy-vi-atomic': {
    topicId: 'phy-vi-atomic',
    overview:
      'Step inside the atom and its tiny nucleus: why glowing neon tubes emit razor-sharp colours (**Bohr Energy Levels**), how light knocks electrons off metal solar sensors (**Photoelectric Effect**), how hospital **X-rays** and **LASERs** work, and why splitting Uranium or fusing Hydrogen unleashes millions of times more energy per kilogram than coal (**Nuclear Binding Energy & Radioactivity**).',
    sections: [
      {
        heading: '1. Photoelectric Effect & Bohr Atomic Spectra',
        explanation:
          'Einstein showed that light comes in energy packets (**Photons**) of energy **$E = h f = \\frac{hc}{\\lambda}$** ($1\\,\\text{eV} = 1.602 \\times 10^{-19}\\,\\text{J}$). Knocking an electron out of a metal with work function $\\Phi$ obeys:\n$$h f = \\Phi + K_{\\max} = h f_0 + e V_s$$\nInside a **Hydrogen atom**, electrons occupy discrete energy levels **$E_n = -\\frac{13.6}{n^2}\\,\\text{eV}$** and emit/absorb exact photons when jumping between levels ($\\Delta E = E_i - E_f = hf$).',
        formula: 'h f = \\Phi + K_{\\max}, \\qquad E_n = -\\frac{13.6}{n^2}\\text{ eV}',
        keyIdea: 'In the photoelectric effect, increasing light *brightness* emits MORE electrons per second—only increasing *frequency $f$* boosts each electron’s kinetic energy $K_{\\max}$!',
      },
      {
        heading: '2. X-Rays & LASER Stimulated Emission',
        explanation:
          '- **X-Rays:** Fast electrons accelerated across high voltage $V$ smash into a tungsten target, producing continuous **Bremsstrahlung** down to a hard **minimum cutoff wavelength**:\n  $$\\lambda_{\\min} = \\frac{h c}{e V}$$\n  plus sharp characteristic peaks ($K_\\alpha, K_\\beta$) from inner-shell drops.\n- **LASER (Light Amplification by Stimulated Emission of Radiation):** Pumping atoms creates **Population Inversion** inside a metastable state; passing photons trigger identical-phase, monochromatic, razor-narrow coherent emission.',
        formula: '\\lambda_{\\min} = \\frac{h c}{e V}',
      },
      {
        heading: '3. Nuclear Binding Energy, Radioactivity, Fission & Fusion',
        explanation:
          'A nucleus weighs slightly *less* than its separate protons and neutrons (**Mass Defect $\\Delta m$**)—that missing mass is **Binding Energy** ($E_B = \\Delta m\\,c^2$, or $1\\,\\text{u} \\approx 931.5\\,\\text{MeV}$). Iron-56 sits at the peak of binding energy per nucleon: **Fission** splits heavy Uranium-$235$ upward toward Iron; **Fusion** merges light Hydrogen isotopes upward toward Helium, releasing huge energy!\n\nUnstable nuclei undergo **$\\alpha$ ($^4_2\\text{He}$), $\\beta^-$ ($e^-$), $\\beta^+$ ($e^+$), or $\\gamma$** decay obeying exponential law:\n$$N(t) = N_0 e^{-\\lambda t}, \\qquad A = \\lambda N, \\qquad t_{1/2} = \\frac{\\ln 2}{\\lambda}$$',
        formula: 'N(t) = N_0 e^{-\\lambda t} = N_0\\left(\\frac{1}{2}\\right)^{t/t_{1/2}}, \\qquad t_{1/2} = \\frac{\\ln 2}{\\lambda}',
      },
    ],
    commonMistakes: [
      'Mixing up Joules and electron-volts ($\\text{eV}$) inside $hf = \\Phi + K_{\\max}$—always convert $\\text{eV}$ to Joules ($\\times 1.602\\times 10^{-19}$) before dividing by $h$!',
      'Using $\\beta^-$ decay mass number wrong: $\\beta^-$ changes atomic number $Z \\to Z + 1$ while mass number $A$ stays **unchanged**.',
      'Thinking a sample drops to zero activity after two half-lives ($2 t_{1/2}$ leaves **$25\\%$**, NOT $0\\%$!).',
    ],
    workedExamples: [
      {
        id: 'phy-atm-ex1',
        title: 'Photoelectric Stopping Potential',
        problem: 'UV light of wavelength $250\\,\\text{nm}$ ($hf \\approx 4.96\\,\\text{eV}$) shines on zinc ($\\Phi = 4.30\\,\\text{eV}$). Find $K_{\\max}$ and the stopping potential $V_s$.',
        solution:
          '$K_{\\max} = hf - \\Phi = 4.96 - 4.30 = \\mathbf{0.66\\text{ eV}}$.\nSince $K_{\\max} = e V_s$, the stopping potential is simply **$V_s = 0.66\\text{ V}$**!',
      },
      {
        id: 'phy-atm-ex2',
        title: 'Minimum X-Ray Wavelength at $50\\,\\text{kV}$',
        problem: 'Calculate $\\lambda_{\\min}$ emitted by a hospital X-ray tube operating at $50\\,\\text{kV}$.',
        solution:
          '$\\lambda_{\\min} = \\frac{hc}{eV} = \\frac{(6.626\\times 10^{-34})(3.00\\times 10^8)}{(1.602\\times 10^{-19})(50{,}000)} \\approx \\mathbf{2.48 \\times 10^{-11}\\text{ m} = 0.0248\\text{ nm}}$.',
      },
      {
        id: 'phy-atm-ex3',
        title: 'Radioactive Half-Life & Activity Decay',
        problem: 'A Cobalt-60 source ($t_{1/2} = 5.27\\text{ years}$) starts with activity $800\\,\\text{Bq}$. Find its activity after $15.81\\text{ years}$.',
        solution:
          'Number of half-lives $n = \\frac{15.81}{5.27} = 3$.\n$A = 800\\left(\\frac{1}{2}\\right)^3 = \\frac{800}{8} = \\mathbf{100\\text{ Bq}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-atm-q1',
        difficulty: 'Foundation',
        prompt: 'Compute the photon energy (in $\\text{eV}$) emitted when a Hydrogen electron drops from $n = 3$ ($-1.51\\,\\text{eV}$) to $n = 2$ ($-3.40\\,\\text{eV}$).',
        hint: 'Subtract $E_3 - E_2$.',
        answer: '$\\Delta E = -1.51 - (-3.40) = \\mathbf{1.89\\text{ eV}}$ (the famous red $656\\,\\text{nm}$ Balmer line!).',
      },
      {
        id: 'phy-atm-q2',
        difficulty: 'Standard',
        prompt: 'Balance the nuclear alpha-decay equation for Radium-226: $^{226}_{88}\\text{Ra} \\to {}^{A}_{Z}\\text{Rn} + {}^{4}_{2}\\text{He}$.',
        hint: 'Conserve top mass number $A$ and bottom atomic number $Z$.',
        answer: '$A = 226 - 4 = \\mathbf{222}$, $Z = 88 - 2 = \\mathbf{86}$ ($^{222}_{86}\\text{Rn}$).',
      },
      {
        id: 'phy-atm-q3',
        difficulty: 'Standard',
        prompt: 'What decay constant $\\lambda$ (in $\\text{s}^{-1}$) corresponds to a medical isotope Technetium-99m with half-life $t_{1/2} = 6.0\\,\\text{hours}$?',
        hint: 'Convert $6.0\\,\\text{h}$ to seconds and use $\\lambda = \\ln 2 / t_{1/2}$.',
        answer: '$t_{1/2} = 6.0 \\times 3600 = 21{,}600\\,\\text{s}$; $\\lambda = \\frac{0.6931}{21{,}600} \\approx \\mathbf{3.21 \\times 10^{-5}\\text{ s}^{-1}}$.',
      },
      {
        id: 'phy-atm-q4',
        difficulty: 'Exam',
        prompt: 'Why is **population inversion** essential in a LASER, and why can’t a simple 2-energy-level atom easily achieve it?',
        hint: 'Compare rates of upward absorption vs downward stimulated emission when $N_2$ tries to pass $N_1$.',
        answer: 'Population inversion ($N_2 > N_1$) ensures passing photons trigger more **stimulated emission** than upward absorption (net optical amplification). In a 2-level system, once $N_2 = N_1$, pumping stimulates downward emission just as fast as upward excitation (max 50%), so 3- or 4-level systems with a long-lived **metastable state** are needed!',
      },
    ],
    quickRecap: [
      'Photoelectric equation $hf = \\Phi + K_{\\max}$ proved light carries quantized $hf$ photons.',
      'Bohr spectral lines obey $hf = E_{\\text{upper}} - E_{\\text{lower}}$; X-ray cutoff $\\lambda_{\\min} = hc/(eV)$.',
      'Binding energy $E_B = \\Delta m\\,c^2$ drives both heavy fission and light fusion.',
      'Radioactive decay obeys $N(t) = N_0 e^{-\\lambda t}$ with $t_{1/2} = \\ln 2 / \\lambda$.',
    ],
  },

  'phy-vi-energy': {
    topicId: 'phy-vi-energy',
    overview:
      'Powering East Africa’s cities, rural microgrids, and clean industries relies on converting primary natural resources into electricity cleanly and efficiently. Form VI Energy Physics quantifies **Solar Radiation & Photovoltaics**, **Wind Turbine Aerodynamics**, **Hydropower Plants**, and **Thermal/Nuclear Reactors**, highlighting the physical ceilings (like the Betz limit!) and trade-offs of each technology.',
    sections: [
      {
        heading: '1. Solar Radiation, Solar Constant & Photovoltaic Cells',
        explanation:
          'Outside Earth’s atmosphere, sunlight delivers the **Solar Constant $S \\approx 1361\\,\\text{W/m}^2$** (reaching ~$800\\text{–}1000\\,\\text{W/m}^2$ at noon at ground level). On a panel of area $A$ tilted at angle $\\theta$ to sunbeams with efficiency $\\eta$:\n$$P_{\\text{elec}} = \\eta\\,I\\,A\\cos\\theta$$\nSingle-junction silicon solar cells achieve ~$18\\text{–}22\\%$ practical efficiency (limited by the **Shockley–Queisser ceiling** because photons below $1.1\\,\\text{eV}$ pass straight through, while excess UV energy turns to heat!).',
        formula: 'P_{\\text{solar}} = \\eta\\,I\\,A\\cos\\theta',
      },
      {
        heading: '2. Wind Energy & The Cubic Wind Speed Law',
        explanation:
          'Air of density $\\rho$ flowing at speed $v$ through circular rotor swept area $A = \\pi r^2$ delivers mass $\\frac{dm}{dt} = \\rho A v$ every second. Kinetic power entering the rotor is:\n$$P_{\\text{wind}} = \\frac{1}{2}\\left(\\frac{dm}{dt}\\right)v^2 = \\frac{1}{2}\\rho A v^3 = \\frac{1}{2}\\rho (\\pi r^2) v^3$$\nBecause wind cannot stop dead behind the blades (air would pile up!), Albert Betz proved **no wind turbine can ever capture more than $\\frac{16}{27} \\approx 59.3\\%$** (**Betz Limit**)!',
        formula: 'P_{\\text{wind}} = \\frac{1}{2}\\rho A v^3, \\qquad C_{p,\\max} = \\frac{16}{27} \\approx 59.3\\%',
        keyIdea: 'Wind power scales as **$v^3$**: doubling wind speed gives **$8\\times$** more electrical power!',
      },
      {
        heading: '3. Hydropower & Pumped Storage',
        explanation:
          'Falling water from reservoir head height $h$ with volume flow rate $Q = \\frac{dV}{dt}$ ($\\text{m}^3/\\text{s}$) releases gravitational power:\n$$P_{\\text{hydro}} = \\eta\\,\\rho g h Q$$\nHydropower (such as Tanzania’s Kidatu, Kihansi, and Julius Nyerere Hydropower Station) achieves high efficiencies (**$85\\text{–}92\\%$**) and fast grid balancing, though it depends on seasonal river hydrology and reservoir siltation management.',
        formula: 'P_{\\text{hydro}} = \\eta\\,\\rho g h Q',
      },
      {
        heading: '4. Thermal & Nuclear Reactors',
        explanation:
          'Coal, gas, geothermal, and nuclear fission power plants boil water into high-pressure steam to spin turbines, limited by the Second Law **Carnot ceiling** ($\eta < 1 - T_C/T_H$, typically $33\\text{–}45\\%$). Nuclear reactors use **control rods** (boron/cadmium absorbing neutrons) and a **moderator** (water/graphite slowing fast neutrons so $^{235}\\text{U}$ captures them cleanly) to hold the chain reaction steady at exactly $k = 1$.',
      },
    ],
    commonMistakes: [
      'Thinking wind power scales as $v^2$ instead of **$v^3$** (remember BOTH kinetic energy $\\frac{1}{2}mv^2$ AND mass flow rate $\\rho A v$ depend on $v$!).',
      'Forgetting the Betz Limit ($59.3\\%$) and claiming a $90\\%$ efficient wind turbine.',
      'Confusing $\\cos\\theta$ vs $\\sin\\theta$ when sunlight strikes a tilted solar panel—$\\theta$ is measured from the **panel normal**, so straight-on overhead sun gives $\\cos 0^\\circ = 1$.',
    ],
    workedExamples: [
      {
        id: 'phy-eng-ex1',
        title: 'Sizing a Village Solar Rooftop Array',
        problem: 'A clinic needs $2.4\\,\\text{kW}$ electrical power under $800\\,\\text{W/m}^2$ sunlight using $20\\%$ efficient panels tilted directly toward the sun. What panel area $A$ is needed?',
        solution:
          '$A = \\frac{P}{\\eta I} = \\frac{2400}{(0.20)(800)} = \\frac{2400}{160} = \\mathbf{15.0\\text{ m}^2}$.',
      },
      {
        id: 'phy-eng-ex2',
        title: 'Wind Turbine Output & Betz Power',
        problem: 'A wind turbine with $40\\,\\text{m}$ blade radius operates in $10\\,\\text{m/s}$ wind ($\\rho_{\\text{air}} = 1.225\\,\\text{kg/m}^3$) at overall efficiency $C_p = 0.40$. Calculate electrical power output.',
        solution:
          '1. Swept area $A = \\pi(40)^2 \\approx 5026.5\\,\\text{m}^2$.\n2. $P = 0.40 \\times \\frac{1}{2}(1.225)(5026.5)(10^3) \\approx 1{,}231{,}500\\,\\text{W} \\approx \\mathbf{1.23\\text{ MW}}$.',
      },
      {
        id: 'phy-eng-ex3',
        title: 'Hydroelectric Dam Flow Rate',
        problem: 'A hydro turbine operates under $120\\,\\text{m}$ head at $90\\%$ efficiency with river flow $Q = 25\\,\\text{m}^3/\\text{s}$ ($\\rho = 1000, g = 9.81$). Find power output in MW.',
        solution:
          '$P = 0.90 \\times 1000 \\times 9.81 \\times 120 \\times 25 = 26{,}487{,}000\\,\\text{W} \\approx \\mathbf{26.5\\text{ MW}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-eng-q1',
        difficulty: 'Foundation',
        prompt: 'If wind speed rises from $5\\,\\text{m/s}$ to $15\\,\\text{m/s}$, by what factor does available wind power increase?',
        hint: 'Use $P \\propto v^3$.',
        answer: 'Speed tripled ($3\\times$), so wind power increases by $3^3 = \\mathbf{27\\text{ times}}$!',
      },
      {
        id: 'phy-eng-q2',
        difficulty: 'Standard',
        prompt: 'A $10\\,\\text{m}^2$ solar panel array ($18\\%$ efficiency) lies flat horizontally while the sun sits $30^\\circ$ away from vertical under $1000\\,\\text{W/m}^2$ irradiance. Find its output power.',
        hint: 'Use $P = \\eta I A \\cos 30^\\circ$.',
        answer: '$P = (0.18)(1000)(10)\\cos 30^\\circ = 1800(0.866) \\approx \\mathbf{1{,}559\\text{ W}}$.',
      },
      {
        id: 'phy-eng-q3',
        difficulty: 'Standard',
        prompt: 'Explain the distinct roles of the **moderator** and the **control rods** inside a thermal nuclear fission reactor.',
        hint: 'One slows neutrons down to trigger fission; the other absorbs neutrons to throttle power.',
        answer: 'The **moderator** (water/graphite) slows fast fission neutrons down via elastic collisions so $^{235}\\text{U}$ nuclei capture them effectively; **control rods** (boron/cadmium) absorb excess neutrons to keep the chain reaction steady or shut it down instantly.',
      },
      {
        id: 'phy-eng-q4',
        difficulty: 'Exam',
        prompt: 'Why is a wind farm with battery storage or hydro backup often paired with solar panels in Tanzania’s rural microgrids? Compare energy density, intermittency, and Carnot limits.',
        hint: 'Solar and wind are non-thermal (no Carnot limit) yet intermittent, while hydro/batteries supply dispatchable peak balancing.',
        answer: 'Solar PV and wind directly convert radiation and kinetic energy without a thermal Carnot boiler, giving low running costs and zero fuel emissions, but both fluctuate with clouds and wind lulls (**intermittency**). Pairing with batteries or dispatchable hydropower balances evening peak demand when sunlight drops.',
      },
    ],
    quickRecap: [
      'Solar panel output $P = \\eta I A\\cos\\theta$; wind power $P = \\frac{1}{2}\\rho A v^3$ (capped at $59.3\\%$ Betz limit).',
      'Hydropower $P = \\eta\\rho g h Q$ achieves ~$90\\%$ conversion efficiency.',
      'Thermal/nuclear steam plants face the Second-Law Carnot ceiling $1 - T_C/T_H$.',
      'Control rods absorb neutrons; moderators slow them down.',
    ],
  },

  'phy-vi-medical': {
    topicId: 'phy-vi-medical',
    overview:
      'Modern hospitals are full of pure Physics! Every heart monitor (**ECG**), prenatal **Ultrasound** scan, broken-bone **X-ray & CT**, soft-tissue **MRI**, and cancer **Radiotherapy** machine uses Form V and Form VI physics directly inside the human body.\n\nIn this guide you will understand nerve action potentials & ECG waveforms, acoustic impedance in ultrasound, X-ray attenuation ($I = I_0 e^{-\\mu x}$), MRI nuclear magnetic resonance, and safe radiation dosing.',
    sections: [
      {
        heading: '1. Nerve Action Potentials & Electrocardiography (ECG)',
        explanation:
          'Living nerve axons maintain a resting membrane voltage of about **$-70\\,\\text{mV}$** via $\\text{Na}^+/\\text{K}^+$ ion pumps. When triggered past threshold, $\\text{Na}^+$ channels flood open, spiking to **$+30\\text{ to }+40\\,\\text{mV}$** (**Depolarization**) before $\\text{K}^+$ outflow restores resting potential (**Repolarization**).\n\nAn **ECG** detects tiny millivolt muscle electrical waves on the skin:\n- **P wave:** Atrial depolarization (atria pump)\n- **QRS complex:** Sharp ventricular depolarization (main heart beat!)\n- **T wave:** Ventricular repolarization (reset)',
      },
      {
        heading: '2. Ultrasound Imaging ($Z = \\rho c$) & Coupling Gel',
        explanation:
          'Piezoelectric crystals vibrate at $1\\text{–}15\\,\\text{MHz}$ (inaudible, tiny $\\sim 0.3\\,\\text{mm}$ wavelength for crisp resolution!). When sound meets a boundary between tissues of **Acoustic Impedance $Z = \\rho c$**, the reflected fraction is:\n\n$$R = \\frac{I_r}{I_0} = \\left(\\frac{Z_2 - Z_1}{Z_2 + Z_1}\\right)^2$$\n\nAir has tiny $Z \\approx 430$, whereas skin/soft tissue has $Z \\approx 1.6\\times 10^6$—so without **coupling gel** ($Z \\approx 1.5\\times 10^6$), **$99.9\\%$** of ultrasound bounces straight off the skin before even entering the body!',
        formula: 'Z = \\rho c, \\qquad R = \\left(\\frac{Z_2 - Z_1}{Z_2 + Z_1}\\right)^2',
        keyIdea: 'Ultrasound gel eliminates the microscopic air gap at the skin so waves transmit cleanly inside instead of reflecting 99.9%!',
      },
      {
        heading: '3. X-Rays, Attenuation ($\\mu$), CT Scans & MRI',
        explanation:
          '- **X-Ray Attenuation:** Passing through tissue thickness $x$ dims intensity exponentially: **$I = I_0 e^{-\\mu x}$**, with **Half-Value Thickness $x_{1/2} = \\frac{\\ln 2}{\\mu}$**. High-$Z$ calcium in bone absorbs strongly ($\\mu \\propto Z^3$), creating bright bone shadows.\n- **CT Scan:** Rotates a fan X-ray beam $360^\\circ$ around the patient and computes crisp 3D slices.\n- **MRI (Magnetic Resonance Imaging):** Uses superconducting magnets ($1.5\\text{–}3\\,\\text{T}$) + radio pulses to flip hydrogen protons in water/fat with **ZERO ionizing radiation**, ideal for brain and soft-tissue contrast!',
        formula: 'I = I_0 e^{-\\mu x}, \\qquad x_{1/2} = \\frac{\\ln 2}{\\mu}',
      },
      {
        heading: '4. Radiotherapy & Radiation Protection',
        explanation:
          'Controlled beams of high-energy X-rays, $\\gamma$-rays (Cobalt-60), or protons damage fast-dividing tumour DNA while rotating across multiple entry angles to spare healthy tissue. Safety follows **ALARA**: short **Time**, maximum **Distance** ($1/r^2$), and dense **Shielding** (lead aprons, concrete walls).',
      },
    ],
    commonMistakes: [
      'Saying MRI uses X-rays or radioactive rays—MRI uses **strong magnetic fields and non-ionizing radio waves**!',
      'Using ultrasound to image inside healthy air-filled lungs or deep inside thick skull bone—air/bone boundaries create huge $Z$ mismatches that reflect almost everything.',
      'Forgetting that $I_r / I_0$ in acoustic reflection must **square** the ratio $(Z_2 - Z_1)/(Z_2 + Z_1)$.',
    ],
    workedExamples: [
      {
        id: 'phy-med-ex1',
        title: 'Why Ultrasound Requires Coupling Gel',
        problem: 'Compare reflection fraction $R$ for ultrasound hitting skin ($Z_2 = 1.63\\times 10^6$) from (a) air ($Z_1 = 430$) vs (b) gel ($Z_1 = 1.50\\times 10^6$, units $\\text{kg m}^{-2}\\text{s}^{-1}$).',
        solution:
          '(a) Air–skin: $R = \\left(\\frac{1.63\\times 10^6 - 430}{1.63\\times 10^6 + 430}\\right)^2 \\approx \\mathbf{0.999}$ (**99.9% reflected!**).\n(b) Gel–skin: $R = \\left(\\frac{1.63 - 1.50}{1.63 + 1.50}\\right)^2 = \\left(\\frac{0.13}{3.13}\\right)^2 \\approx \\mathbf{0.0017}$ (only **0.17% reflected**; 99.8% enters!).',
      },
      {
        id: 'phy-med-ex2',
        title: 'Heart Rate from an ECG Trace',
        problem: 'On an ECG chart moving at $25\\,\\text{mm/s}$, consecutive R-peaks are separated by $20\\,\\text{mm}$. Calculate the patient’s heart rate in beats per minute (bpm).',
        solution:
          '1. Beat period $T = \\frac{20\\,\\text{mm}}{25\\,\\text{mm/s}} = 0.80\\,\\text{s}$.\n2. Heart rate $= \\frac{60}{0.80} = \\mathbf{75\\text{ bpm}}$.',
      },
      {
        id: 'phy-med-ex3',
        title: 'X-Ray Half-Value Thickness & Shielding',
        problem: 'Lead has linear attenuation coefficient $\\mu = 4.0\\,\\text{cm}^{-1}$ for a diagnostic beam. What thickness reduces X-ray intensity to $12.5\\%$?',
        solution:
          '$12.5\\% = \\frac{1}{8} = \\left(\\frac{1}{2}\\right)^3 \\implies 3$ half-value thicknesses.\n$x_{1/2} = \\frac{\\ln 2}{4.0} = 0.173\\,\\text{cm} \\implies x = 3(0.173) \\approx \\mathbf{0.52\\text{ cm}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-med-q1',
        difficulty: 'Foundation',
        prompt: 'Compute the acoustic impedance $Z$ of blood ($\\rho = 1060\\,\\text{kg/m}^3$, speed of sound $c = 1570\\,\\text{m/s}$).',
        hint: 'Multiply $Z = \\rho c$.',
        answer: '$Z = 1060 \\times 1570 = \\mathbf{1.66 \\times 10^6\\text{ kg}\\cdot\\text{m}^{-2}\\text{s}^{-1}}$.',
      },
      {
        id: 'phy-med-q2',
        difficulty: 'Standard',
        prompt: 'Why is a **$5\\,\\text{MHz}$** ultrasound probe sharper than a $1\\,\\text{MHz}$ probe, yet penetrates less deeply into the abdomen?',
        hint: 'Relate frequency $f$ to wavelength $\\lambda = c/f$ (resolution) and tissue absorption.',
        answer: 'Higher frequency ($5\\,\\text{MHz}$) produces $5\\times$ shorter wavelength ($\\sim 0.3\\,\\text{mm}$), resolving finer details, but tissues attenuate high-frequency sound exponentially faster, limiting penetration depth.',
      },
      {
        id: 'phy-med-q3',
        difficulty: 'Standard',
        prompt: 'An X-ray beam enters $4.0\\,\\text{cm}$ of muscle ($\\mu = 0.25\\,\\text{cm}^{-1}$). What percentage of the initial intensity exits?',
        hint: 'Compute $e^{-\\mu x}$.',
        answer: '$I/I_0 = e^{-0.25 \\times 4.0} = e^{-1} \\approx \\mathbf{36.8\\%}$.',
      },
      {
        id: 'phy-med-q4',
        difficulty: 'Exam',
        prompt: 'Compare **CT scanning** vs **MRI scanning** when diagnosing (a) an acute skull fracture vs (b) a brain soft-tissue tumour in a child.',
        hint: 'Think about bone density contrast vs soft-tissue proton contrast and ionizing radiation risk.',
        answer: '(a) **CT** is fast and excels at dense bone fractures using X-ray attenuation ($\\mu \\propto Z^3$). (b) **MRI** gives far superior soft-tissue contrast in brain grey/white matter and uses **zero ionizing X-rays**, making it much safer for children.',
      },
    ],
    quickRecap: [
      'Nerve action potentials flip from $-70\\,\\text{mV}$ to $+35\\,\\text{mV}$; ECG records P–QRS–T heart waves.',
      'Ultrasound reflection $R = \\left(\\frac{Z_2 - Z_1}{Z_2 + Z_1}\\right)^2$ makes coupling gel mandatory at skin.',
      'X-ray intensity drops exponentially: $I = I_0 e^{-\\mu x}$.',
      'MRI maps hydrogen nuclei using strong magnetic fields and radio waves with no ionizing dose.',
    ],
  },

  'phy-vi-instruments': {
    topicId: 'phy-vi-instruments',
    overview:
      'Form VI practicals demand precise electrical, magnetic, and electronic measurements—where wiring an ammeter in parallel or picking the wrong multimeter scale can blow a fuse in half a second! This guide covers safe setup, range selection, zeroing, and precision checks for **Digital Multimeters**, **Moving-Coil Galvanometers**, **Potentiometer Jockeys**, **CRO / Signal Generators**, and **Geiger–Müller Tubes**.',
    sections: [
      {
        heading: '1. Ammeters, Voltmeters & Digital Multimeters (DMM)',
        explanation:
          '- **Ammeter (Measures Current $I$):** Has near-zero internal resistance; wire strictly **IN SERIES**! To convert a basic galvanometer ($I_g, R_g$) to higher range $I$, wire a tiny **Shunt Resistor $R_s$ in parallel**: $R_s = \\frac{I_g R_g}{I - I_g}$.\n- **Voltmeter (Measures Potential Difference $V$):** Has huge internal resistance (M$\\Omega$); wire strictly **IN PARALLEL**! To boost range to $V$, wire a large **Multiplier Resistor $R_m$ in series**: $R_m = \\frac{V}{I_g} - R_g$.',
        keyIdea: 'NEVER connect an ammeter directly across a battery in parallel—near-zero resistance creates a huge short-circuit current!',
      },
      {
        heading: '2. Centre-Zero Galvanometers & Bridge Protection',
        explanation:
          'When hunting for null balance on a Metre Bridge or Potentiometer, start with a **protective high resistor** in series with the galvanometer (or tap the jockey lightly!) so large initial imbalances don’t slam the delicate pointer needle. Once close to zero, short-out the protective resistor for maximum sensitivity!',
      },
      {
        heading: '3. CRO, Function Generators & Geiger–Müller Counters',
        explanation:
          '- **Dual-Trace CRO:** Set trigger to `AUTO`, check **AC vs DC coupling** (AC blocks DC offset!), and always check the `1× / 10×` probe switch.\n- **Geiger–Müller (GM) Counter:** Always measure **Background Radiation Count Rate** first with no source present, and subtract $R_{\\text{bg}}$ from every source reading! Keep radioactive sources at arm’s length with forceps and store in lead-lined boxes.',
      },
    ],
    commonMistakes: [
      'Connecting an ammeter in parallel across a resistor or cell instead of breaking the loop to insert it in series.',
      'Forgetting to subtract background count rate from Geiger–Müller measurements.',
      'Leaving a digital multimeter probe plugged into the `10A` socket while trying to measure resistance or voltage.',
    ],
    workedExamples: [
      {
        id: 'phy-instvi-ex1',
        title: 'Converting a Galvanometer into an Ammeter ($0\\text{–}5\\,\\text{A}$)',
        problem: 'A galvanometer has coil resistance $R_g = 20\\,\\Omega$ and full-scale deflection $I_g = 2.0\\,\\text{mA}$. Find the shunt resistor $R_s$ needed to measure up to $5.0\\,\\text{A}$.',
        solution:
          '$R_s = \\frac{I_g R_g}{I - I_g} = \\frac{(0.002)(20)}{5.0 - 0.002} = \\frac{0.04}{4.998} \\approx \\mathbf{0.0080\\,\\Omega}$ (connected in **parallel**).',
      },
      {
        id: 'phy-instvi-ex2',
        title: 'Converting the Same Galvanometer into a $10\\,\\text{V}$ Voltmeter',
        problem: 'Find the multiplier resistor $R_m$ needed for the same meter ($R_g = 20\\,\\Omega, I_g = 2.0\\,\\text{mA}$) to read $0\\text{–}10\\,\\text{V}$.',
        solution:
          '$R_m = \\frac{V}{I_g} - R_g = \\frac{10}{0.002} - 20 = 5000 - 20 = \\mathbf{4{,}980\\,\\Omega}$ (connected in **series**).',
      },
      {
        id: 'phy-instvi-ex3',
        title: 'Correcting Geiger–Müller Count Rate',
        problem: 'Background count is $120\\text{ counts}$ in $4\\,\\text{min}$. With a beta source in place, $1{,}860\\text{ counts}$ occur in $2\\,\\text{min}$. Find true corrected count rate in $\\text{cps}$ ($\\text{counts/s}$).',
        solution:
          '1. Background rate $= \\frac{120}{4 \\times 60} = 0.50\\,\\text{cps}$.\n2. Total rate $= \\frac{1860}{2 \\times 60} = 15.50\\,\\text{cps}$.\n3. Corrected source rate $= 15.50 - 0.50 = \\mathbf{15.0\\text{ cps}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-instvi-q1',
        difficulty: 'Foundation',
        prompt: 'Why should an ideal ammeter have $R \\to 0$, while an ideal voltmeter should have $R \\to \\infty$?',
        hint: 'Think about disturbing the circuit’s original current or voltage.',
        answer: 'An ammeter in series must add zero resistance so it doesn’t reduce the circuit current; a voltmeter in parallel must draw zero current so it doesn’t siphon current away from the component it measures.',
      },
      {
        id: 'phy-instvi-q2',
        difficulty: 'Standard',
        prompt: 'A galvanometer ($R_g = 50\\,\\Omega, I_g = 1.0\\,\\text{mA}$) is converted to a $0\\text{–}15\\,\\text{V}$ voltmeter. Calculate the series multiplier resistance required.',
        hint: 'Apply $R_m = V/I_g - R_g$.',
        answer: '$R_m = \\frac{15}{0.001} - 50 = 15{,}000 - 50 = \\mathbf{14{,}950\\,\\Omega}$.',
      },
      {
        id: 'phy-instvi-q3',
        difficulty: 'Standard',
        prompt: 'Why must you NEVER slide a Metre Bridge jockey heavily along the resistance wire while pressing down?',
        hint: 'What happens to wire cross-sectional area $A$ if scraped unevenly?',
        answer: 'Scraping gouges the wire and makes its cross-sectional area $A$ non-uniform, breaking the assumption that resistance is strictly proportional to length $l$!',
      },
      {
        id: 'phy-instvi-q4',
        difficulty: 'Exam',
        prompt: 'What is **dead time** in a Geiger–Müller tube and why must you avoid measuring a super-hot source directly against the window?',
        hint: 'During ion recombination (~$100\\,\\mu\\text{s}$), incoming particles go uncounted.',
        answer: 'After each ionizing pulse, positive ions take $\\sim 100\\text{–}200\\,\\mu\\text{s}$ (**dead time**) to clear before the tube can detect the next particle. At very high count rates, many particles arrive during dead time and are missed, underestimating true activity.',
      },
    ],
    quickRecap: [
      'Ammeters wire in series ($R_{\\text{shunt}}$ parallel); Voltmeters wire in parallel ($R_{\\text{mult}}$ series).',
      'Tap bridge jockeys gently—never scrape along the wire.',
      'Check CRO AC/DC coupling and probe attenuation before reading amplitudes.',
      'Always measure and subtract background radiation count rate in GM experiments.',
    ],
  },

  'phy-vi-efficacy': {
    topicId: 'phy-vi-efficacy',
    overview:
      'Why does a simple moving-coil voltmeter give a slightly *lower* voltage than a cell’s true EMF, while a potentiometer nails it? Why does an ammeter–voltmeter circuit fail badly on high resistances unless wired cleanly? Form VI Efficacy Analysis evaluates **loading errors**, **null-deflection vs direct-reading instruments**, **contact resistance**, and **thermal drift** in electricity and electronics practicals.',
    sections: [
      {
        heading: '1. Null-Deflection vs Direct-Reading Instruments',
        explanation:
          '- **Direct Reading (Analogue Voltmeter / Ammeter):** Draws current to push a magnetic needle or charge an ADC, slightly altering the circuit (**Loading Error**!). Works instantaneously for live fluctuating currents.\n- **Null Deflection (Potentiometer / Metre Bridge):** Adjusts balance until **zero current** flows through the galvanometer! Eliminates loading error completely and doesn’t even need calibrated meter scales—only a ruler! Best precision occurs when the balance point lands near the **middle ($40\\text{–}60\\,\\text{cm}$)** so both $l$ and $100 - l$ have tiny percentage error.',
        keyIdea: 'In a Metre Bridge, pick the known standard resistor $R_s$ close to the expected $X$ so the null point lands near $50\\,\\text{cm}$, minimising percentage error!',
      },
      {
        heading: '2. Voltmeter Loading Error & Ammeter Position',
        explanation:
          'When measuring $R = V/I$ across a large resistor (e.g. $50\\,\\text{k}\\Omega$) using a cheap $100\\,\\text{k}\\Omega$ voltmeter in parallel, one-third of the ammeter’s current sneaks *through the voltmeter* instead of $R$! **Fix:** Use a high-impedance digital voltmeter ($10\\,\\text{M}\\Omega$), OR place the ammeter right next to the unknown high resistor and correct for $R_A$.',
      },
      {
        heading: '3. Reversing Current & Preventing Joule Heating ($I^2 R$)',
        explanation:
          '- **Joule Heating Drift:** Passing heavy current heats resistance wires, raising $R$ mid-experiment! **Fix:** Keep currents low and **open the switch** between readings.\n- **End-Correction / Wire Non-Uniformity:** In a Metre Bridge, swap the left and right gap resistors and average the two lengths ($l_1$ and $100 - l_2$) to cancel end-contact solder resistance errors automatically!',
      },
    ],
    commonMistakes: [
      'Allowing a Metre Bridge null point to land at $4\\,\\text{cm}$ or $96\\,\\text{cm}$, where a $\\pm 0.1\\,\\text{cm}$ ruler error blows up percentage error!',
      'Using an analogue voltmeter across a high-resistance circuit without checking whether $R_V \\gg R_{\\text{load}}$.',
      'Leaving power switched on continuously while recording slow bridge readings, letting $I^2R$ heating alter wire resistance.',
    ],
    workedExamples: [
      {
        id: 'phy-effvi-ex1',
        title: 'Quantifying Voltmeter Loading Error',
        problem: 'A $12.0\\,\\text{V}$ battery with $r = 1.0\\,\\text{k}\\Omega$ is measured with an old $11.0\\,\\text{k}\\Omega$ voltmeter. What voltage does it read vs a potentiometer?',
        solution:
          '1. Voltmeter draws $I = \\frac{12.0}{1.0 + 11.0} = 1.0\\,\\text{mA}$, reading $V = I R_V = 1.0\\,\\text{mA} \\times 11.0\\,\\text{k}\\Omega = \\mathbf{11.0\\text{ V}}$ (**$8.3\\%$ error!**).\n2. A **potentiometer** draws zero current at null, reading the exact **$\\mathbf{12.0\\text{ V}}$**.',
      },
      {
        id: 'phy-effvi-ex2',
        title: 'Minimising Metre Bridge Percentage Error',
        problem: 'Compare percentage uncertainty in $l/(100-l)$ ($\\Delta l = 0.1\\,\\text{cm}$) when balance lands at (a) $l = 50\\,\\text{cm}$ vs (b) $l = 5.0\\,\\text{cm}$.',
        solution:
          '(a) At $50\\,\\text{cm}$: $\\frac{0.1}{50} + \\frac{0.1}{50} = 0.4\\%$.\n(b) At $5\\,\\text{cm}$: $\\frac{0.1}{5} + \\frac{0.1}{95} = 2.0\\% + 0.1\\% = \\mathbf{2.1\\%}$ (over $5\\times$ worse!).',
      },
      {
        id: 'phy-effvi-ex3',
        title: 'Swapping Bridge Resistors to Cancel End Errors',
        problem: 'Why do practical manuals instruct you to swap $R$ and $X$ in a Metre Bridge and take a second null reading?',
        solution:
          'Heavy brass strips and solder joints add unequal tiny contact resistances at $0\\,\\text{cm}$ and $100\\,\\text{cm}$. Swapping $R$ and $X$ averages out those contact offsets symmetrically!',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-effvi-q1',
        difficulty: 'Foundation',
        prompt: 'You have standard resistors $1\\,\\Omega, 10\\,\\Omega, 100\\,\\Omega$ to measure an unknown coil around $12\\,\\Omega$ on a Metre Bridge. Which standard resistor should you choose and why?',
        hint: 'Aim for null balance near $50\\,\\text{cm}$.',
        answer: 'Choose **$10\\,\\Omega$**, placing the null balance around $\\frac{10}{10+12}(100) \\approx 45.5\\,\\text{cm}$—right in the low-error middle zone!',
      },
      {
        id: 'phy-effvi-q2',
        difficulty: 'Standard',
        prompt: 'Why is a **Digital Multimeter ($10\\,\\text{M}\\Omega$)** still less ideal than a **Potentiometer** when calibrating a standard cell with $0.001\\,\\text{V}$ accuracy, yet vastly better for everyday lab work?',
        hint: 'Compare zero-current accuracy vs speed on changing voltages.',
        answer: 'A potentiometer draws zero current and compares directly against a precision standard cell without relying on electronics calibration; a DMM draws negligible microamps on most circuits ($10\\,\\text{M}\\Omega$) while reading instantaneously in one second.',
      },
      {
        id: 'phy-effvi-q3',
        difficulty: 'Standard',
        prompt: 'Why should an RC time-constant practical use a CRO or high-impedance logger rather than a low-resistance analogue voltmeter across $C$?',
        hint: 'A parallel voltmeter drains the capacitor alongside $R$!',
        answer: 'A low-resistance voltmeter acts in parallel with the capacitor, adding an extra discharge path that lowers the effective resistance ($R_{\\text{eff}} < R$) and artificially shortens the measured time constant $\\tau$!',
      },
      {
        id: 'phy-effvi-q4',
        difficulty: 'Exam',
        prompt: 'When verifying Ohm’s Law for a thin filament wire, a student observes the $V/I$ ratio creeping upward at higher voltages. Explain how to distinguish between a real non-ohmic filament effect and a faulty ammeter.',
        hint: 'Check temperature rise ($I^2R$) by taking quick pulse readings or swapping meters.',
        answer: 'Let the wire cool and take a rapid single reading at high voltage—or measure wire temperature—and verify with a second calibrated DMM. If $V/I$ only climbs as the wire warms up, it reflects real **positive temperature coefficient of tungsten ($R$ increases with $T$)** rather than meter error.',
      },
    ],
    quickRecap: [
      'Null-deflection bridges eliminate meter loading errors completely.',
      'Aim Metre Bridge balance points near $40\\text{–}60\\,\\text{cm}$ and swap gaps to cancel end errors.',
      'Avoid $I^2R$ Joule heating drift by opening circuit switches between readings.',
      'Ensure voltmeter $R_V \\gg R_{\\text{load}}$ (especially across RC capacitors!).',
    ],
  },

  'phy-vi-experiments': {
    topicId: 'phy-vi-experiments',
    overview:
      'In Form VI, practical investigations span current electricity, electromagnetism, electronics, energy, medical biophysics, and atomic decay. You will linearise exponential $RC$ and radioactive curves with natural logarithms (**$\\ln V = -\\frac{t}{RC} + \\ln V_0$**), determine EMF & internal resistance ($V = -r I + \\mathcal{E}$), calibrate solar/diode $I$-$V$ curves, and present clear Python/spreadsheet regression reports.',
    sections: [
      {
        heading: '1. Linearising Form VI Experiments',
        explanation:
          'Every major Form VI practical hides a straight line waiting for the right axes:\n- **Internal Resistance:** $V = \\mathcal{E} - I r \\implies$ plot **$V$ vs $I$**: slope $= -r$, intercept $= \\mathcal{E}$.\n- **Capacitor Discharge / Nuclear Decay:** $V = V_0 e^{-t/(RC)} \\implies$ plot **$\\ln V$ vs $t$**: slope $= -\\frac{1}{RC}$ (or $-\\lambda$ for nuclear count rate!).\n- **Photoelectric Effect:** $e V_s = h f - \\Phi \\implies$ plot **$V_s$ vs $f$**: slope $= \\frac{h}{e}$, $x$-intercept $= f_0$!\n- **Magnetic Force Balance:** $F = B I L \\implies$ plot **$F$ vs $I$**: slope $= B L$.',
        formula: '\\ln V(t) = \\ln V_0 - \\frac{1}{RC}t, \\qquad V_s = \\left(\\frac{h}{e}\\right)f - \\frac{\\Phi}{e}',
      },
      {
        heading: '2. Measuring Characteristic Curves ($I$-$V$, Solar & Transistor)',
        explanation:
          'For non-linear components (tungsten bulb, silicon diode, solar cell under constant lamp illumination): vary load resistance smoothly using a potential divider rather than a simple series rheostat so voltage sweeps cleanly right down to $0.00\\,\\text{V}$. On a **Solar Cell $I$-$V$ curve**, locate **Open-Circuit Voltage $V_{oc}$**, **Short-Circuit Current $I_{sc}$**, and the **Maximum Power Point ($P_{\\max} = V_{mp} I_{mp}$)**!',
      },
      {
        heading: '3. ICT Regression & Error Reporting',
        explanation:
          'Compute regression slope, uncertainty $\\Delta m$, and residual checks using Python or Excel (launch our **DC Circuits & RC Lab** or **Python Code Lab** right from Studio!). Always confirm wire continuity, polarity ($+$ to $+$ on electrolytic capacitors!), and safe current limits before closing the master switch.',
        codeSnippet: 'import math\nt = [0, 5, 10, 15, 20]\nV = [12.0, 7.28, 4.42, 2.68, 1.63]\nlnV = [math.log(v) for v in V]\nslope = (lnV[-1] - lnV[0]) / (t[-1] - t[0])\nprint("Estimated tau = RC =", round(-1/slope, 2), "s")',
      },
    ],
    commonMistakes: [
      'Wiring polarised electrolytic capacitors or diodes backwards during RC or rectifier labs.',
      'Forgetting to subtract background radiation before taking $\\ln(\\text{Count Rate})$ vs $t$ in decay practicals.',
      'Using a high-current ammeter range ($10\\,\\text{A}$) for microamp diode reverse leakage—losing all resolution.',
    ],
    workedExamples: [
      {
        id: 'phy-expvi-ex1',
        title: 'Finding $RC$ from a $\\ln V$ vs $t$ Graph',
        problem: 'In an RC discharge lab, a best-fit line of $\\ln(V/\\text{V})$ against $t/\\text{s}$ has gradient $-0.040\\,\\text{s}^{-1}$. If $R = 50\\,\\text{k}\\Omega$, find capacitance $C$.',
        solution:
          '1. Gradient $= -\\frac{1}{RC} = -0.040 \\implies \\tau = RC = \\frac{1}{0.040} = 25.0\\,\\text{s}$.\n2. $C = \\frac{25.0}{50{,}000} = 5.0\\times 10^{-4}\\,\\text{F} = \\mathbf{500\\,\\mu\\text{F}}$.',
      },
      {
        id: 'phy-expvi-ex2',
        title: 'Extracting Planck’s Constant $h$ from Stopping Potential Graph',
        problem: 'A plot of stopping potential $V_s$ (V) against frequency $f$ (Hz) gives gradient $4.12 \\times 10^{-15}\\,\\text{V}\\cdot\\text{s}$. Calculate $h$ ($e = 1.602\\times 10^{-19}\\,\\text{C}$).',
        solution:
          'Since $V_s = \\frac{h}{e}f - \\frac{\\Phi}{e}$, gradient $= \\frac{h}{e}$.\n$h = (4.12 \\times 10^{-15})(1.602 \\times 10^{-19}) \\approx \\mathbf{6.60 \\times 10^{-34}\\text{ J}\\cdot\\text{s}}$.',
      },
      {
        id: 'phy-expvi-ex3',
        title: 'Finding $\\mathcal{E}$ and $r$ from a $V$ vs $I$ Graph',
        problem: 'Terminal voltage drops linearly from $1.52\\,\\text{V}$ at $0.10\\,\\text{A}$ to $1.12\\,\\text{V}$ at $0.90\\,\\text{A}$. Find $r$ and $\\mathcal{E}$.',
        solution:
          '1. $r = -\\text{slope} = -\\frac{1.12 - 1.52}{0.90 - 0.10} = \\frac{0.40}{0.80} = \\mathbf{0.50\\,\\Omega}$.\n2. $\\mathcal{E} = V + I r = 1.52 + 0.10(0.50) = \\mathbf{1.57\\text{ V}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-expvi-q1',
        difficulty: 'Foundation',
        prompt: 'In an experiment plotting $V$ vs $I$ for a battery ($V = \\mathcal{E} - I r$), what do the $y$-intercept, $x$-intercept, and gradient represent?',
        hint: 'Set $I=0$ for $y$-intercept, $V=0$ for $x$-intercept.',
        answer: '$y$-intercept $= \\mathcal{E}$ (open-circuit EMF); $x$-intercept $= \\mathcal{E}/r$ (short-circuit current); gradient $= -r$ (negative internal resistance).',
      },
      {
        id: 'phy-expvi-q2',
        difficulty: 'Standard',
        prompt: 'How do you plot $R = R_0 e^{B/T}$ for an NTC thermistor so that it becomes a straight line, and how do you extract $B$?',
        hint: 'Take natural logs of both sides.',
        answer: '$\\ln R = B\\left(\\frac{1}{T}\\right) + \\ln R_0$. Plot **$\\ln R$ against $\\frac{1}{T}$** (with $T$ in Kelvin!); the straight-line gradient equals **$B$**.',
      },
      {
        id: 'phy-expvi-q3',
        difficulty: 'Standard',
        prompt: 'During an RC charging lab ($V_0 = 10\\,\\text{V}$), how should you linearise $V_C(t) = V_0(1 - e^{-t/\\tau})$ into a straight line?',
        hint: 'Rearrange to isolate $e^{-t/\\tau}$ BEFORE taking $\\ln$!',
        answer: '$V_0 - V_C = V_0 e^{-t/\\tau} \\implies \\mathbf{\\ln(V_0 - V_C) = \\ln V_0 - \\frac{t}{RC}}$. Plot $\\ln(V_0 - V_C)$ vs $t$; slope $= -1/(RC)$.',
      },
      {
        id: 'phy-expvi-q4',
        difficulty: 'Exam',
        prompt: 'A solar module under steady halogen illumination gives $V_{oc} = 6.0\\,\\text{V}$, $I_{sc} = 0.50\\,\\text{A}$, and maximum power point at $V_{mp} = 4.8\\,\\text{V}, I_{mp} = 0.42\\,\\text{A}$. Calculate its Fill Factor ($FF = \\frac{V_{mp}I_{mp}}{V_{oc}I_{sc}}$) and explain what a low Fill Factor signals.',
        hint: 'Divide $P_{\\max}$ by $V_{oc} I_{sc}$.',
        answer: '$FF = \\frac{4.8 \\times 0.42}{6.0 \\times 0.50} = \\frac{2.016}{3.00} = \\mathbf{0.672}$ ($67.2\\%$). A low fill factor signals high internal series resistance (corroded contacts) or shunt leakage inside the cell.',
      },
    ],
    quickRecap: [
      'Linearise exponential curves ($RC$, nuclear decay, thermistors) with $\\ln$ plots.',
      'In $V$ vs $I$, $y$-intercept is $\\mathcal{E}$ and slope is $-r$.',
      'Always wire potential dividers (not bare rheostats) to sweep $I$-$V$ curves cleanly from $0\\,\\text{V}$.',
      'Check capacitor polarity and subtract nuclear background before logging.',
    ],
  },

  'phy-vi-project': {
    topicId: 'phy-vi-project',
    overview:
      'In Form VI Physics, you move from initial Form V prototyping to rigorous **engineering appraisal, iterative refinement, and final scientific report submission**. Did your solar dryer lose heat through side gaps? Did your micro-turbine suffer bearing friction? Measuring those losses, modifying the prototype, and proving a statistically significant gain in Form VI demonstrates true physicist craft.',
    sections: [
      {
        heading: '1. Prototype Appraisal & Diagnostic Measurements',
        explanation:
          'Never call a prototype "successful" without measuring **Energy Efficiency ($\\eta$)** and hunting down *where* losses go:\n- **Energy Audit:** Compare Input Power ($P_{\\text{in}}$) vs Useful Output ($P_{\\text{out}}$) and account for the missing $P_{\\text{loss}} = P_{\\text{in}} - P_{\\text{out}}$.\n- **Failure Mode Check:** Check air leaks, contact resistance ($I^2 R$), mechanical friction, or thermal drift under full operating load.',
        keyIdea: 'Measure efficiency BEFORE and AFTER each modification so your Form VI report proves quantitative improvement!',
      },
      {
        heading: '2. Controlled Iterative Refinement',
        explanation:
          'Change **one design variable at a time** (e.g., adding aluminum reflector wings to a solar cooker, switching copper gauge wire on a wind generator, or adding an MPPT buck converter to a solar charger), then re-test against the exact same baseline metric.',
      },
      {
        heading: '3. Final TIE Physics Project Report Structure',
        explanation:
          '1. **Title & Abstract:** Core objective, prototype design, and headline efficiency gain.\n2. **Physics Theory & Circuit/Mechanical Schematics:** Governing equations and labelled scale drawings.\n3. **Materials, Construction & Safety Notes:** Bill of materials and hazard controls.\n4. **Testing, Refinement & Error Analysis:** Before/after data tables, regression graphs, uncertainty bars, and energy balance.\n5. **Conclusion & Community Deployment:** Cost-benefit summary, durability, and real-world recommendations.',
      },
    ],
    commonMistakes: [
      'Changing three prototype parts at once before re-testing—making it impossible to tell which change actually boosted efficiency.',
      'Reporting efficiency $> 100\\%$ due to mismatched units or forgetting peak vs average irradiance.',
      'Omitting cost, durability, and safety constraints when recommending community adoption.',
    ],
    workedExamples: [
      {
        id: 'phy-projvi-ex1',
        title: 'Quantifying Efficiency Gain After Prototype Refinement',
        problem: 'Version 1 of a solar water heater ($A = 1.0\\,\\text{m}^2$, sun $800\\,\\text{W/m}^2$) heated $10\\,\\text{kg}$ of water by $12^\\circ\\text{C}$ in $30\\,\\text{min}$. Adding foam insulation raised $\\Delta T$ to $18^\\circ\\text{C}$ under identical sun ($c = 4186$). Compare efficiencies.',
        solution:
          '1. Input solar energy in $1800\\,\\text{s}$: $E_{\\text{in}} = 800 \\times 1.0 \\times 1800 = 1.44\\,\\text{MJ}$.\n2. **V1:** $Q_1 = 10(4186)(12) = 502.3\\,\\text{kJ} \\implies \\eta_1 = \\frac{0.5023}{1.44} = \\mathbf{34.9\\%}$.\n3. **V2 (Insulated):** $Q_2 = 10(4186)(18) = 753.5\\,\\text{kJ} \\implies \\eta_2 = \\frac{0.7535}{1.44} = \\mathbf{52.3\\%}$ (a **$+17.4$ percentage-point efficiency gain**!).',
      },
      {
        id: 'phy-projvi-ex2',
        title: 'Diagnosing Voltage Drop in a Solar Charging Prototype',
        problem: 'A $12\\,\\text{V}$ battery charger loses $1.8\\,\\text{V}$ along thin $4\\,\\text{m}$ wires carrying $3.0\\,\\text{A}$. Calculate wire resistance and power wasted.',
        solution:
          '$R_{\\text{wire}} = \\frac{1.8}{3.0} = 0.60\\,\\Omega$; Power wasted $= I V_{\\text{drop}} = 3.0 \\times 1.8 = \\mathbf{5.4\\text{ W}}$! Replacing with thicker $2.5\\,\\text{mm}^2$ copper cable cuts this loss by $>5\\times$.',
      },
      {
        id: 'phy-projvi-ex3',
        title: 'Drafting an Honest Limitations & Next-Steps Section',
        problem: 'What should a final project evaluation address besides raw efficiency?',
        solution:
          'Address **weather sensitivity**, **unit build cost in TZS**, **component weatherproofing** (UV degradation of plastics, rust prevention), and **maintenance schedule** for school or village technicians.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-projvi-q1',
        difficulty: 'Foundation',
        prompt: 'A micro-hydro prototype receives $500\\,\\text{W}$ of hydraulic power ($\\rho g h Q$) and outputs $14\\,\\text{V}$ at $20\\,\\text{A}$ electrically. Calculate overall system efficiency $\\eta$.',
        hint: 'Compute $P_{\\text{elec}} = V I$ and divide by $500\\,\\text{W}$.',
        answer: '$P_{\\text{elec}} = 14 \\times 20 = 280\\,\\text{W}$; $\\eta = \\frac{280}{500} \\times 100\\% = \\mathbf{56\\%}$.',
      },
      {
        id: 'phy-projvi-q2',
        difficulty: 'Standard',
        prompt: 'A student adds a reflector to a solar oven and reduces water boiling time from $50\\,\\text{min}$ to $35\\,\\text{min}$. By what percentage did effective heating power increase?',
        hint: 'Since $Q$ to boil is fixed, power $P = Q/t$ scales inversely with time $t$.',
        answer: '$\\frac{P_2}{P_1} = \\frac{50}{35} = 1.429 \\implies \\mathbf{+42.9\\%}$ increase in useful heating power.',
      },
      {
        id: 'phy-projvi-q3',
        difficulty: 'Standard',
        prompt: 'When testing V1 vs V2 of a wind turbine blade shape, why should you test inside a steady fan tunnel (or match wind speeds precisely) instead of on two different days outdoors?',
        hint: 'Think of $P \\propto v^3$.',
        answer: 'Because wind power scales as $v^3$, even a small outdoor breeze shift from $4.0$ to $4.8\\,\\text{m/s}$ changes available power by $+73\\%$—masking any real blade design improvement unless $v$ is strictly controlled!',
      },
      {
        id: 'phy-projvi-q4',
        difficulty: 'Exam',
        prompt: 'Explain how a **Sankey energy-flow check** helps diagnose where to focus V2 engineering upgrades on a charcoal or solar stove.',
        hint: 'Break input energy into useful heat vs wall conduction, exhaust/convection, and radiation losses.',
        answer: 'Measuring exhaust temperature, outer casing temperature, and pot gain quantifies each loss slice (e.g., $45\\%$ escaping out flue convection vs $15\\%$ through walls). This shows you will gain far more by adding a pot skirt/baffle to recover convective heat than by over-insulating an already cool base.',
      },
    ],
    quickRecap: [
      'Appraise prototypes quantitatively using energy efficiency $\\eta = P_{\\text{out}}/P_{\\text{in}}$ and loss audits.',
      'Modify one variable at a time and re-test under matched control conditions.',
      'Include uncertainty bars, before/after graphs, and safety/cost analysis in the final report.',
      'Propose practical community maintenance and scaling recommendations.',
    ],
  },
};
