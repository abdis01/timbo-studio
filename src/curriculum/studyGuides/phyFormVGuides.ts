import type { TopicStudyGuide } from './types';

export const PHY_FORM_V_GUIDES: Record<string, TopicStudyGuide> = {
  'phy-v-measurement': {
    topicId: 'phy-v-measurement',
    overview:
      'Every number in physics is meaningless without its **unit** and its **uncertainty**. Before measuring forces, heat, or electric currents, you need two master tools: **Dimensional Analysis** (a built-in lie detector that catches wrong equations in seconds) and **Uncertainty Propagation** (calculating honestly how small ruler or stopwatch errors grow into error bars on your final result).\n\nThis guide covers SI base dimensions, checking homogeneity and deriving formulas, precision vs accuracy, and fractional/percentage error rules.',
    sections: [
      {
        heading: '1. SI Base Quantities & Dimensional Analysis',
        explanation:
          'Every mechanical quantity boils down to three base dimensions: **Mass $[M]$**, **Length $[L]$**, and **Time $[T]$** (plus Electric Current $[I]$, Temperature $[\\Theta]$, Amount $[N]$):\n- Velocity: $[LT^{-1}]$\n- Acceleration: $[LT^{-2}]$\n- Force ($ma$): $[M L T^{-2}]$\n- Energy / Work ($F\\cdot d$): $[M L^2 T^{-2}]$\n- Pressure ($F/A$): $[M L^{-1} T^{-2}]$\n\nBy the **Principle of Dimensional Homogeneity**, every term added or equated in a valid physics formula MUST share the exact same dimensions! You can also **derive unknown equations** (like pendulum period $T = k\\,L^a g^b$) by matching exponents of $M, L, T$.',
        formula: '[F] = MLT^{-2}, \\quad [E] = ML^2 T^{-2}, \\quad [P] = ML^{-1}T^{-2}',
        keyIdea: 'Pure numbers ($2\\pi, \\frac{1}{2}$) and arguments of $\\sin(\\cdot), \\ln(\\cdot), e^{(\\cdot)}$ are completely dimensionless ($M^0 L^0 T^0$)!',
      },
      {
        heading: '2. Precision vs Accuracy & Random vs Systematic Errors',
        explanation:
          '- **Accuracy:** How close measurements lie to the **true accepted value** (hurt by **systematic errors** like zero-error offsets or an uncalibrated thermometer—repeating readings does *not* fix systematic bias!).\n- **Precision:** How tightly repeated readings cluster together (hurt by **random errors** like human reaction timing—improved by repeating readings and averaging!).',
        keyIdea: 'You can be very *precise* (tight cluster) yet *inaccurate* (all off by $+0.2\\,\\text{mm}$ due to zero error)!',
      },
      {
        heading: '3. Uncertainty Propagation Rules',
        explanation:
          'If measured values are $a \\pm \\Delta a$ and $b \\pm \\Delta b$:\n- **Addition / Subtraction ($Z = a \\pm b$):** **Add absolute errors**:\n  $$\\Delta Z = \\Delta a + \\Delta b$$\n- **Multiplication / Division / Powers ($Z = k\\,a^p b^q / c^r$):** **Add fractional (or percentage) errors multiplied by $|\\text{exponent}|$**:\n  $$\\frac{\\Delta Z}{Z} = |p|\\frac{\\Delta a}{a} + |q|\\frac{\\Delta b}{b} + |r|\\frac{\\Delta c}{c}$$\n\nNotice that **squaring or cubing** doubles or triples uncertainty—so measure radius $r$ in $V = \\pi r^2 h$ with extra care!',
        formula: '\\frac{\\Delta Z}{Z} = |p|\\frac{\\Delta a}{a} + |q|\\frac{\\Delta b}{b} \\quad \\text{for } Z = k\\,a^p b^q',
      },
      {
        heading: '4. Significant Figures & Reporting Final Answers',
        explanation:
          'Round final **uncertainty $\\Delta Z$** to **1 significant figure** (or 2 sig figs if the first digit is `1`), and round the **mean value $Z$** to match the **exact same decimal place** as $\\Delta Z$ (e.g. write $9.8 \\pm 0.2\\,\\text{m/s}^2$, NEVER $9.8142 \\pm 0.2$).',
      },
    ],
    commonMistakes: [
      'Subtracting uncertainties when two measurements are subtracted ($Z = L_2 - L_1$): errors ALWAYS **add** ($\\Delta Z = \\Delta L_1 + \\Delta L_2$)!',
      'Forgetting to multiply fractional error by the exponent (e.g., forgetting the factor `2` on $\\frac{\\Delta T}{T}$ in $g = \\frac{4\\pi^2 L}{T^2}$).',
      'Writing different decimal places between the main number and its error bar, e.g. `$9.814 \\pm 0.3$`.',
    ],
    workedExamples: [
      {
        id: 'phy-meas-ex1',
        title: 'Deriving Pendulum Period Formula via Dimensional Analysis',
        problem: 'Assuming simple pendulum period $T$ depends only on mass $m$, length $L$, and gravity $g$, find $T \\propto m^a L^b g^c$.',
        solution:
          '1. Write dimensions: $[T] = [M]^a [L]^b [L T^{-2}]^c = M^a L^{b+c} T^{-2c}$.\n2. Equate powers: $M$: $a = 0$; $T$: $-2c = 1 \\implies c = -\\frac{1}{2}$; $L$: $b + c = 0 \\implies b = +\\frac{1}{2}$.\n3. Thus $T = k\\,\\sqrt{\\frac{L}{g}}$ (mass cancels out completely!).',
      },
      {
        id: 'phy-meas-ex2',
        title: 'Percentage & Absolute Error in Calculating $g$',
        problem: 'In a pendulum practical, $L = 1.00 \\pm 0.01\\,\\text{m}$ and $T = 2.00 \\pm 0.04\\,\\text{s}$. Calculate $g = \\frac{4\\pi^2 L}{T^2}$ with its uncertainty.',
        solution:
          '1. Nominal $g = \\frac{4\\pi^2(1.00)}{(2.00)^2} = \\pi^2 \\approx 9.87\\,\\text{m/s}^2$.\n2. Fractional error: $\\frac{\\Delta g}{g} = \\frac{0.01}{1.00} + 2\\left(\\frac{0.04}{2.00}\\right) = 0.01 + 0.04 = 0.05$ (**$5\\%$**).\n3. Absolute error: $\\Delta g = 0.05 \\times 9.87 \\approx 0.49 \\to 0.5\\,\\text{m/s}^2$.\n4. Report cleanly: **$g = 9.9 \\pm 0.5\\,\\text{m/s}^2$**.',
      },
      {
        id: 'phy-meas-ex3',
        title: 'Checking Dimensions of Viscous Drag (Stokes’ Law)',
        problem: 'Find the SI base units and dimensions of dynamic viscosity $\\eta$ from Stokes’ drag formula $F = 6\\pi \\eta r v$.',
        solution:
          '$[\\eta] = \\frac{[F]}{[r][v]} = \\frac{M L T^{-2}}{(L)(L T^{-1})} = \\mathbf{M L^{-1} T^{-1}}$ (units: $\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-1}$, or $\\text{Pa}\\cdot\\text{s}$).',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-meas-q1',
        difficulty: 'Foundation',
        prompt: 'Find the dimensions of Planck’s constant $h$ from $E = h f$ (where $f$ is frequency in $\\text{s}^{-1}$).',
        hint: 'Divide energy $[M L^2 T^{-2}]$ by frequency $[T^{-1}]$.',
        answer: '$[h] = \\frac{M L^2 T^{-2}}{T^{-1}} = \\mathbf{M L^2 T^{-1}}$ ($\\text{J}\\cdot\\text{s}$).',
      },
      {
        id: 'phy-meas-q2',
        difficulty: 'Standard',
        prompt: 'A student measures outer radius $R = 5.0 \\pm 0.1\\,\\text{cm}$ and inner radius $r = 3.0 \\pm 0.1\\,\\text{cm}$ of a pipe. What is the wall thickness $t = R - r$ with its absolute uncertainty?',
        hint: 'Subtract the values, but **ADD** the absolute uncertainties!',
        answer: '$t = 5.0 - 3.0 = 2.0\\,\\text{cm}$; $\\Delta t = 0.1 + 0.1 = 0.2\\,\\text{cm} \\implies \\mathbf{2.0 \\pm 0.2\\text{ cm}}$.',
      },
      {
        id: 'phy-meas-q3',
        difficulty: 'Standard',
        prompt: 'If the percentage errors in mass $m$ and speed $v$ are $2\\%$ and $3\\%$ respectively, find the maximum percentage error in kinetic energy $K = \\frac{1}{2}mv^2$.',
        hint: 'Constant $\\frac{1}{2}$ contributes $0\\%$; double the percentage error of $v$.',
        answer: '$\\%\\Delta K = \\%\\Delta m + 2(\\%\\Delta v) = 2\\% + 2(3\\%) = \\mathbf{8\\%}$.',
      },
      {
        id: 'phy-meas-q4',
        difficulty: 'Exam',
        prompt: 'In the van der Waals gas equation $\\left(P + \\frac{a}{V^2}\\right)(V - b) = R T$, determine the SI units of constants $a$ and $b$.',
        hint: 'Only quantities with identical units can be added or subtracted ($P$ with $a/V^2$, and $V$ with $b$).',
        answer: '$[b] = [V] = \\mathbf{\\text{m}^3}$. $[a] = [P][V^2] = \\text{Pa}\\cdot\\text{m}^6 = \\mathbf{\\text{N}\\cdot\\text{m}^4}$ (or $\\text{kg}\\cdot\\text{m}^5\\cdot\\text{s}^{-2}$).',
      },
    ],
    quickRecap: [
      'Dimensional homogeneity checks every physics formula using $[M], [L], [T]$ and finds unknown exponents.',
      'Systematic errors shift all readings one way (hurting accuracy); random errors scatter readings (hurting precision).',
      'Add absolute uncertainties for $a \\pm b$; add weighted fractional uncertainties for $a^p b^q$.',
      'Round uncertainty to 1 s.f. and match the decimal place of the reported measurement.',
    ],
  },

  'phy-v-mechanics': {
    topicId: 'phy-v-mechanics',
    overview:
      'Mechanics is the flagship pillar of Form V Physics, explaining motion from thrown footballs and banked highway curves to spinning flywheels, geostationary satellites, and water flowing through city pipes.\n\nIn this broad guide you will master all five syllabus pillars: **2D Projectile Motion**, **Circular Motion**, **Rigid-Body Rotation** (torque, moment of inertia & angular momentum), **Universal Gravitation & Kepler’s Laws**, and **Fluid Mechanics** (Bernoulli’s Principle & Stokes’ Viscosity).',
    sections: [
      {
        heading: '1. Two-Dimensional Projectile Motion',
        explanation:
          'Split initial velocity $v_0$ at launch angle $\\theta$ into **completely independent** horizontal and vertical motions:\n- **Horizontal ($a_x = 0$):** Constant speed $v_x = v_0\\cos\\theta$, so $x(t) = (v_0\\cos\\theta)t$.\n- **Vertical ($a_y = -g$):** $v_y(t) = v_0\\sin\\theta - gt$, $y(t) = (v_0\\sin\\theta)t - \\frac{1}{2}gt^2$.\n\nOn flat ground ($y = 0$), Time of Flight $T = \\frac{2v_0\\sin\\theta}{g}$, Max Height $H = \\frac{v_0^2\\sin^2\\theta}{2g}$, and Range **$R = \\frac{v_0^2\\sin(2\\theta)}{g}$** (maximum at $\\theta = 45^\\circ$!).',
        formula: 'R = \\frac{v_0^2 \\sin(2\\theta)}{g}, \\qquad H = \\frac{v_0^2 \\sin^2\\theta}{2g}',
      },
      {
        heading: '2. Circular Motion & Banked Curves',
        explanation:
          'Moving in a circle of radius $r$ at speed $v = \\omega r$ continuously turns the velocity vector inward, requiring a **centripetal acceleration** toward the centre:\n$$a_c = \\frac{v^2}{r} = \\omega^2 r \\implies F_c = \\frac{mv^2}{r} = m\\omega^2 r$$\nCentripetal force is NOT a new mystery force—it is provided by tension, gravity, friction, or the horizontal component of normal force on a **banked track** ($\\tan\\theta = \\frac{v^2}{rg}$ for zero friction)!',
      },
      {
        heading: '3. Rotational Dynamics of Rigid Bodies',
        explanation:
          'Replace linear mass $m$ with **Moment of Inertia $I = \\sum m_i r_i^2$** (how far mass sits from the axis: hoop $MR^2$, solid disc $\\frac{1}{2}MR^2$, solid sphere $\\frac{2}{5}MR^2$), force $F$ with **Torque $\\tau = r F\\sin\\theta = I\\alpha$**, and momentum $p$ with **Angular Momentum $L = I\\omega$**!\n- **Rotational Kinetic Energy:** $K_{\\text{rot}} = \\frac{1}{2}I\\omega^2$ (rolling bodies share energy between $\\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$, which is why a solid sphere beats a hollow hoop down a ramp!).\n- **Conservation of $L$:** If no external torque acts, $I_1\\omega_1 = I_2\\omega_2$ (why spinning skaters speed up when pulling arms in!).',
        formula: '\\tau = I\\alpha, \\qquad K_{\\text{rot}} = \\frac{1}{2}I\\omega^2, \\qquad I_1\\omega_1 = I_2\\omega_2',
      },
      {
        heading: '4. Universal Gravitation, Satellites & Kepler’s Laws',
        explanation:
          'Newton’s Law $F = \\frac{GMm}{r^2}$ equates to $m\\omega^2 r$ for circular orbits:\n- **Orbital speed:** $v = \\sqrt{\\frac{GM}{r}}$ (closer satellites orbit faster!)\n- **Kepler’s Third Law:** **$T^2 = \\frac{4\\pi^2}{GM} r^3$** (geostationary satellites stay above one spot with $T = 24\\,\\text{h}$ at $r \\approx 42{,}200\\,\\text{km}$).\n- **Escape Velocity:** Setting $\\frac{1}{2}mv_e^2 - \\frac{GMm}{R} = 0$ gives **$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}$** ($\\approx 11.2\\,\\text{km/s}$ from Earth).',
        formula: 'v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}}, \\qquad T^2 = \\frac{4\\pi^2}{GM}r^3, \\qquad v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R}}',
      },
      {
        heading: '5. Fluid Mechanics: Continuity, Bernoulli & Viscosity',
        explanation:
          '- **Continuity (Incompressible fluid):** $A_1 v_1 = A_2 v_2$ (squeezing a garden hose nozzle speeds up the water!).\n- **Bernoulli’s Equation (Energy conservation in steady non-viscous flow):**\n  $$P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}$$\n  Faster fluid speed lowers static pressure $P$—generating airplane wing lift!\n- **Stokes’ Law & Terminal Velocity:** Viscous drag on a falling sphere is $F_d = 6\\pi\\eta r v$, reaching terminal speed when Weight $=$ Upthrust $+$ Drag.',
        keyIdea: 'In Bernoulli’s equation, wherever fluid squeezes through a narrow constriction ($A\\downarrow$), speed rises ($v\\uparrow$) and static pressure DROPS ($P\\downarrow$)!',
      },
    ],
    commonMistakes: [
      'Setting vertical velocity $v_y$ non-zero at the peak of a projectile trajectory—at maximum height, $v_y = 0$ while $v_x = v_0\\cos\\theta$ remains constant!',
      'Using Earth’s radius $R_E$ instead of orbital radius $r = R_E + h$ in satellite calculations.',
      'Thinking centrifugal force pushes a car outward—in an inertial frame, friction/banking pushes *inward* to turn the car; inertia tries to keep it going straight.',
    ],
    workedExamples: [
      {
        id: 'phy-mech-ex1',
        title: 'Projectile Peak Height, Time & Range',
        problem: 'A ball is kicked at $25\\,\\text{m/s}$ at $37^\\circ$ above flat ground ($g = 9.81\\,\\text{m/s}^2$, $\\sin 37^\\circ = 0.60, \\cos 37^\\circ = 0.80$). Find max height $H$ and range $R$.',
        solution:
          '1. Components: $v_{0x} = 25(0.80) = 20\\,\\text{m/s}$, $v_{0y} = 25(0.60) = 15\\,\\text{m/s}$.\n2. $H = \\frac{v_{0y}^2}{2g} = \\frac{225}{19.62} \\approx \\mathbf{11.47\\text{ m}}$.\n3. Total time $T = \\frac{2(15)}{9.81} \\approx 3.058\\,\\text{s} \\implies R = v_{0x} T = 20(3.058) \\approx \\mathbf{61.16\\text{ m}}$.',
      },
      {
        id: 'phy-mech-ex2',
        title: 'Solid Cylinder Rolling Down an Inclined Plane',
        problem: 'A solid cylinder ($I = \\frac{1}{2}MR^2$) rolls without slipping from rest down a vertical height $h = 3.0\\,\\text{m}$ ($g = 9.81\\,\\text{m/s}^2$). Find its bottom speed $v$.',
        solution:
          '1. Energy conservation: $Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}I\\omega^2$ with $\\omega = v/R$.\n2. $Mgh = \\frac{1}{2}Mv^2 + \\frac{1}{2}\\left(\\frac{1}{2}MR^2\\right)\\frac{v^2}{R^2} = \\frac{3}{4}M v^2$.\n3. $v = \\sqrt{\\frac{4}{3}gh} = \\sqrt{\\frac{4}{3}(9.81)(3.0)} = \\sqrt{39.24} \\approx \\mathbf{6.26\\text{ m/s}}$.',
      },
      {
        id: 'phy-mech-ex3',
        title: 'Bernoulli Pressure Drop in a Venturi Pipe',
        problem: 'Water ($\\rho = 1000\\,\\text{kg/m}^3$) flows horizontally at $2.0\\,\\text{m/s}$ and $150\\,\\text{kPa}$ into a narrower section where speed rises to $6.0\\,\\text{m/s}$. Find the new pressure $P_2$.',
        solution:
          '$P_1 + \\frac{1}{2}\\rho v_1^2 = P_2 + \\frac{1}{2}\\rho v_2^2 \\implies P_2 = 150{,}000 + 500(2^2 - 6^2) = 150{,}000 - 16{,}000 = \\mathbf{134\\text{ kPa}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-mech-q1',
        difficulty: 'Foundation',
        prompt: 'A $1200\\,\\text{kg}$ car rounds a flat curve of radius $50\\,\\text{m}$ at $15\\,\\text{m/s}$. What minimum static friction force is needed to stop skidding?',
        hint: 'Calculate centripetal force $mv^2 / r$.',
        answer: '$F_c = \\frac{1200(15^2)}{50} = \\mathbf{5{,}400\\text{ N}}$.',
      },
      {
        id: 'phy-mech-q2',
        difficulty: 'Standard',
        prompt: 'A turntable ($I = 0.40\\,\\text{kg}\\cdot\\text{m}^2$) spins at $5.0\\,\\text{rad/s}$ when a clay lump ($m = 0.50\\,\\text{kg}$) drops vertically onto it $0.40\\,\\text{m}$ from the centre. Find the new angular speed $\\omega_2$.',
        hint: 'Conserve angular momentum: $I_1 \\omega_1 = (I_1 + m r^2)\\omega_2$.',
        answer: '$I_2 = 0.40 + 0.50(0.40^2) = 0.48\\,\\text{kg}\\cdot\\text{m}^2$. $\\omega_2 = \\frac{0.40 \\times 5.0}{0.48} = \\mathbf{4.17\\text{ rad/s}}$.',
      },
      {
        id: 'phy-mech-q3',
        difficulty: 'Standard',
        prompt: 'A satellite orbits a planet at radius $r$ with period $8\\text{ days}$. What would be the period of a second satellite orbiting at radius $4r$?',
        hint: 'Use Kepler’s Third Law $T_2^2 / T_1^2 = (r_2 / r_1)^3$.',
        answer: '$T_2 = 8 \\times 4^{3/2} = 8 \\times 8 = \\mathbf{64\\text{ days}}$.',
      },
      {
        id: 'phy-mech-q4',
        difficulty: 'Exam',
        prompt: 'Water exits a small hole $5.0\\,\\text{m}$ below the free surface of a wide open storage tank ($g = 9.81\\,\\text{m/s}^2$). Use Bernoulli’s equation to find the exit jet speed (Torricelli’s Theorem).',
        hint: 'Both top surface and emerging jet are at atmospheric pressure $P_{\\text{atm}}$, and the wide top has $v_1 \\approx 0$.',
        answer: '$P_{\\text{atm}} + 0 + \\rho g h = P_{\\text{atm}} + \\frac{1}{2}\\rho v^2 + 0 \\implies v = \\sqrt{2gh} = \\sqrt{2(9.81)(5.0)} = \\mathbf{9.90\\text{ m/s}}$.',
      },
    ],
    quickRecap: [
      'Projectiles combine constant horizontal $v_x$ with free-fall vertical $a_y = -g$.',
      'Circular motion demands inward force $mv^2/r$; banking angle satisfies $\\tan\\theta = v^2/(rg)$.',
      'Rotational inertia $I$, torque $\\tau = I\\alpha$, and conserved $L = I\\omega$ mirror linear mechanics.',
      'Orbits obey $T^2 = \\frac{4\\pi^2}{GM}r^3$; Bernoulli conserves $P + \\frac{1}{2}\\rho v^2 + \\rho gh$ along streamlines.',
    ],
  },

  'phy-v-thermal': {
    topicId: 'phy-v-thermal',
    overview:
      'Thermal Physics bridges the microscopic world of bouncing molecules (**Kinetic Theory**) with macroscopic heat engines, power plants, solar thermal collectors, and refrigerators (**Thermodynamics**).\n\nIn this guide you will master the three heat transfer laws (Fourier conduction, convection, Stefan–Boltzmann & Wien radiation), Kinetic Theory ($PV = \\frac{1}{3}Nm\\overline{c^2}$), ideal gas $C_p - C_v = R$, and the **First and Second Laws of Thermodynamics** across isothermal, adiabatic, isobaric, and Carnot cycles.',
    sections: [
      {
        heading: '1. Heat Transfer: Conduction, Convection & Radiation',
        explanation:
          '- **Conduction (Fourier’s Law):** Heat flows through a slab of conductivity $k$, area $A$, and thickness $L$ at rate $\\frac{dQ}{dt} = -k A\\frac{\\Delta T}{L}$.\n- **Convection:** Bulk movement of warmer, less-dense fluid rising and cooler fluid sinking.\n- **Thermal Radiation:** Every object above $0\\,\\text{K}$ radiates electromagnetic waves obeying **Stefan–Boltzmann’s Law** ($P = e\\sigma A T^4$, net loss $e\\sigma A(T^4 - T_0^4)$) and **Wien’s Displacement Law** ($\\lambda_{\\max} T = 2.90 \\times 10^{-3}\\,\\text{m}\\cdot\\text{K}$).',
        formula: '\\frac{dQ}{dt} = -k A\\frac{\\Delta T}{L}, \\qquad P = e\\sigma A T^4',
        keyIdea: 'Always convert Celsius to **Kelvin** ($T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$) in $T^4$, Wien’s Law, and ALL gas laws!',
      },
      {
        heading: '2. Kinetic Theory of Gases & Root-Mean-Square Speed',
        explanation:
          'Modelling an ideal gas as tiny elastic spheres bouncing in a box yields the **Kinetic Theory Pressure Equation**:\n$$P V = \\frac{1}{3} N m \\overline{c^2} = \\frac{1}{3} \\rho \\overline{c^2} V$$\nComparing with $PV = N k_B T = n R T$ shows that **Temperature is literally average translational kinetic energy**:\n$$\\frac{1}{2}m\\overline{c^2} = \\frac{3}{2} k_B T \\implies c_{\\text{rms}} = \\sqrt{\\frac{3 k_B T}{m}} = \\sqrt{\\frac{3 R T}{M}}$$',
        formula: 'c_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}, \\qquad \\bar{E}_k = \\frac{3}{2}k_B T',
      },
      {
        heading: '3. First Law of Thermodynamics & Four Gas Processes',
        explanation:
          'Energy conservation for heat added $Q$, internal energy change $\\Delta U$, and work done **BY** the gas $W = \\int P\\,dV$:\n$$Q = \\Delta U + W$$\nFor $n$ moles of ideal gas, $\\Delta U = n C_v \\Delta T$ ALWAYS, and **$C_p - C_v = R$** (with $\\gamma = C_p / C_v = 1.67$ monatomic, $1.40$ diatomic):\n1. **Isochoric ($\\Delta V = 0$):** $W = 0 \\implies Q = \\Delta U$.\n2. **Isobaric ($P = \\text{const}$):** $W = P\\Delta V = n R \\Delta T$.\n3. **Isothermal ($\\Delta T = 0$):** $\\Delta U = 0 \\implies Q = W = nRT\\ln(V_2 / V_1)$.\n4. **Adiabatic ($Q = 0$, insulated/fast):** $P V^\\gamma = \\text{const}$, $T V^{\\gamma-1} = \\text{const}$, and $W = -\\Delta U$ (rapid expansion cools the gas!).',
        formula: 'Q = \\Delta U + W, \\qquad C_p - C_v = R, \\qquad P V^\\gamma = \\text{const (Adiabatic)}',
      },
      {
        heading: '4. Second Law & Carnot Heat Engine Efficiency',
        explanation:
          'Heat flows spontaneously only from hot to cold, and no cyclic heat engine can convert 100% of absorbed heat $Q_H$ into work ($\\Delta S_{\\text{universe}} \\ge 0$). The theoretical **maximum possible efficiency** operating between Kelvin reservoirs $T_H$ and $T_C$ is the **Carnot Efficiency**:\n\n$$\\eta_{\\max} = 1 - \\frac{T_C}{T_H}$$',
        formula: '\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H} \\quad (T\\text{ in Kelvin})',
      },
    ],
    commonMistakes: [
      'Plugging Celsius temperatures directly into $P = e\\sigma A T^4$ or $\\eta = 1 - T_C/T_H$—you MUST convert to Kelvin first!',
      'Using molar mass $M$ in $\\text{g/mol}$ (like `32` for $\\text{O}_2$) instead of $\\text{kg/mol}$ (`0.032`) inside $c_{\\text{rms}} = \\sqrt{3RT/M}$.',
      'Forgetting sign conventions in $Q = \\Delta U + W$: $W > 0$ when gas **expands** (pushes outward); $W < 0$ when gas is **compressed**.',
    ],
    workedExamples: [
      {
        id: 'phy-thm-ex1',
        title: 'RMS Speed of Nitrogen Molecules at $300\\,\\text{K}$',
        problem: 'Calculate $c_{\\text{rms}}$ of nitrogen ($\\text{N}_2$, molar mass $M = 28\\,\\text{g/mol} = 0.028\\,\\text{kg/mol}$) at $27^\\circ\\text{C}$ ($300\\,\\text{K}$, $R = 8.314\\,\\text{J/(mol}\\cdot\\text{K)}$).',
        solution:
          '$c_{\\text{rms}} = \\sqrt{\\frac{3(8.314)(300)}{0.028}} = \\sqrt{267{,}236} \\approx \\mathbf{517\\text{ m/s}}$ (faster than the speed of sound!).',
      },
      {
        id: 'phy-thm-ex2',
        title: 'Adiabatic Compression Temperature Rise in a Diesel Engine',
        problem: 'Air ($\\gamma = 1.40$) at $300\\,\\text{K}$ is compressed adiabatically to $1/16$ of its original volume ($V_2 = V_1/16$). Find final temperature $T_2$.',
        solution:
          'Apply $T_1 V_1^{\\gamma - 1} = T_2 V_2^{\\gamma - 1}$:\n$T_2 = 300 \\left(\\frac{V_1}{V_1/16}\\right)^{0.40} = 300(16^{0.4}) = 300(3.031) \\approx \\mathbf{909\\text{ K}}$ ($636^\\circ\\text{C}$—hot enough to ignite diesel without a spark plug!).',
      },
      {
        id: 'phy-thm-ex3',
        title: 'Carnot Maximum Efficiency of a Geothermal Turbine',
        problem: 'A geothermal plant takes steam at $227^\\circ\\text{C}$ and rejects heat to cooling water at $27^\\circ\\text{C}$. Find its maximum Carnot efficiency.',
        solution:
          'Convert to Kelvin: $T_H = 227 + 273 = 500\\,\\text{K}$, $T_C = 27 + 273 = 300\\,\\text{K}$.\n$\\eta_{\\max} = 1 - \\frac{300}{500} = 0.40 = \\mathbf{40\\%}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-thm-q1',
        difficulty: 'Foundation',
        prompt: 'If a blackbody furnace’s absolute temperature doubles from $400\\,\\text{K}$ to $800\\,\\text{K}$, by what factor does its radiated thermal power increase?',
        hint: 'Use $P \\propto T^4$.',
        answer: 'Factor $= 2^4 = \\mathbf{16\\text{ times}}$ more radiated power.',
      },
      {
        id: 'phy-thm-q2',
        difficulty: 'Standard',
        prompt: 'A gas absorbs $600\\,\\text{J}$ of heat while expanding isobarically at $100\\,\\text{kPa}$ from $2.0\\,\\text{L}$ to $5.0\\,\\text{L}$. Find the work done $W$ and internal energy change $\\Delta U$.',
        hint: 'Convert litres to $\\text{m}^3$ ($1\\,\\text{L} = 10^{-3}\\,\\text{m}^3$), compute $W = P\\Delta V$, then use $Q = \\Delta U + W$.',
        answer: '$W = (100{,}000)(3.0 \\times 10^{-3}) = \\mathbf{300\\text{ J}}$. $\\Delta U = Q - W = 600 - 300 = \\mathbf{300\\text{ J}}$.',
      },
      {
        id: 'phy-thm-q3',
        difficulty: 'Standard',
        prompt: 'Two rods of equal cross-section—copper ($k = 400$) and steel ($k = 50$)—are joined end-to-end with steady temperatures $100^\\circ\\text{C}$ at the copper end and $0^\\circ\\text{C}$ at the steel end. If both rods have equal length, find the junction temperature $T_j$.',
        hint: 'In steady state, heat current $k A\\Delta T / L$ is identical through both rods.',
        answer: '$400(100 - T_j) = 50(T_j - 0) \\implies 8(100 - T_j) = T_j \\implies 800 = 9T_j \\implies T_j \\approx \\mathbf{88.9^\\circ\\text{C}}$.',
      },
      {
        id: 'phy-thm-q4',
        difficulty: 'Exam',
        prompt: 'Two moles of an ideal gas expand isothermally at $300\\,\\text{K}$ from $10\\,\\text{L}$ to $20\\,\\text{L}$ ($R = 8.314$). Compute the heat $Q$ absorbed by the gas.',
        hint: 'In an isothermal process, $\\Delta U = 0$, so $Q = W = n R T \\ln(V_2/V_1)$.',
        answer: '$Q = 2(8.314)(300)\\ln(2) \\approx 4988.4 \\times 0.6931 \\approx \\mathbf{3{,}458\\text{ J}}$.',
      },
    ],
    quickRecap: [
      'Always convert to Kelvin in radiation ($P = e\\sigma A T^4$), kinetic theory, and Carnot efficiency.',
      'Temperature measures average molecular translational kinetic energy: $\\frac{3}{2}k_B T$.',
      'First Law $Q = \\Delta U + W$: isothermal keeps $\\Delta U = 0$, adiabatic keeps $Q = 0$ ($PV^\\gamma = \\text{const}$).',
      'Carnot limit $\\eta_{\\max} = 1 - T_C/T_H$ sets the ceiling on every heat engine.',
    ],
  },

  'phy-v-waves': {
    topicId: 'phy-v-waves',
    overview:
      'Everything that oscillates or carries energy without transporting matter—pendulums, vibrating guitar strings, radio broadcasts, ocean swells, and laser light—obeys the physics of **Simple Harmonic Motion (SHM)** and **Waves**. Notice how waves bend around corners (**diffraction**), add up or cancel completely (**interference**), and filter sideways oscillations (**polarization**).\n\nMaster SHM energy graphs, progressive vs standing waves, Young’s double-slit fringes, diffraction gratings, and Malus’s Law here.',
    sections: [
      {
        heading: '1. Simple Harmonic Motion (SHM) & Energy Exchange',
        explanation:
          'SHM happens whenever restoring acceleration is directly proportional and opposite to displacement $x$:\n$$a = -\\omega^2 x \\implies x(t) = A\\cos(\\omega t + \\phi), \\qquad v(t) = \\pm\\omega\\sqrt{A^2 - x^2}$$\nMaximum speed $v_{\\max} = \\omega A$ occurs at equilibrium ($x = 0$); maximum acceleration $a_{\\max} = \\omega^2 A$ occurs at the turning ends ($x = \\pm A$).\n- **Total Energy:** $E = \\frac{1}{2}m\\omega^2 A^2$ (constant! Swaps cleanly between kinetic $\\frac{1}{2}m\\omega^2(A^2-x^2)$ and potential $\\frac{1}{2}m\\omega^2 x^2$).\n- **Mass–Spring:** $T = 2\\pi\\sqrt{\\frac{m}{k}}$; **Simple Pendulum:** $T = 2\\pi\\sqrt{\\frac{L}{g}}$.',
        formula: 'a = -\\omega^2 x, \\quad v = \\pm\\omega\\sqrt{A^2 - x^2}, \\quad T_{\\text{pend}} = 2\\pi\\sqrt{\\frac{L}{g}}',
      },
      {
        heading: '2. Progressive Waves & Standing Waves',
        explanation:
          'A travelling wave obeys $v = f\\lambda$ and $y(x, t) = A\\sin(kx - \\omega t)$ where $k = \\frac{2\\pi}{\\lambda}$ and $\\omega = 2\\pi f$.\n\nWhen two identical waves travel in *opposite* directions (e.g. reflecting off a fixed string end), they form a **Standing (Stationary) Wave** with fixed zero-amplitude **Nodes** spaced $\\frac{\\lambda}{2}$ apart and maximum **Antinodes** midway between. For a stretched string of length $L$, tension $T$, and linear mass density $\\mu = m/L$:\n$$v = \\sqrt{\\frac{T}{\\mu}}, \\qquad f_n = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}$$',
      },
      {
        heading: '3. Young’s Double-Slit Interference & Thin Films',
        explanation:
          'Coherent light (same frequency, constant phase difference) passing through two narrow slits separated by $d$ creates equally spaced bright and dark fringes on a screen distance $D$ away:\n- **Constructive (Bright):** Path difference $= m\\lambda$\n- **Destructive (Dark):** Path difference $= \\left(m + \\frac{1}{2}\\right)\\lambda$\n- **Fringe Separation:**\n  $$\\Delta y = \\frac{\\lambda D}{d}$$',
        formula: '\\Delta y = \\frac{\\lambda D}{d} \\qquad (\\text{Double-Slit Fringe Spacing})',
        keyIdea: 'Closer slits ($d\\downarrow$) or longer redder wavelength ($\\lambda\\uparrow$) make interference fringes WIDER ($\\Delta y\\uparrow$)!',
      },
      {
        heading: '4. Diffraction Gratings & Polarization',
        explanation:
          '- **Diffraction Grating ($N$ lines per mm):** Slit spacing $d = \\frac{1}{N}$ (convert lines/mm to lines/m!). Sharp principal maxima occur at:\n  $$d\\sin\\theta = n\\lambda \\qquad (n = 0, 1, 2, \\dots)$$\n  Max order observable occurs when $\\sin\\theta \\le 1 \\implies n_{\\max} = \\lfloor d / \\lambda \\rfloor$.\n- **Polarization (Proof that light is TRANSVERSE!):** Sound cannot be polarized because it is longitudinal. Unpolarized light through a first polarizer drops to **$50\\%$** intensity ($I_1 = \\frac{1}{2}I_0$); passing a second analyzer rotated by angle $\\theta$ obeys **Malus’s Law**: **$I = I_1\\cos^2\\theta$**. Reflection off glass at **Brewster’s Angle $\\tan\\theta_B = n$** produces 100% polarized reflected light!',
        formula: 'd\\sin\\theta = n\\lambda, \\qquad I = I_{\\max}\\cos^2\\theta \\text{ (Malus)}',
      },
    ],
    commonMistakes: [
      'Forgetting to convert grating ruling like `500 lines/mm` into $d = \\frac{10^{-3}}{500} = 2.0\\times 10^{-6}\\,\\text{m}$ before plugging into $d\\sin\\theta = n\\lambda$.',
      'Applying Malus’s Law $I_0\\cos^2\\theta$ directly to *unpolarized* light passing the first filter—the first polarizer always cuts unpolarized intensity cleanly in half ($0.5 I_0$)!',
      'Confusing **Node-to-Node** distance ($\\lambda/2$) with full wavelength $\\lambda$ on a standing wave.',
    ],
    workedExamples: [
      {
        id: 'phy-wav-ex1',
        title: 'SHM Speed, Acceleration & Potential Energy Fraction',
        problem: 'A particle oscillates in SHM with amplitude $A = 0.10\\,\\text{m}$ and frequency $f = 2.0\\,\\text{Hz}$. Find its speed and acceleration magnitude when $x = 0.06\\,\\text{m}$.',
        solution:
          '1. $\\omega = 2\\pi f = 4\\pi \\approx 12.57\\,\\text{rad/s}$.\n2. $v = \\omega\\sqrt{A^2 - x^2} = 4\\pi\\sqrt{0.10^2 - 0.06^2} = 4\\pi(0.08) \\approx \\mathbf{1.01\\text{ m/s}}$.\n3. $|a| = \\omega^2 x = (4\\pi)^2(0.06) \\approx \\mathbf{9.47\\text{ m/s}^2}$.',
      },
      {
        id: 'phy-wav-ex2',
        title: 'Diffraction Grating Highest Order & Angle',
        problem: 'Monochromatic laser light ($\\lambda = 600\\,\\text{nm}$) hits a diffraction grating with $500\\text{ lines/mm}$. Find the angle of the $n=2$ maximum and the highest order visible.',
        solution:
          '1. $d = \\frac{1\\times 10^{-3}\\,\\text{m}}{500} = 2.0 \\times 10^{-6}\\,\\text{m}$.\n2. For $n=2$: $\\sin\\theta_2 = \\frac{2(600\\times 10^{-9})}{2.0\\times 10^{-6}} = 0.60 \\implies \\theta_2 = \\mathbf{36.9^\\circ}$.\n3. Max order: $n_{\\max} \\le \\frac{d}{\\lambda} = \\frac{2000\\,\\text{nm}}{600\\,\\text{nm}} = 3.33 \\implies \\mathbf{n_{\\max} = 3}$.',
      },
      {
        id: 'phy-wav-ex3',
        title: 'Two Polarizers & Malus’s Law',
        problem: 'Unpolarized sunlight of intensity $I_0 = 800\\,\\text{W/m}^2$ passes through two polarizers whose transmission axes differ by $60^\\circ$. Find the transmitted intensity.',
        solution:
          '1. After first polarizer: $I_1 = \\frac{1}{2}(800) = 400\\,\\text{W/m}^2$.\n2. After second polarizer (Malus): $I_2 = 400\\cos^2(60^\\circ) = 400(0.5)^2 = \\mathbf{100\\text{ W/m}^2}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-wav-q1',
        difficulty: 'Foundation',
        prompt: 'In Young’s double-slit experiment with $\\lambda = 500\\,\\text{nm}$, $d = 0.25\\,\\text{mm}$, and screen $D = 2.0\\,\\text{m}$, find the fringe separation $\\Delta y$.',
        hint: 'Convert all lengths to metres and apply $\\Delta y = \\lambda D / d$.',
        answer: '$\\Delta y = \\frac{(500\\times 10^{-9})(2.0)}{0.25\\times 10^{-3}} = \\mathbf{4.0\\times 10^{-3}\\text{ m} = 4.0\\text{ mm}}$.',
      },
      {
        id: 'phy-wav-q2',
        difficulty: 'Standard',
        prompt: 'At what displacement $x$ (as a fraction of amplitude $A$) is a spring oscillator’s kinetic energy equal to its elastic potential energy?',
        hint: 'Set $\\frac{1}{2}kx^2 = \\frac{1}{2}E_{\\text{total}} = \\frac{1}{2}\\left(\\frac{1}{2}kA^2\\right)$.',
        answer: '$x^2 = \\frac{A^2}{2} \\implies \\mathbf{x = \\pm\\frac{A}{\\sqrt{2}} \\approx \\pm 0.707 A}$.',
      },
      {
        id: 'phy-wav-q3',
        difficulty: 'Standard',
        prompt: 'A $0.80\\,\\text{m}$ guitar string ($\\mu = 2.0\\times 10^{-3}\\,\\text{kg/m}$) is tuned to fundamental $f_1 = 250\\,\\text{Hz}$. What is the tension $T$ in the string?',
        hint: 'First find wave speed $v = 2 L f_1$, then use $T = \\mu v^2$.',
        answer: '$\\lambda_1 = 2(0.80) = 1.60\\,\\text{m} \\implies v = 250(1.60) = 400\\,\\text{m/s}$. Tension $T = (2.0\\times 10^{-3})(400^2) = \\mathbf{320\\text{ N}}$.',
      },
      {
        id: 'phy-wav-q4',
        difficulty: 'Exam',
        prompt: 'What is Brewster’s polarizing angle for sunlight reflecting off water ($n = 1.33$), and what geometric angle separates the reflected and refracted rays at that exact angle?',
        hint: 'Apply $\\tan\\theta_B = n$ and Snell’s Law.',
        answer: '$\\theta_B = \\arctan(1.33) \\approx \\mathbf{53.1^\\circ}$. At Brewster’s angle, reflected and refracted rays are strictly perpendicular (**$90^\\circ$** apart)!',
      },
    ],
    quickRecap: [
      'SHM $a = -\\omega^2 x$ swaps kinetic and potential energy cleanly at total energy $\\frac{1}{2}m\\omega^2 A^2$.',
      'Standing waves space adjacent nodes $\\lambda/2$ apart.',
      'Double-slit spacing $\\Delta y = \\lambda D/d$; grating maxima obey $d\\sin\\theta = n\\lambda$.',
      'Polarization proves light is transverse; Malus’s Law gives $I = I_1\\cos^2\\theta$.',
    ],
  },

  'phy-v-electrostatics': {
    topicId: 'phy-v-electrostatics',
    overview:
      'Electrostatics studies stationary electric charges and the invisible fields surrounding them—explaining lightning strikes, photocopiers, touchscreen displays, and energy-storing **capacitors** inside every electronic circuit.\n\nIn this guide you will master **Coulomb’s Law**, **Gauss’s Law** for symmetric charge distributions, **Electric Potential vs Field Strength**, and **Parallel-Plate Capacitors, Dielectrics, and Series/Parallel Combinations**.',
    sections: [
      {
        heading: '1. Coulomb’s Law & Electric Field Intensity ($E$)',
        explanation:
          'Two point charges $q_1, q_2$ separated by $r$ exert a force obeying the inverse-square law:\n$$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2} = k\\frac{q_1 q_2}{r^2}, \\qquad k \\approx 8.99 \\times 10^9\\,\\text{N}\\cdot\\text{m}^2/\\text{C}^2$$\nThe **Electric Field $\\mathbf{E} = \\frac{\\mathbf{F}}{q}$** ($\\text{N/C}$ or $\\text{V/m}$) points *away* from positive charges and *toward* negatives. For a point charge, $E = \\frac{kQ}{r^2}$. Inside a uniform parallel-plate field separated by $d$ with voltage $V$: **$E = \\frac{V}{d}$**.',
        formula: 'F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}, \\qquad E_{\\text{parallel plates}} = \\frac{V}{d}',
      },
      {
        heading: '2. Gauss’s Law (Symmetry Shortcut)',
        explanation:
          'Carl Friedrich Gauss discovered that total electric flux piercing any closed surface equals the enclosed charge divided by $\\varepsilon_0$:\n$$\\Phi_E = \\oint \\mathbf{E}\\cdot d\\mathbf{A} = \\frac{Q_{\\text{enclosed}}}{\\varepsilon_0}$$\n- **Outside a charged sphere ($r > R$):** Acts exactly like a point charge at the centre ($E = \\frac{kQ}{r^2}$).\n- **Inside a hollow metal conductor:** $Q_{\\text{enclosed}} = 0 \\implies \\mathbf{E = 0}$ everywhere inside (**Faraday Cage**)!',
        keyIdea: 'Electric field inside ANY static conductor in equilibrium is ZERO—which is why cars and metal shielding protect you from lightning!',
      },
      {
        heading: '3. Electric Potential ($V$) & Equipotentials',
        explanation:
          'While $\\mathbf{E}$ is a vector, **Electric Potential $V$** (Volts $= \\text{J/C}$) is a **scalar** (simply add values algebraically without resolving arrows!):\n$$V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r}, \\qquad E = -\\frac{dV}{dr}$$\nWork done moving charge $q$ between potentials $V_A$ and $V_B$ is **$W = q(V_B - V_A)$**. Zero work is done walking along an **equipotential surface**, which is always perpendicular to electric field lines.',
        formula: 'V = \\frac{kQ}{r}, \\qquad W = q\\,\\Delta V, \\qquad E = -\\frac{dV}{dr}',
      },
      {
        heading: '4. Capacitors, Dielectrics & Stored Energy',
        explanation:
          'A **capacitor** stores charge $Q = C V$ (Farads) and electric field energy:\n- **Parallel-plate capacitance:** $C = \\frac{\\varepsilon_0 \\varepsilon_r A}{d}$ (inserting a **dielectric** of relative permittivity $\\varepsilon_r > 1$ boosts capacitance by $\\varepsilon_r$!).\n- **Stored Energy:** $U = \\frac{1}{2}Q V = \\frac{1}{2}C V^2 = \\frac{Q^2}{2C}$.\n- **Combinations (OPPOSITE to resistors!):**\n  - **Parallel:** Same $V$, charges add $\\implies \\mathbf{C_{\\text{eq}} = C_1 + C_2}$\n  - **Series:** Same $Q$, voltages add $\\implies \\mathbf{\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2}}$',
        formula: 'C = \\frac{\\varepsilon_0\\varepsilon_r A}{d}, \\qquad U = \\frac{1}{2}CV^2, \\qquad C_{\\text{parallel}} = C_1 + C_2',
        keyIdea: 'Series capacitors behave mathematically like parallel resistors ($1/C$); parallel capacitors simply add ($C_1 + C_2$)!',
      },
    ],
    commonMistakes: [
      'Forgetting that Electric Field $\\mathbf{E}$ is a **vector** (must resolve components and directions) whereas Potential $V$ is a **scalar** (just add with $+/-$ signs!).',
      'Using $E \\propto 1/r^2$ inside a hollow conducting sphere—inside, $E = 0$ and $V$ stays constant equal to the surface potential!',
      'Using resistor rules for capacitors (adding series capacitors directly instead of $1/C_{\\text{eq}} = 1/C_1 + 1/C_2$).',
    ],
    workedExamples: [
      {
        id: 'phy-es-ex1',
        title: 'Null Electric Field Point Between Two Positive Charges',
        problem: 'Charges $q_1 = +4\\,\\mu\\text{C}$ (at $x = 0$) and $q_2 = +16\\,\\mu\\text{C}$ (at $x = 3.0\\,\\text{m}$) lie on a line. Where is the net electric field zero?',
        solution:
          '1. Between them at distance $x$ from $q_1$, the two fields point opposite and cancel when $E_1 = E_2$:\n   $\\frac{k(4)}{x^2} = \\frac{k(16)}{(3 - x)^2}$.\n2. Take positive square roots: $\\frac{2}{x} = \\frac{4}{3 - x} \\implies 4x = 6 - 2x \\implies 6x = 6 \\implies \\mathbf{x = 1.0\\text{ m}}$ from $q_1$.',
      },
      {
        id: 'phy-es-ex2',
        title: 'Parallel-Plate Capacitor Energy & Dielectric Insertion',
        problem: 'A $10\\,\\mu\\text{F}$ air capacitor is charged to $100\\,\\text{V}$ and then **disconnected** from the battery. A dielectric ($\\varepsilon_r = 4$) fills the gap. Find new capacitance, voltage, and energy.',
        solution:
          '1. New $C\' = \\varepsilon_r C = 4(10) = \\mathbf{40\\,\\mu\\text{F}}$.\n2. Because it is **disconnected**, charge $Q = CV = (10\\,\\mu\\text{F})(100\\,\\text{V}) = 1000\\,\\mu\\text{C}$ stays fixed!\n3. New voltage $V\' = \\frac{Q}{C\'} = \\frac{1000}{40} = \\mathbf{25\\text{ V}}$.\n4. New energy $U\' = \\frac{1}{2}Q V\' = \\frac{1}{2}(10^{-3})(25) = \\mathbf{0.0125\\text{ J}}$ (down from $0.050\\text{ J}$—the field pulled the dielectric slab inside!).',
      },
      {
        id: 'phy-es-ex3',
        title: 'Mixed Series–Parallel Capacitor Network',
        problem: 'Two $6\\,\\mu\\text{F}$ capacitors in series are connected in parallel with a $3\\,\\mu\\text{F}$ capacitor across $12\\,\\text{V}$. Find total capacitance and total stored charge.',
        solution:
          '1. Series pair: $\\frac{1}{C_s} = \\frac{1}{6} + \\frac{1}{6} = \\frac{1}{3} \\implies C_s = 3\\,\\mu\\text{F}$.\n2. In parallel with $3\\,\\mu\\text{F}$: $C_{\\text{total}} = 3 + 3 = \\mathbf{6\\,\\mu\\text{F}}$.\n3. Total charge $Q = C_{\\text{total}} V = 6\\,\\mu\\text{F} \\times 12\\,\\text{V} = \\mathbf{72\\,\\mu\\text{C}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-es-q1',
        difficulty: 'Foundation',
        prompt: 'An electron ($e = 1.60\\times 10^{-19}\\,\\text{C}$) sits midway between two horizontal plates $2.0\\,\\text{cm}$ apart held at $400\\,\\text{V}$. Find the electric force on the electron.',
        hint: 'First compute $E = V/d$ (with $d$ in metres), then $F = eE$.',
        answer: '$E = \\frac{400}{0.02} = 20{,}000\\,\\text{V/m}$; $F = (1.60\\times 10^{-19})(20{,}000) = \\mathbf{3.2 \\times 10^{-15}\\text{ N}}$.',
      },
      {
        id: 'phy-es-q2',
        difficulty: 'Standard',
        prompt: 'Charges $+5\\,\\mu\\text{C}$ and $-3\\,\\mu\\text{C}$ are placed at two corners of an equilateral triangle of side $0.30\\,\\text{m}$. Calculate the net electric potential $V$ at the third corner.',
        hint: 'Potential is a scalar: add $V_1 + V_2 = k(q_1 + q_2)/r$.',
        answer: '$V = \\frac{8.99\\times 10^9 (5 - 3)\\times 10^{-6}}{0.30} \\approx \\mathbf{5.99 \\times 10^4\\text{ V} = 59.9\\text{ kV}}$.',
      },
      {
        id: 'phy-es-q3',
        difficulty: 'Standard',
        prompt: 'A parallel-plate capacitor has area $0.04\\,\\text{m}^2$ and air gap $1.0\\,\\text{mm}$ ($\\varepsilon_0 = 8.85\\times 10^{-12}\\,\\text{F/m}$). Find its capacitance and energy stored when charged to $500\\,\\text{V}$.',
        hint: 'Compute $C = \\varepsilon_0 A / d$, then $U = \\frac{1}{2}CV^2$.',
        answer: '$C = \\frac{8.85\\times 10^{-12}(0.04)}{1.0\\times 10^{-3}} = \\mathbf{3.54\\times 10^{-10}\\text{ F} = 354\\text{ pF}}$; $U = \\frac{1}{2}(3.54\\times 10^{-10})(500^2) = \\mathbf{4.43 \\times 10^{-5}\\text{ J}}$.',
      },
      {
        id: 'phy-es-q4',
        difficulty: 'Exam',
        prompt: 'A $4\\,\\mu\\text{F}$ capacitor charged to $10\\,\\text{V}$ is disconnected and wired in parallel to an uncharged $6\\,\\mu\\text{F}$ capacitor. Find the final common voltage and explain why total electrostatic energy drops.',
        hint: 'Conserve total charge $Q_{\\text{total}} = Q_1 + 0$ across $C_{\\text{total}} = 4 + 6\\,\\mu\\text{F}$.',
        answer: '$Q = 4\\,\\mu\\text{F} \\times 10\\,\\text{V} = 40\\,\\mu\\text{C}$. Common voltage $V_f = \\frac{40}{4 + 6} = \\mathbf{4.0\\text{ V}}$. Initial energy $= \\frac{1}{2}(4)(100) = 200\\,\\mu\\text{J}$; final energy $= \\frac{1}{2}(10)(16) = 80\\,\\mu\\text{J}$—the missing $120\\,\\mu\\text{J}$ was dissipated as heat/sparks in the connecting wires as charge surged!',
      },
    ],
    quickRecap: [
      'Electric field $\\mathbf{E}$ is a vector ($kQ/r^2$); Electric potential $V$ is a scalar ($kQ/r$).',
      'Inside a static conductor or Faraday cage, $E = 0$ and $V$ is constant.',
      'Parallel-plate capacitor: $C = \\varepsilon_0\\varepsilon_r A / d$, energy $U = \\frac{1}{2}CV^2$.',
      'Capacitors add in parallel ($C_1 + C_2$) and combine as reciprocals in series.',
    ],
  },

  'phy-v-instruments': {
    topicId: 'phy-v-instruments',
    overview:
      'Physics only advances as far as its instruments can measure. In Form V practicals (and NECTA Paper 3), misreading a micrometer by a single half-millimetre line or ignoring a zero error ruins an entire experiment! This guide teaches exact reading formulas, least-count rules, and safe setup procedures for **Vernier Calipers**, **Micrometer Screw Gauges**, **Thermometers/Calorimeters**, **Oscilloscopes**, and **Electroscopes**.',
    sections: [
      {
        heading: '1. Vernier Calipers (Least Count $= 0.1\\,\\text{mm}$ / $0.01\\,\\text{cm}$)',
        explanation:
          'A standard Vernier caliper splits $9\\,\\text{mm}$ on the main scale into $10$ Vernier divisions ($0.9\\,\\text{mm}$ each), creating a **Least Count (LC)** of $1.0 - 0.9 = 0.1\\,\\text{mm} = 0.01\\,\\text{cm}$.\n### 3-Step Reading Rule\n1. **Main Scale Reading (MSR):** Read the last main scale mark just *to the left* of the Vernier `0` mark.\n2. **Vernier Scale Reading (VSR):** Find the single Vernier mark $n$ lining up squarely with any main scale mark, and multiply $n \\times 0.01\\,\\text{cm}$.\n3. **Zero Error Correction:** $\\text{True Reading} = (\\text{MSR} + \\text{VSR}) - \\text{Zero Error}$.',
        formula: '\\text{True} = \\text{MSR} + (n \\times \\text{LC}) - \\text{Zero Error}',
      },
      {
        heading: '2. Micrometer Screw Gauge (Least Count $= 0.01\\,\\text{mm}$)',
        explanation:
          'Used for thin wires and ball bearings: one full turn of the $50$-division circular thimble advances the spindle by **$0.5\\,\\text{mm}$ pitch**, giving **Least Count $= \\frac{0.5\\,\\text{mm}}{50} = 0.01\\,\\text{mm}$**.\n1. **Sleeve (Main) Scale:** Read full millimetres **AND check carefully for the half-millimetre ($0.5\\,\\text{mm}$) mark** visible below the datum line!\n2. **Thimble Scale:** Read the division $n$ aligned with the datum line ($n \\times 0.01\\,\\text{mm}$).\n3. **Ratchet Stop:** Always tighten using the friction **ratchet knob** (clicks gently) so you never crush soft copper wire!',
        keyIdea: 'Watch carefully on micrometers for the half-mm (`0.5 mm`) tick mark after the whole mm mark—missing it shifts your reading by `0.50 mm`!',
      },
      {
        heading: '3. Mechanics, Thermal, Wave & Electrostatic Instruments',
        explanation:
          '- **Stopwatch & Pendulum:** Time **20 oscillations** instead of 1 (cuts human reaction time error by $20\\times$!), counting from the centre equilibrium point as a fiducial mark.\n- **Thermometers & Calorimetry:** Stir continuously before reading at eye level (no parallax); lag calorimeters with cotton wool to cut heat loss.\n- **Cathode Ray Oscilloscope (CRO):** Measure peak-to-peak voltage $V_{pp} = \\text{vertical divs} \\times (\\text{V/div})$ and period $T = \\text{horizontal divs} \\times (\\text{time/div})$.\n- **Gold-Leaf Electroscope:** Leaf divergence angle measures potential; test unknown charge sign by watching whether bringing a known charge makes leaves **diverge further** (same sign!).',
      },
    ],
    commonMistakes: [
      'Missing the `0.5 mm` bottom tick on a micrometer sleeve (e.g. writing `3.22 mm` instead of `3.72 mm`).',
      'Adding a **positive zero error** instead of **subtracting** it from the observed reading.',
      'Forgetting to convert CRO time-base from $\\text{ms/div}$ ($10^{-3}\\,\\text{s}$) before calculating $f = 1/T$.',
    ],
    workedExamples: [
      {
        id: 'phy-instv-ex1',
        title: 'Vernier Caliper with Negative Zero Error',
        problem: 'When jaws touch, the Vernier `0` is left of `0` with the 8th Vernier mark aligned (zero error $= -0.02\\,\\text{cm}$). Measuring a block gives MSR $= 2.4\\,\\text{cm}$ and VSR mark $6$. Find the true width.',
        solution:
          'Observed $= 2.4 + 6(0.01) = 2.46\\,\\text{cm}$.\nTrue $= 2.46 - (-0.02) = \\mathbf{2.48\\text{ cm}}$.',
      },
      {
        id: 'phy-instv-ex2',
        title: 'Micrometer Reading on a Thin Copper Wire',
        problem: 'A micrometer shows $2\\,\\text{mm}$ plus one $0.5\\,\\text{mm}$ sub-mark visible on the sleeve, and thimble division $34$ aligned. Zero error is $+0.03\\,\\text{mm}$. Find the true diameter.',
        solution:
          'Observed $= 2.50 + 34(0.01) = 2.84\\,\\text{mm}$.\nTrue diameter $= 2.84 - (+0.03) = \\mathbf{2.81\\text{ mm}}$.',
      },
      {
        id: 'phy-instv-ex3',
        title: 'Reading Amplitude & Frequency from a CRO Screen',
        problem: 'A sine wave spans $4.0\\,\\text{divs}$ peak-to-peak vertically (gain $2.0\\,\\text{V/div}$) and 1 full cycle spans $5.0\\,\\text{divs}$ horizontally (time-base $2.0\\,\\text{ms/div}$). Find peak voltage $V_0$ and frequency $f$.',
        solution:
          '1. $V_{pp} = 4.0 \\times 2.0 = 8.0\\,\\text{V} \\implies$ Peak $V_0 = \\frac{8.0}{2} = \\mathbf{4.0\\text{ V}}$.\n2. $T = 5.0 \\times 2.0\\,\\text{ms} = 10.0\\,\\text{ms} = 0.010\\,\\text{s} \\implies f = \\frac{1}{0.010} = \\mathbf{100\\text{ Hz}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-instv-q1',
        difficulty: 'Foundation',
        prompt: 'A micrometer has a $0.5\\,\\text{mm}$ pitch and $50$ divisions on the circular scale. State its least count in millimetres and metres.',
        hint: 'Divide pitch by number of divisions.',
        answer: '$\\text{LC} = \\frac{0.5\\,\\text{mm}}{50} = \\mathbf{0.01\\text{ mm}} = \\mathbf{1.0 \\times 10^{-5}\\text{ m}}$.',
      },
      {
        id: 'phy-instv-q2',
        difficulty: 'Standard',
        prompt: 'A Vernier caliper has $0.01\\,\\text{cm}$ least count and zero error $+0.04\\,\\text{cm}$. A cylinder reading has MSR $= 3.1\\,\\text{cm}$ and the 7th Vernier line aligned. Find the true diameter.',
        hint: 'Observed $= 3.1 + 0.07$; subtract $+0.04$.',
        answer: '$3.17 - 0.04 = \\mathbf{3.13\\text{ cm}}$.',
      },
      {
        id: 'phy-instv-q3',
        difficulty: 'Standard',
        prompt: 'Why should you always measure the diameter of a wire with a micrometer at three different positions and two perpendicular orientations at each spot?',
        hint: 'Think about manufacturing imperfections in wires.',
        answer: 'To average out **non-circularity (ellipticity)** and **thickness variations** along the wire, reducing random error.',
      },
      {
        id: 'phy-instv-q4',
        difficulty: 'Exam',
        prompt: 'An uncharged gold-leaf electroscope has a positively charged rod brought *near* (not touching) its cap, and then the cap is briefly earthed while the rod stays near. What charge remains on the leaves once earth and rod are removed?',
        hint: 'Trace induction: negative electrons are drawn to the cap, positive repulsion on leaves is neutralized by earth.',
        answer: 'Negative electrons flow up from Earth to neutralize the repelled positive leaves. Removing the earth wire traps excess electrons, and removing the rod leaves the electroscope **negatively charged** (leaves diverge!).',
      },
    ],
    quickRecap: [
      'Vernier LC $= 0.01\\,\\text{cm}$; Micrometer LC $= 0.01\\,\\text{mm}$ (watch the $0.5\\,\\text{mm}$ sleeve tick!).',
      'Always apply $\\text{True} = \\text{Observed} - \\text{Zero Error}$ (respecting the sign).',
      'Time 20+ oscillations at the centre mark to cut reaction error.',
      'CRO traces measure $V_0 = \\frac{1}{2}V_{pp}$ and $f = 1/T$ from screen grid divisions.',
    ],
  },

  'phy-v-efficacy': {
    topicId: 'phy-v-efficacy',
    overview:
      'Knowing *how* to read an instrument is step one; knowing **which** instrument or method gives the cleanest data for a given range and accuracy is step two (**Efficacy Analysis**). Should you measure a wire’s thickness with a metre rule ($1\\,\\text{mm}$), a Vernier caliper ($0.1\\,\\text{mm}$), or a micrometer ($0.01\\,\\text{mm}$)? Should you measure $g$ by dropping a ball from $1\\,\\text{m}$ with a stopwatch or swinging a $1.2\\,\\text{m}$ pendulum over 20 cycles?\n\nThis guide trains you to compare **sensitivity, range, percentage uncertainty, systematic bias, and environmental disturbance** across Form V methods.',
    sections: [
      {
        heading: '1. Matching Instrument Least Count to Measurement Size',
        explanation:
          'A good rule of thumb in experimental physics is keeping each measurement’s percentage uncertainty below **$1\\text{–}2\\%$**:\n- **Metre rule ($\\pm 0.5\\,\\text{mm}$):** Great for lengths $\\ge 10\\,\\text{cm}$ ($\\le 0.5\\%$ error); terrible for a $1\\,\\text{mm}$ wire ($50\\%$ error!).\n- **Vernier Caliper ($\\pm 0.1\\,\\text{mm}$):** Ideal for $1\\text{–}15\\,\\text{cm}$ pipes, internal bore holes, and step depths.\n- **Micrometer Screw Gauge ($\\pm 0.01\\,\\text{mm}$):** Essential for $0.1\\text{–}25\\,\\text{mm}$ wires and sheets—but too narrow in range for anything $> 25\\,\\text{mm}$!',
        keyIdea: 'High precision usually means narrow range—pick the finest instrument whose range still fits the object!',
      },
      {
        heading: '2. Comparing Experimental Methods for the Same Quantity',
        explanation:
          'Consider measuring **$g$**:\n- **Direct Free-Fall with Stopwatch ($1\\,\\text{m}$ drop):** Takes $0.45\\,\\text{s}$; human reaction time ($\\pm 0.2\\,\\text{s}$) causes a massive **$44\\%$ error in $t$** and **$88\\%$ error in $g$**!\n- **Electronic Light Gate Drop:** Precision $\\pm 0.001\\,\\text{s}$ ($0.2\\%$ error), beating reaction time completely.\n- **Simple Pendulum (20 cycles, $L = 1.0\\,\\text{m}$):** $20T \\approx 40\\,\\text{s}$, so reaction time $\\pm 0.2\\,\\text{s}$ is only **$0.5\\%$ error**—giving $g$ within $1\\%$ using just string and a manual stopwatch!',
      },
      {
        heading: '3. Eliminating Systematic Bias via Graphs & Cooling Corrections',
        explanation:
          '- **Gradient Method vs Single-Point Formula:** Never calculate $g$ from one $(L, T)$ pair alone! Plotting $T^2$ vs $L$ cancels out any constant zero error in $L$ (which merely shifts the $y$-intercept) because the **slope $\\frac{4\\pi^2}{g}$ stays exact**!\n- **Method of Mixtures Calorimetry:** Pre-cooling below room temperature by $\\Delta T/2$ and heating to $+\\Delta T/2$ balances heat gained from the room against heat lost to the room.',
        formula: '\\text{Slope of } T^2\\text{ vs }L = \\frac{4\\pi^2}{g} \\quad (\\text{cancels constant zero-offset in } L!)',
      },
    ],
    commonMistakes: [
      'Confusing **high sensitivity** (large needle movement per tiny change) with **wide range**—they usually trade off against each other.',
      'Averaging single-point ratio calculations $y/x$ instead of fitting a straight-line gradient when a systematic zero error exists.',
      'Measuring a $2\\,\\text{mm}$ metal ball with a metre rule when a micrometer cuts percentage error by $100\\times$.',
    ],
    workedExamples: [
      {
        id: 'phy-effv-ex1',
        title: 'Choosing Between Metre Rule, Vernier & Micrometer',
        problem: 'Which instrument should measure (a) thickness of a $0.60\\,\\text{mm}$ nichrome wire, (b) inner diameter of a $2.4\\,\\text{cm}$ beaker tube, (c) $1.20\\,\\text{m}$ pendulum length?',
        solution:
          '(a) **Micrometer** ($0.01/0.60 \\approx 1.7\\%$ vs Vernier $17\\%$).\n(b) **Vernier Caliper** (inside upper jaws measure internal bore cleanly to $0.1\\,\\text{mm}$).\n(c) **Metre Rule / Tape** (fits long length $>1\\,\\text{m}$ to $<0.1\\%$).',
      },
      {
        id: 'phy-effv-ex2',
        title: 'Why $T^2$ vs $L$ Beats Single-Reading Calculation of $g$',
        problem: 'A student measures pendulum length $L$ to the *bottom* of the bob instead of its centre of mass, adding a constant error $+r$. Explain which method still recovers true $g$.',
        solution:
          'Writing $L_{\\text{meas}} = L_{\\text{true}} + r$, we get $T^2 = \\frac{4\\pi^2}{g}L_{\\text{meas}} - \\frac{4\\pi^2 r}{g}$. A single formula division gets $g$ wrong, whereas plotting $T^2$ vs $L_{\\text{meas}}$ keeps the exact slope **$\\frac{4\\pi^2}{g}$** and even reveals the bob radius $r$ from the intercept!',
      },
      {
        id: 'phy-effv-ex3',
        title: 'Evaluating Thermocouple vs Mercury Thermometer',
        problem: 'Compare a liquid-in-glass thermometer and a thermocouple for measuring a small hot flame rapidly.',
        solution:
          'A glass thermometer has high thermal mass (cools a tiny sample), slow response, and breaks above $360^\\circ\\text{C}$. A **thermocouple** has tiny tip heat capacity, responds in milliseconds, reads electronically, and spans $-200^\\circ\\text{C}$ to $>1000^\\circ\\text{C}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-effv-q1',
        difficulty: 'Foundation',
        prompt: 'Compute the percentage error of measuring a $4.0\\,\\text{mm}$ steel sphere with (a) a Vernier caliper ($\\pm 0.1\\,\\text{mm}$) and (b) a micrometer ($\\pm 0.01\\,\\text{mm}$).',
        hint: 'Compute $(\\text{LC} / 4.0) \\times 100\\%$.',
        answer: '(a) Vernier: $\\frac{0.1}{4.0}\\times 100\\% = \\mathbf{2.5\\%}$; (b) Micrometer: $\\frac{0.01}{4.0}\\times 100\\% = \\mathbf{0.25\\%}$ ($10\\times$ sharper!).',
      },
      {
        id: 'phy-effv-q2',
        difficulty: 'Standard',
        prompt: 'Why does timing $20$ pendulum oscillations with a $\\pm 0.2\\,\\text{s}$ stopwatch yield a much more accurate $T$ than timing $1$ oscillation 20 separate times and averaging?',
        hint: 'Count how many start/stop reaction errors happen in each protocol!',
        answer: 'Timing 20 continuous cycles suffers reaction error **once** ($0.2\\,\\text{s} / 20 = \\pm 0.01\\,\\text{s}$ per period); timing 1 cycle 20 separate times suffers 20 independent starts and stops, reducing error only by $1/\\sqrt{20} \\approx 4.5\\times$ instead of $20\\times$.',
      },
      {
        id: 'phy-effv-q3',
        difficulty: 'Standard',
        prompt: 'Compare using an **optical diffraction grating** vs a **Young’s double slit** to measure the wavelength $\\lambda$ of a sodium lamp.',
        hint: 'Compare fringe brightness, sharpness, and angular separation.',
        answer: 'Double-slit fringes are dim, blurry, and tightly spaced (hard to measure $\\Delta y$ accurately). A **diffraction grating** focuses thousands of slits into razor-sharp, bright narrow lines spread over large angles $\\theta$, achieving $<0.5\\%$ accuracy.',
      },
      {
        id: 'phy-effv-q4',
        difficulty: 'Exam',
        prompt: 'In an electrical method to measure specific heat capacity $c$ of a metal block ($V I t = m c \\Delta T + H_{\\text{loss}}$), explain how running a second trial at double power $2VI$ over the exact same time $t$ and temperature rise $\\Delta T$ eliminates unknown heat loss $H_{\\text{loss}}$.',
        hint: 'Write the two equations with different masses $m_1, m_2$ (same $\\Delta T$ and $t$, so same $H_{\\text{loss}}$) and subtract!',
        answer: 'Run 1: $V_1 I_1 t = m_1 c \\Delta T + H_{\\text{loss}}$. Run 2 (same $t, \\Delta T$, so identical $H_{\\text{loss}}$): $V_2 I_2 t = m_2 c \\Delta T + H_{\\text{loss}}$. Subtracting cancels $H_{\\text{loss}}$ completely: **$c = \\frac{(V_2 I_2 - V_1 I_1)t}{(m_2 - m_1)\\Delta T}$**!',
      },
    ],
    quickRecap: [
      'Choose the finest instrument whose range matches the target to keep percentage error $< 1\\text{–}2\\%$.',
      'Plotting linearised graphs eliminates constant zero errors through the slope.',
      'Continuous $N$-cycle timing beats single-cycle timing because start/stop reaction error divides by $N$.',
      'Equal-temperature subtraction trials cancel unknown heat losses in calorimetry.',
    ],
  },

  'phy-v-experiments': {
    topicId: 'phy-v-experiments',
    overview:
      'Physics is an experimental science—theories stand or fall in the laboratory. In Form V, you design controlled practicals across mechanics, thermal physics, waves, and electrostatics, linearise curved equations into straight-line graphs ($y = mx + c$), calculate error bars on slopes using Python/spreadsheets, and write publication-clear reports.\n\nThis guide connects directly to our **3D Pendulum Lab**, **2D Mechanics Lab**, and **Python Code Lab**.',
    sections: [
      {
        heading: '1. Variables, Controls & Tabulation Standards',
        explanation:
          'Every strong experiment identifies:\n- **Independent variable:** The one you deliberately vary (5–7 evenly spaced values).\n- **Dependent variable:** What you measure in response (repeat 2–3 times and average!).\n- **Control variables:** Everything kept strictly fixed (e.g. small pendulum swing $<10^\\circ$, constant room draft).\n\nAlways put **quantity / unit** in column headers (`L / m`, `T^2 / s^2`), record raw data to the instrument’s **exact least count**, and keep consistent decimal places down each column.',
      },
      {
        heading: '2. Linearisation ($y = mx + c$) & Gradient Uncertainty',
        explanation:
          'Curved graphs are hard to verify by eye—so transform the physics equation into **$y = mx + c$**:\n- Pendulum $T = 2\\pi\\sqrt{L/g} \\implies T^2 = \\left(\\frac{4\\pi^2}{g}\\right)L$ (plot **$T^2$ vs $L$**, slope $= \\frac{4\\pi^2}{g}$).\n- Thermal radiation $P = k T^4 \\implies \\ln P = 4\\ln T + \\ln k$ (log–log slope $= 4$!).\n- Double-slit $\\Delta y = \\frac{\\lambda D}{d} \\implies$ plot **$\\Delta y$ vs $D$**, slope $= \\frac{\\lambda}{d}$.\n\nCompute gradient using a large triangle spanning **$>75\\%$ of the line** (never use two data table points directly unless they lie dead on the best-fit line!). Estimate gradient error from **max-slope and min-slope lines**: $\\Delta m = \\frac{m_{\\max} - m_{\\min}}{2}$.',
        formula: '\\Delta m = \\frac{m_{\\max} - m_{\\min}}{2}, \\qquad m_{\\text{OLS}} = \\frac{n\\sum xy - \\sum x\\sum y}{n\\sum x^2 - (\\sum x)^2}',
        keyIdea: 'Always draw the gradient triangle using points ON the best-fit line spaced far apart—never pick two raw table points!',
      },
      {
        heading: '3. ICT Data Analysis with Python / Spreadsheets',
        explanation:
          'Use Python or Excel to compute **Ordinary Least Squares (OLS)** best-fit slope, intercept, and $R^2$ goodness-of-fit in milliseconds (try our Python regression preset in Studio!). Remember: software gives precision, *you* supply the physics units and outlier judgement.',
        codeSnippet: 'L = [0.4, 0.6, 0.8, 1.0]\nT2 = [1.61, 2.42, 3.22, 4.03]\nn = len(L)\nslope = (n*sum(x*y for x,y in zip(L,T2)) - sum(L)*sum(T2)) / (n*sum(x*x for x in L) - sum(L)**2)\nprint("g =", round(4 * 3.14159265**2 / slope, 2))',
      },
      {
        heading: '4. Scientific Report Writing & Honest Error Discussion',
        explanation:
          'Structure: **Title & Aim $\\to$ Theory & Linearised Equation $\\to$ Apparatus & Procedure $\\to$ Data Table $\\to$ Graph & Slope Calculation $\\to$ Uncertainty & Sources of Error $\\to$ Conclusion**. When discussing errors, avoid vague complaints like "human error"—name *specific physical causes* (e.g., "air drag damped large oscillations", "thermal lag in thermometer bulb") and state *which direction* they bias the result!',
      },
    ],
    commonMistakes: [
      'Computing graph slope from two close points in the raw data table instead of two widely separated points read off the drawn best-fit line.',
      'Dropping units in table headers or writing inconsistent trailing decimals (e.g. `1.2`, `1.45`, `1.7`).',
      'Forcing a best-fit line through $(0, 0)$ when a small zero error or end correction creates a real non-zero $y$-intercept.',
    ],
    workedExamples: [
      {
        id: 'phy-expv-ex1',
        title: 'Extracting $g$ & Error Bar from Max/Min Best-Fit Slopes',
        problem: 'A $T^2$ vs $L$ graph gives best-fit slope $m = 4.03\\,\\text{s}^2/\\text{m}$, steepest acceptable line $m_{\\max} = 4.19$, shallowest $m_{\\min} = 3.87$. Find $g \\pm \\Delta g$.',
        solution:
          '1. $g = \\frac{4\\pi^2}{4.03} = 9.796\\,\\text{m/s}^2$.\n2. $\\Delta m = \\frac{4.19 - 3.87}{2} = 0.16\\,\\text{s}^2/\\text{m}$ ($\\approx 4.0\\%$). \n3. $\\Delta g = 0.040 \\times 9.80 \\approx 0.4\\,\\text{m/s}^2 \\implies \\mathbf{g = 9.8 \\pm 0.4\\text{ m/s}^2}$.',
      },
      {
        id: 'phy-expv-ex2',
        title: 'Linearising a Curved Power Law via Logarithms',
        problem: 'To test whether fluid sphere drag obeys $F = k v^n$, how should you plot $(v, F)$ measurements to find both $n$ and $k$?',
        solution:
          'Take logarithms: $\\ln F = n\\ln v + \\ln k$.\nPlot **$\\ln F$ on the vertical axis against $\\ln v$ on the horizontal axis**:\n- **Gradient** $= n$\n- **$y$-intercept** $c = \\ln k \\implies k = e^c$.',
      },
      {
        id: 'phy-expv-ex3',
        title: 'Writing a Specific Error-Source Analysis',
        problem: 'Explain why measuring $g$ with a heavy iron pendulum bob matches $9.81\\,\\text{m/s}^2$ better than a light ping-pong ball.',
        solution:
          'Air drag and buoyancy act upward on both spheres, but because the iron bob has much higher mass-to-area ratio, drag acceleration $F_d / m$ is tiny compared to $mg$, whereas for the hollow ping-pong ball air buoyancy and drag noticeably increase the measured period $T$, biasing $g$ low.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-expv-q1',
        difficulty: 'Foundation',
        prompt: 'A student records three repeat timings for 20 oscillations: $28.4\\,\\text{s}, 28.1\\,\\text{s}, 28.7\\,\\text{s}$. Calculate mean $20T$, single period $T$, and the spread uncertainty $\\Delta T$.',
        hint: 'Take the average and half-range $\\frac{\\max - \\min}{2}$, then divide both by $20$.',
        answer: 'Mean $20T = \\frac{28.4+28.1+28.7}{3} = 28.4\\,\\text{s} \\pm \\frac{28.7 - 28.1}{2} = 28.4 \\pm 0.3\\,\\text{s}$. Dividing by 20 gives **$T = 1.42 \\pm 0.02\\text{ s}$**.',
      },
      {
        id: 'phy-expv-q2',
        difficulty: 'Standard',
        prompt: 'How should you linearise the lens equation $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}$ to find focal length $f$ graphically from pairs of $(u, v)$?',
        hint: 'Rearrange into $\\frac{1}{v} = -\\frac{1}{u} + \\frac{1}{f}$.',
        answer: 'Plot **$\\frac{1}{v}$ against $\\frac{1}{u}$**: it forms a straight line of gradient **$-1$**, and both $x$- and $y$-intercepts equal **$\\frac{1}{f}$**.',
      },
      {
        id: 'phy-expv-q3',
        difficulty: 'Standard',
        prompt: 'In an experiment investigating Boyle’s Law ($PV = k$), what should you plot on the axes to obtain a straight line passing through the origin?',
        hint: 'Rewrite $P = k\\cdot (1/V)$.',
        answer: 'Plot **$P$ against $\\frac{1}{V}$** (or $1/P$ against $V$); the straight line passes through $(0,0)$ with slope $k$.',
      },
      {
        id: 'phy-expv-q4',
        difficulty: 'Exam',
        prompt: 'A student’s $T^2$ vs $L$ graph is a crisp straight line of slope $4.02\\,\\text{s}^2/\\text{m}$, but crosses the vertical $T^2$-axis at $+0.08\\,\\text{s}^2$ instead of $0$. Suggest one physical cause and state whether the computed $g$ is still valid.',
        hint: 'An intercept $+0.08\\,\\text{s}^2$ shifts $L$ by an extra uncounted length.',
        answer: 'Measuring string length $L$ only to the hook rather than to the centre of the spherical bob leaves $L_{\\text{true}} = L_{\\text{meas}} + r$, shifting the $T^2$-intercept upward by $+\\frac{4\\pi^2 r}{g} > 0$. Because the constant offset vanishes upon differentiation, **the slope $4.02$ still yields valid $g = 4\\pi^2/4.02 \\approx 9.82\\,\\text{m/s}^2$**!',
      },
    ],
    quickRecap: [
      'Always repeat dependent measurements and record table headers as `Quantity / Unit`.',
      'Linearise curves into $y = mx + c$ (using $T^2$ vs $L$, $1/v$ vs $1/u$, or $\\ln y$ vs $\\ln x$).',
      'Compute gradients from a wide triangle on the best-fit line, never raw table pairs.',
      'Estimate slope error $\\Delta m = (m_{\\max} - m_{\\min})/2$ and diagnose specific physical error sources.',
    ],
  },

  'phy-v-project': {
    topicId: 'phy-v-project',
    overview:
      'In Form V Physics, your research project moves beyond standard cookbook labs: you identify a genuine technical or community challenge (solar crop drying, passive house cooling, micro-hydro turbines, low-cost water filtration, or ultrasonic distance sensors), apply Form V physics laws to design a working **experimental prototype**, and test its early performance.\n\nThis guide walks through problem scoping, physical design sketches, material selection, and testing protocols ready for Form VI completion.',
    sections: [
      {
        heading: '1. Picking an Impactful Local Physics Prototype',
        explanation:
          'Great TIE Form V Physics projects build simple, measurable hardware out of affordable local materials:\n- **Solar Thermal Cooker / Crop Dryer:** Applies radiation absorption, greenhouse glass trapping, and insulation (Thermal Physics).\n- **Gravity-Fed Drip Irrigation Pressure Regulator:** Applies Torricelli’s theorem and Bernoulli continuity (Fluid Mechanics).\n- **Low-Cost Acoustic Resonance / Pipe Level Gauge:** Applies standing-wave pipes (Waves).\n- **Evaporative Clay-Pot Refrigerator (Zeer Pot):** Applies latent heat of vaporisation and convection.',
        keyIdea: 'Pick a prototype whose performance can be measured numerically (temperature $\\Delta T$, flow rate $\\text{L/s}$, efficiency $\\eta$) and tested against a control!',
      },
      {
        heading: '2. Blueprinting, Variables & Physics Equations',
        explanation:
          'Before cutting sheet metal or wood:\n1. Draw a **labelled schematic diagram** with dimensions and sensors.\n2. Write the **governing physics equations** predicting expected behaviour.\n3. Define clear **performance metrics** (e.g., thermal efficiency $\\eta = \\frac{m c \\Delta T}{I_{\\text{solar}} A t}$ or mechanical output power).',
      },
      {
        heading: '3. Bench Testing & Controlled Baseline Comparison',
        explanation:
          'Always test your prototype side-by-side against an unmodified **control setup** under identical weather or load conditions (e.g., solar dryer inside temperature vs open-sun tray temperature logged every 15 minutes). Document mechanical failures, air leaks, or sensor drift honestly—fixing those in Form VI is literally what earns top appraisal marks!',
      },
    ],
    commonMistakes: [
      'Building a decorative scale model that cannot actually be tested with thermometers, stopwatches, or multimeters.',
      'Testing a solar or wind prototype on one afternoon without comparing it against an open-air control baseline.',
      'Ignoring structural safety (sharp sheet metal, boiling steam pressure, or overloaded batteries).',
    ],
    workedExamples: [
      {
        id: 'phy-projv-ex1',
        title: 'Thermal Sizing of a Solar Box Dryer',
        problem: 'A prototype solar dryer box has glass area $0.50\\,\\text{m}^2$ receiving average solar irradiance $700\\,\\text{W/m}^2$. Estimate thermal energy captured in $1\\,\\text{hour}$ assuming $45\\%$ efficiency.',
        solution:
          '$E = \\eta \\cdot I \\cdot A \\cdot t = 0.45 \\times 700 \\times 0.50 \\times 3600 = \\mathbf{567{,}000\\text{ J} = 567\\text{ kJ}}$—enough to evaporate roughly $0.25\\,\\text{kg}$ of moisture per hour!',
      },
      {
        id: 'phy-projv-ex2',
        title: 'Measuring Pump/Siphon Flow Efficiency',
        problem: 'How do you measure the real flow speed and pressure drop of a community water siphon prototype?',
        solution:
          'Catch outflow in a calibrated bucket for $30\\,\\text{s}$ ($3$ repeats) to get volume flow rate $Q = V/t$. Divide by pipe cross-sectional area $A = \\pi r^2$ to find exit velocity $v = Q/A$, and compare against ideal Bernoulli speed $\\sqrt{2gh}$ to quantify pipe friction losses.',
      },
      {
        id: 'phy-projv-ex3',
        title: 'Logging Prototype Data Cleanly',
        problem: 'Design a minimal field log table for testing an evaporative clay-pot cooler over 4 hours.',
        solution:
          'Record columns: `Time (min)` | `Ambient Air T (°C)` | `Control Pot T (°C)` | `Evaporative Zeer Pot T (°C)` | `Relative Humidity (%)`. Plot both temperatures on one time axis to show cooling depression $\\Delta T$ clearly.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-projv-q1',
        difficulty: 'Foundation',
        prompt: 'A student builds a passive solar water heater ($A = 0.8\\,\\text{m}^2$) that heats $10\\,\\text{kg}$ of water ($c = 4186\\,\\text{J/kg}\\cdot\\text{K}$) from $25^\\circ\\text{C}$ to $55^\\circ\\text{C}$. How much useful thermal energy was stored in the water?',
        hint: 'Use $Q = m c \\Delta T$.',
        answer: '$Q = 10 \\times 4186 \\times (55 - 25) = \\mathbf{1{,}255{,}800\\text{ J} \\approx 1.26\\text{ MJ}}$.',
      },
      {
        id: 'phy-projv-q2',
        difficulty: 'Standard',
        prompt: 'Why should the absorber plate inside a solar cooker or water heater be painted matte black while the back wall is lined with reflective foil and foam insulation?',
        hint: 'Connect emissivity/absorptivity, reflection, and Fourier conduction.',
        answer: 'Matte black gives near-unity solar absorptivity ($e \\approx 0.95$) to capture radiation; foil reflects stray thermal infrared back inward; foam lowers $k$ in Fourier’s law $\\frac{dQ}{dt} = -kA\\frac{\\Delta T}{L}$, cutting conductive heat loss.',
      },
      {
        id: 'phy-projv-q3',
        difficulty: 'Standard',
        prompt: 'During initial testing of a gravity water filter, flow drops quickly over 20 minutes even though tank height $h$ barely fell. What physical variable changed?',
        hint: 'Think of pore area and viscous resistance.',
        answer: 'Trapped sediment clogged the sand pores, shrinking effective cross-sectional area $A$ and sharply increasing viscous drag inside the filter bed.',
      },
      {
        id: 'phy-projv-q4',
        difficulty: 'Exam',
        prompt: 'Outline a 3-point testing plan (including control, variables, and formula) to test whether double-glazing improves a solar dryer over single-glazing.',
        hint: 'Run side-by-side identical boxes differing only in glass layers.',
        answer: '1. Build two identical insulated boxes (Box A: 1 glass sheet; Box B: 2 glass sheets with a $1\\,\\text{cm}$ air gap) placed side-by-side in equal sun. 2. Log interior air temperature, absorber plate temperature, and ambient temperature every $10\\,\\text{min}$ for 3 hours. 3. Compare stagnation $\\Delta T_{\\max}$ and heating rate $\\frac{mc\\Delta T}{t}$; reduced convective/conductive loss across the trapped air gap should give Box B higher steady temperature.',
      },
    ],
    quickRecap: [
      'Choose a community problem solvable with a measurable, testable Form V Physics prototype.',
      'Pair schematic designs with governing equations and explicit quantitative performance metrics.',
      'Always test alongside an unmodified control under matching conditions.',
      'Document initial prototype flaws honestly to guide Form VI refinement.',
    ],
  },
};
