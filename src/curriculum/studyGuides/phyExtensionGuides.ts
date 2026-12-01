import type { TopicStudyGuide } from './types';

export const PHY_EXTENSION_GUIDES: Record<string, TopicStudyGuide> = {
  'phy-ext-optics-instruments': {
    topicId: 'phy-ext-optics-instruments',
    overview:
      'Every camera lens, corrective eyeglass, high-speed fibre-optic internet cable under the Indian Ocean, microscope, and astronomical telescope works by bending and focusing rays of light. While wave optics explains interference fringes, **Geometrical (Ray) Optics** lets engineers design precision imaging instruments with simple algebra.\n\nIn this broad guide you will master Snell’s Law of refraction, total internal reflection & optical fibres, the thin lens equation, lensmaker’s formula, and angular magnification of compound microscopes and telescopes.',
    sections: [
      {
        heading: '1. Refraction, Snell’s Law & Apparent Depth',
        explanation:
          'Light slows down inside transparent materials like water ($n \\approx 1.33$) or glass ($n \\approx 1.50$). The **refractive index** is $n = \\frac{c}{v}$, and as light crosses an interface between media $n_1$ and $n_2$ it obeys **Snell’s Law**:\n\n$$n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$$\n\nGoing from air into denser glass ($n_2 > n_1$), the ray bends **towards the normal** ($\\theta_2 < \\theta_1$). Because rays leaving a swimming pool bend away from the normal, the floor appears shallower: **$n = \\frac{\\text{Real Depth}}{\\text{Apparent Depth}}$**.',
        formula: 'n_1\\sin\\theta_1 = n_2\\sin\\theta_2, \\qquad n = \\frac{c}{v} = \\frac{\\lambda_{\\text{air}}}{\\lambda_{\\text{medium}}}',
      },
      {
        heading: '2. Total Internal Reflection (TIR) & Fibre Optics',
        explanation:
          'When light travels from a **denser** medium ($n_1$) toward a **rarer** medium ($n_2 < n_1$), it bends away from the normal. Increasing the angle of incidence reaches the **Critical Angle $\\theta_c$**, where the refracted ray skims right along the boundary ($\\theta_2 = 90^\\circ$):\n\n$$\\sin\\theta_c = \\frac{n_2}{n_1}$$\n\nFor **any angle $\\theta_1 > \\theta_c$**, **100% of the light reflects cleanly inside** (**Total Internal Reflection**)—with zero loss! Optical fibres trap laser pulses inside a high-$n$ glass core surrounded by lower-$n$ cladding, carrying terabits of data across continents.',
        formula: '\\sin\\theta_c = \\frac{n_2}{n_1} \\quad (n_1 > n_2)',
        keyIdea: 'Total internal reflection ONLY happens when light tries to go from HIGHER $n$ to LOWER $n$ at $\\theta > \\theta_c$!',
      },
      {
        heading: '3. Thin Lenses, Sign Convention & Lens Power',
        explanation:
          'A **converging (convex)** lens focuses parallel rays to a real focus ($f > 0$); a **diverging (concave)** lens spreads them from a virtual focus ($f < 0$). Using the **Real-is-Positive** sign convention:\n\n$$\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}, \\qquad M = \\left|\\frac{v}{u}\\right| = \\frac{h_i}{h_o}$$\n\n- Object distance $u > 0$; image $v > 0$ if **real** (opposite side, inverted) and $v < 0$ if **virtual** (same side, upright).\n- **Lens Power (Dioptres, D):** $P = \\frac{1}{f\\text{ (in metres)}}$. Two thin lenses touching in contact simply add powers: **$P_{\\text{total}} = P_1 + P_2$**, so $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}$.\n- **Lensmaker’s Formula:** $\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$.',
        formula: '\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}, \\qquad P = \\frac{1}{f\\text{ (m)}}',
      },
      {
        heading: '4. Compound Microscopes & Astronomical Telescopes',
        explanation:
          '- **Simple Magnifier:** Places object inside $f$. At near point $D = 25\\,\\text{cm}$, $M = 1 + \\frac{D}{f}$; relaxed eye at infinity gives $M = \\frac{D}{f}$.\n- **Compound Microscope:** Uses a short-$f_o$ **objective** to create a magnified real image inside the focus of an **eyepiece ($f_e$)**. Total magnification $M = m_o \\times m_e \\approx \\left(\\frac{v_o}{u_o}\\right)\\left(1 + \\frac{D}{f_e}\\right)$.\n- **Refracting Astronomical Telescope (Normal Adjustment, final image at $\\infty$):** Objective ($f_o$) and eyepiece ($f_e$) share their focal points ($L = f_o + f_e$), giving **angular magnification**:\n  $$M = \\frac{f_o}{f_e}$$',
        keyIdea: 'A microscope needs TWO short focal lengths; a telescope needs a LONG objective $f_o$ and a SHORT eyepiece $f_e$!',
      },
    ],
    commonMistakes: [
      'Trying to calculate a critical angle when light moves from air ($n=1$) into glass ($n=1.5$)—$\\sin\\theta_c = 1.5$ is impossible because TIR only occurs from high $n$ to low $n$!',
      'Using centimetres instead of **metres** when computing lens power in dioptres ($P = 1/f$).',
      'Forgetting the minus sign on $f$ or $v$ for diverging lenses and virtual images in $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}$.',
    ],
    workedExamples: [
      {
        id: 'phy-opt-ex1',
        title: 'Critical Angle of an Optical Fibre Core–Cladding Interface',
        problem: 'An optical fibre has a glass core $n_1 = 1.52$ and cladding $n_2 = 1.44$. Calculate the critical angle at the core–cladding boundary.',
        solution:
          '$\\sin\\theta_c = \\frac{n_2}{n_1} = \\frac{1.44}{1.52} \\approx 0.9474 \\implies \\theta_c = \\arcsin(0.9474) \\approx \\mathbf{71.3^\\circ}$. Any ray hitting the wall above $71.3^\\circ$ bounces along the fibre without escaping.',
      },
      {
        id: 'phy-opt-ex2',
        title: 'Image Position, Nature & Magnification in a Convex Lens',
        problem: 'An object $3\\,\\text{cm}$ tall stands $15\\,\\text{cm}$ from a converging lens of focal length $f = +10\\,\\text{cm}$. Find image position $v$, height, and nature.',
        solution:
          '1. $\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = \\frac{1}{10} - \\frac{1}{15} = \\frac{3 - 2}{30} = \\frac{1}{30} \\implies \\mathbf{v = +30\\text{ cm}}$.\n2. $M = \\frac{30}{15} = 2$, so image height $= 2 \\times 3 = \\mathbf{6\\text{ cm}}$.\n3. Since $v > 0$, it is **real, inverted, and magnified (2×)** on the far side.',
      },
      {
        id: 'phy-opt-ex3',
        title: 'Astronomical Telescope Tube Length & Magnification',
        problem: 'A refracting telescope in normal adjustment has objective $f_o = 90\\,\\text{cm}$ and eyepiece $f_e = 3\\,\\text{cm}$. Find its angular magnification and lens separation.',
        solution:
          '1. $M = \\frac{f_o}{f_e} = \\frac{90}{3} = \\mathbf{30\\times}$.\n2. Tube length $L = f_o + f_e = 90 + 3 = \\mathbf{93\\text{ cm}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-opt-q1',
        difficulty: 'Foundation',
        prompt: 'A coin lies at the bottom of a $2.0\\,\\text{m}$ deep clear pool ($n = 1.33$). What depth does it appear to have when viewed straight down?',
        hint: 'Use $n = \\text{Real Depth} / \\text{Apparent Depth}$.',
        answer: 'Apparent Depth $= \\frac{2.0}{1.33} \\approx \\mathbf{1.50\\text{ m}}$.',
      },
      {
        id: 'phy-opt-q2',
        difficulty: 'Standard',
        prompt: 'A converging lens ($f_1 = +20\\,\\text{cm}$) is placed in contact with a diverging lens ($f_2 = -50\\,\\text{cm}$). Find the combined focal length and power in dioptres.',
        hint: 'Add powers $P = P_1 + P_2$ using focal lengths in metres.',
        answer: '$P_1 = \\frac{1}{0.20} = +5.0\\,\\text{D}$; $P_2 = \\frac{1}{-0.50} = -2.0\\,\\text{D}$. Combined $P = \\mathbf{+3.0\\text{ D}}$, so $F = \\frac{1}{3} \\approx \\mathbf{+33.3\\text{ cm}}$ (converging).',
      },
      {
        id: 'phy-opt-q3',
        difficulty: 'Standard',
        prompt: 'An object sits $6\\,\\text{cm}$ in front of a convex magnifying lens of focal length $10\\,\\text{cm}$. Calculate $v$ and describe the image.',
        hint: 'Since $u < f$, expect a negative (virtual) $v$.',
        answer: '$\\frac{1}{v} = \\frac{1}{10} - \\frac{1}{6} = -\\frac{2}{30} \\implies \\mathbf{v = -15\\text{ cm}}$ (**virtual, upright, magnified $2.5\\times$** on the same side as the object).',
      },
      {
        id: 'phy-opt-q4',
        difficulty: 'Exam',
        prompt: 'A compound microscope has objective $f_o = 1.0\\,\\text{cm}$ and eyepiece $f_e = 5.0\\,\\text{cm}$. An object placed $1.2\\,\\text{cm}$ from the objective produces a final virtual image at the near point $D = 25\\,\\text{cm}$. Find the overall magnification and distance between the two lenses.',
        hint: 'Solve $v_o$ for the objective and $u_e$ ($v_e = -25\\,\\text{cm}$) for the eyepiece, then add $v_o + u_e$.',
        answer: 'Objective: $\\frac{1}{v_o} = 1 - \\frac{1}{1.2} = \\frac{1}{6} \\implies v_o = 6.0\\,\\text{cm}$, $m_o = \\frac{6}{1.2} = 5$. Eyepiece: $\\frac{1}{u_e} = \\frac{1}{5} - \\frac{1}{-25} = \\frac{6}{25} \\implies u_e = 4.17\\,\\text{cm}$, $m_e = \\frac{25}{4.17} = 6$. Total $M = 5\\times 6 = \\mathbf{30}$, lens separation $= 6.0 + 4.17 = \\mathbf{10.17\\text{ cm}}$.',
      },
    ],
    quickRecap: [
      'Snell’s Law $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ bends rays toward the normal in denser media.',
      'Total internal reflection occurs when moving from high $n$ to low $n$ at $\\theta_1 > \\arcsin(n_2/n_1)$.',
      'Thin lens equation $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}$ pairs with power $P = 1/f\\text{ (m)}$.',
      'Normal-adjustment telescope magnification is $M = f_o / f_e$ with length $f_o + f_e$.',
    ],
  },

  'phy-ext-relativity': {
    topicId: 'phy-ext-relativity',
    overview:
      'In 1905, Albert Einstein asked what happens if you chase a beam of light. His answer—**Special Relativity**—shattered Newton’s idea of absolute time and space. Moving clocks genuinely tick slower, fast spaceships genuinely shrink along their direction of travel, mass and energy are two faces of the same coin ($E = mc^2$), and GPS satellites in orbit would drift by over $10\\,\\text{km}$ every single day if engineers forgot Einstein’s equations!\n\nThis guide walks through Einstein’s two postulates, the Lorentz factor $\\gamma$, time dilation, length contraction, and relativistic energy.',
    sections: [
      {
        heading: '1. Einstein’s Two Postulates & The Lorentz Factor $\\gamma$',
        explanation:
          'Special Relativity rests on just **two postulates**:\n1. **Principle of Relativity:** All laws of physics are identical in every inertial (non-accelerating) frame.\n2. **Constancy of Light Speed:** The speed of light in vacuum, **$c = 3.00 \\times 10^8\\,\\text{m/s}$**, is the exact same for every observer—even if you fly toward or away from a flashlight at $0.9c$!\n\nTo keep $c$ constant for everyone, space and time stretch using the **Lorentz Factor $\\gamma$** (always $\\ge 1$):\n\n$$\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}} = \\frac{1}{\\sqrt{1 - \\beta^2}}, \\qquad \\beta = \\frac{v}{c}$$',
        formula: '\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}} \\ge 1',
        keyIdea: 'At everyday speeds ($v \\ll c$), $\\gamma \\approx 1.000000$, which is why Newton’s laws feel exact on Earth!',
      },
      {
        heading: '2. Time Dilation & Cosmic Muons',
        explanation:
          'A clock at rest in your hand measures **Proper Time $\\Delta t_0$** (both ticks happen at the *same place*!). An observer watching you rocket past at speed $v$ sees your moving clock take longer between ticks (**Moving clocks run slow**):\n\n$$\\Delta t = \\gamma\\,\\Delta t_0$$\n\n**Real proof:** High-energy cosmic rays create **muon** particles $15\\,\\text{km}$ up in the atmosphere with a short proper half-life of $2.2\\,\\mu\\text{s}$—which should only let them travel $660\\,\\text{m}$ before decaying. Because they travel at $0.998c$ ($\\gamma \\approx 15.8$), Earth clocks see their lifetime dilated $15.8\\times$, allowing them to reach ground detectors!',
        formula: '\\Delta t = \\gamma\\,\\Delta t_0',
      },
      {
        heading: '3. Length Contraction & Velocity Addition',
        explanation:
          'A spaceship’s **Proper Length $L_0$** is measured by an astronaut sitting inside it at rest. To a planet watching the ship fly past at speed $v$, the ship shrinks along its direction of motion (**Moving objects contract**):\n\n$$L = \\frac{L_0}{\\gamma}$$\n\nWidths perpendicular to velocity do *not* contract. And if a rocket moving at $u$ fires a probe forward at $v\'$, their velocities do NOT simply add to $u + v\'$ (which could exceed $c$!); instead:\n$$v_{\\text{obs}} = \\frac{u + v\'}{1 + \\frac{u v\'}{c^2}}$$',
        formula: 'L = \\frac{L_0}{\\gamma}, \\qquad v_{\\text{obs}} = \\frac{u + v\'}{1 + u v\'/c^2}',
        keyIdea: 'Notice who measures Proper values: $\\Delta t_0$ is the shortest time (clock at rest), and $L_0$ is the longest length (ruler at rest)!',
      },
      {
        heading: '4. Relativistic Momentum & Mass–Energy ($E = mc^2$)',
        explanation:
          'Accelerating a particle near $c$ takes rapidly increasing energy because relativistic momentum is $p = \\gamma m v$. Total energy is **$E = \\gamma m c^2$**, which splits into **Rest Energy $E_0 = m c^2$** plus **Relativistic Kinetic Energy**:\n\n$$K = (\\gamma - 1)m c^2$$\n\nFor photons ($m = 0$), energy and momentum link via the master invariant **$E^2 = (pc)^2 + (m c^2)^2 \\implies E = pc$**.',
        formula: 'E_0 = mc^2, \\qquad E_{\\text{total}} = \\gamma mc^2, \\qquad K = (\\gamma - 1)mc^2',
      },
    ],
    commonMistakes: [
      'Multiplying by $\\gamma$ for length contraction instead of dividing ($L = L_0 / \\gamma$): moving lengths get *shorter*, while dilated times get *longer* ($\\Delta t = \\gamma\\Delta t_0$).',
      'Using classical $\\frac{1}{2}mv^2$ for electrons moving at $0.8c$ instead of $K = (\\gamma - 1)mc^2$.',
      'Adding two speeds like $0.7c + 0.7c = 1.4c$—nothing with mass or information ever exceeds $c$!',
    ],
    workedExamples: [
      {
        id: 'phy-rel-ex1',
        title: 'Time Dilation & Length Contraction at $v = 0.8c$',
        problem: 'A $100\\,\\text{m}$ spaceship flies past Earth at $v = 0.80c$. Find (a) $\\gamma$, (b) the ship’s length measured from Earth, and (c) how much Earth time passes while $60\\,\\text{s}$ passes on the ship.',
        solution:
          '1. $\\gamma = \\frac{1}{\\sqrt{1 - 0.8^2}} = \\frac{1}{\\sqrt{0.36}} = \\frac{1}{0.6} = \\mathbf{\\frac{5}{3} \\approx 1.667}$.\n2. **Contracted length:** $L = \\frac{100}{5/3} = \\mathbf{60\\text{ m}}$.\n3. **Dilated Earth time:** $\\Delta t = \\frac{5}{3}(60\\,\\text{s}) = \\mathbf{100\\text{ s}}$.',
      },
      {
        id: 'phy-rel-ex2',
        title: 'Relativistic Velocity Addition',
        problem: 'Two spaceships fly directly toward each other, each at $0.60c$ relative to an asteroid. How fast does one ship see the other approaching?',
        solution:
          '$v = \\frac{0.60c + 0.60c}{1 + (0.60)(0.60)} = \\frac{1.20c}{1.36} \\approx \\mathbf{0.882c}$ (still strictly below $c$!).',
      },
      {
        id: 'phy-rel-ex3',
        title: 'Rest Energy & Relativistic Kinetic Energy of an Electron',
        problem: 'An electron ($m_e c^2 = 0.511\\,\\text{MeV}$) is accelerated to $v = 0.60c$. Find its kinetic energy $K$.',
        solution:
          '1. $\\gamma = \\frac{1}{\\sqrt{1 - 0.6^2}} = \\frac{1}{0.8} = 1.25$.\n2. $K = (\\gamma - 1)m_e c^2 = (1.25 - 1)(0.511\\,\\text{MeV}) = \\mathbf{0.128\\text{ MeV}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-rel-q1',
        difficulty: 'Foundation',
        prompt: 'Compute the Lorentz factor $\\gamma$ for a particle moving at $v = 0.6c$ and at $v = \\frac{\\sqrt{3}}{2}c$.',
        hint: 'Plug $\\beta = 0.6$ and $\\beta = \\sqrt{3}/2$ into $1/\\sqrt{1 - \\beta^2}$.',
        answer: 'For $0.6c$: $\\gamma = \\frac{1}{0.8} = \\mathbf{1.25}$. For $\\frac{\\sqrt{3}}{2}c$: $\\sqrt{1 - 3/4} = 0.5 \\implies \\gamma = \\mathbf{2.0}$.',
      },
      {
        id: 'phy-rel-q2',
        difficulty: 'Standard',
        prompt: 'An unstable particle at rest decays in $4.0\\,\\mu\\text{s}$. Moving in a particle accelerator, it lasts $20.0\\,\\mu\\text{s}$ in the lab frame. How fast is it moving as a fraction of $c$?',
        hint: 'First find $\\gamma = \\Delta t / \\Delta t_0$, then solve $\\sqrt{1 - \\beta^2} = 1/\\gamma$.',
        answer: '$\\gamma = \\frac{20}{4} = 5 \\implies 1 - \\beta^2 = \\frac{1}{25} \\implies \\beta = \\sqrt{24/25} \\approx \\mathbf{0.9798c}$.',
      },
      {
        id: 'phy-rel-q3',
        difficulty: 'Standard',
        prompt: 'How much mass is converted directly into energy every second by a $1000\\,\\text{MW}$ ($10^9\\,\\text{J/s}$) nuclear power plant?',
        hint: 'Use $\\Delta m = \\Delta E / c^2$ with $c = 3\\times 10^8\\,\\text{m/s}$.',
        answer: '$\\Delta m = \\frac{10^9}{(3\\times 10^8)^2} = \\frac{10^9}{9\\times 10^{16}} \\approx \\mathbf{1.11 \\times 10^{-8}\\text{ kg/s}}$ (about 1 gram every 25 hours!).',
      },
      {
        id: 'phy-rel-q4',
        difficulty: 'Exam',
        prompt: 'From the muon’s own point of view (rest frame), time is NOT dilated ($2.2\\,\\mu\\text{s}$). Explain cleanly how the muon still reaches Earth from $15\\,\\text{km}$ up when travelling at $\\gamma = 15.8$.',
        hint: 'Look at the $15\\,\\text{km}$ column of air from the muon’s perspective.',
        answer: 'In the muon’s frame, Earth’s $15\\,\\text{km}$ atmosphere is rushing past at $0.998c$ and is **length-contracted** to $L = \\frac{15{,}000\\,\\text{m}}{15.8} \\approx 949\\,\\text{m}$—short enough to cross within $2.2\\,\\mu\\text{s}$ (with relativistic decay)! Both frames completely agree on the outcome.',
      },
    ],
    quickRecap: [
      'Speed of light $c$ is identical in all inertial frames; $\\gamma = 1/\\sqrt{1 - v^2/c^2} \\ge 1$.',
      'Moving clocks run slow ($\\Delta t = \\gamma\\Delta t_0$) and moving rulers contract ($L = L_0/\\gamma$).',
      'Relativistic velocity addition keeps all combined speeds strictly $\\le c$.',
      'Total energy $E = \\gamma mc^2$ separates into rest energy $mc^2$ and kinetic energy $(\\gamma-1)mc^2$.',
    ],
  },

  'phy-ext-astrophysics': {
    topicId: 'phy-ext-astrophysics',
    overview:
      'Astrophysics takes the exact laws of gravitation, radiation, spectroscopy, and nuclear physics you learn in A-Level Physics and applies them to stars, supernovae, black holes, and the expanding Universe. Even the helium used in MRI scanners and the carbon in your bones were forged inside ancient dying stars!\n\nIn this broad guide you will measure cosmic distances via parallax and parsecs, classify stars on the **Hertzsprung–Russell (HR) diagram**, trace stellar evolution, and calculate the expansion age of the Universe from **Hubble’s Law**.',
    sections: [
      {
        heading: '1. Stellar Distances: Parallax, Parsecs & Light-Years',
        explanation:
          'As Earth orbits the Sun ($1\\,\\text{AU} = 1.496 \\times 10^{11}\\,\\text{m}$), nearby stars appear to shift slightly against distant background stars. Half of the 6-month angle shift is the **parallax angle $p$** (in arcseconds, where $1^\\circ = 3600\'\'$):\n\n$$d\\text{ (parsecs, pc)} = \\frac{1}{p\\text{ (arcseconds)}}$$\n\n- **$1\\text{ Light-Year (ly)}$:** Distance light travels in 1 year $\\approx 9.46 \\times 10^{15}\\,\\text{m}$.\n- **$1\\text{ Parsec (pc)}$:** $\\approx 3.26\\text{ ly} \\approx 3.086 \\times 10^{16}\\,\\text{m}$.',
        formula: 'd\\text{ (pc)} = \\frac{1}{p\\text{ (arcsec)}}, \\qquad 1\\text{ pc} \\approx 3.26\\text{ ly}',
      },
      {
        heading: '2. Luminosity, Stefan–Boltzmann Law & The HR Diagram',
        explanation:
          'A star’s true power output (**Luminosity $L$** in Watts) obeys **Stefan–Boltzmann’s Law** ($L = 4\\pi R^2 \\sigma T^4$), while its peak colour determines surface temperature via **Wien’s Law** ($\\lambda_{\\max} T = 2.90 \\times 10^{-3}\\,\\text{m}\\cdot\\text{K}$): blue stars are scorching hot ($>20{,}000\\,\\text{K}$), red stars are cooler ($\\sim 3{,}000\\,\\text{K}$). Apparent brightness at distance $d$ drops by the inverse-square law: **$b = \\frac{L}{4\\pi d^2}$**.\n\nPlotting Luminosity vs Temperature (hot **left**, cool **right**) gives the **Hertzsprung–Russell (HR) Diagram**:\n- **Main Sequence:** Diagonal band where 90% of stars fuse hydrogen into helium (our Sun sits in the middle!).\n- **Red Giants / Supergiants:** Top-right (cool, yet huge radius $R$ so bright!).\n- **White Dwarfs:** Bottom-left (blazing hot, yet Earth-sized tiny radius $R$ so dim!).',
        formula: 'L = 4\\pi R^2 \\sigma T^4, \\qquad b = \\frac{L}{4\\pi d^2}',
        keyIdea: 'On an HR diagram, temperature runs BACKWARDS (hottest blue O-stars on the LEFT, coolest red M-stars on the RIGHT)!',
      },
      {
        heading: '3. Life Cycle of Stars & Black Holes',
        explanation:
          '1. **Low/Medium Mass ($< 8 M_{\\odot}$, like our Sun):** Gravity compresses a nebula $\\to$ Main Sequence $\\to$ Red Giant $\\to$ sheds outer planetary nebula leaving a dense **White Dwarf** (supported by electron degeneracy up to the **Chandrasekhar limit $1.4 M_{\\odot}$**).\n2. **High Mass ($> 8 M_{\\odot}$):** Fuses elements up to Iron $\\to$ collapses catastrophically in a **Supernova** explosion (forging gold, uranium, and dispersing elements) $\\to$ leaves either a **Neutron Star** or a **Black Hole** whose **Schwarzschild Radius** traps even light:\n$$R_s = \\frac{2GM}{c^2}$$',
      },
      {
        heading: '4. Cosmological Redshift & Hubble’s Law',
        explanation:
          'Spectral absorption lines from distant galaxies are stretched to longer (redder) wavelengths: $z = \\frac{\\Delta\\lambda}{\\lambda_0} \\approx \\frac{v}{c}$. Edwin Hubble discovered that galaxies are receding from us at speeds proportional to their distance:\n\n$$v = H_0 d$$\n\nRunning this expansion backwards estimates the **age of the Universe** as **$t_0 \\approx \\frac{1}{H_0}$** (~13.8 billion years), strongly supported by the faint **Cosmic Microwave Background ($2.7\\,\\text{K}$)** thermal echo of the Big Bang.',
        formula: 'v = H_0 d, \\qquad t_{\\text{age}} \\approx \\frac{1}{H_0}',
      },
    ],
    commonMistakes: [
      'Confusing **Luminosity** (total Watts radiated by the star) with **Apparent Brightness** ($\\text{W/m}^2$ measured by a telescope on Earth).',
      'Reading the horizontal temperature axis of an HR diagram left-to-right as increasing—it *decreases* from left ($40{,}000\\,\\text{K}$) to right ($2{,}500\\,\\text{K}$).',
      'Forgetting to convert $H_0$ from $\\text{km s}^{-1}\\text{ Mpc}^{-1}$ into plain $\\text{s}^{-1}$ before computing $1/H_0$ for the age of the Universe!',
    ],
    workedExamples: [
      {
        id: 'phy-ast-ex1',
        title: 'Parallax Distance & Star Radius from Stefan–Boltzmann',
        problem: 'Proxima Centauri has parallax $p = 0.768\'\'$. Find its distance in parsecs and light-years.',
        solution:
          '$d = \\frac{1}{0.768} \\approx \\mathbf{1.30\\text{ pc}} = 1.30 \\times 3.26 \\approx \\mathbf{4.24\\text{ ly}}$.',
      },
      {
        id: 'phy-ast-ex2',
        title: 'Comparing Two Stars Using $L = 4\\pi R^2 \\sigma T^4$',
        problem: 'Star B has twice the Sun’s radius ($2 R_{\\odot}$) and half the Sun’s surface temperature ($0.5 T_{\\odot}$). Find $L_B / L_{\\odot}$.',
        solution:
          '$\\frac{L_B}{L_{\\odot}} = \\left(\\frac{R_B}{R_{\\odot}}\\right)^2 \\left(\\frac{T_B}{T_{\\odot}}\\right)^4 = (2)^2 (0.5)^4 = 4 \\times \\frac{1}{16} = \\mathbf{\\frac{1}{4}}$ (temperature’s 4th power dominates!).',
      },
      {
        id: 'phy-ast-ex3',
        title: 'Recession Speed from Redshift & Hubble Distance',
        problem: 'A galaxy’s $656.3\\,\\text{nm}$ hydrogen line is measured at $676.0\\,\\text{nm}$. Using $H_0 = 70\\,\\text{km s}^{-1}\\text{ Mpc}^{-1}$, estimate its recession speed and distance.',
        solution:
          '1. $z = \\frac{676.0 - 656.3}{656.3} = \\frac{19.7}{656.3} \\approx 0.0300$.\n2. $v \\approx z c = 0.0300 \\times 3.0 \\times 10^5\\,\\text{km/s} = \\mathbf{9{,}000\\text{ km/s}}$.\n3. $d = \\frac{v}{H_0} = \\frac{9{,}000}{70} \\approx \\mathbf{128.6\\text{ Mpc}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-ast-q1',
        difficulty: 'Foundation',
        prompt: 'A star has peak emission wavelength $\\lambda_{\\max} = 500\\,\\text{nm}$. Use Wien’s Law ($\\lambda_{\\max}T = 2.90\\times 10^{-3}\\,\\text{m}\\cdot\\text{K}$) to find its surface temperature.',
        hint: 'Convert $500\\,\\text{nm}$ to $5.0\\times 10^{-7}\\,\\text{m}$ and divide.',
        answer: '$T = \\frac{2.90\\times 10^{-3}}{5.0\\times 10^{-7}} = \\mathbf{5{,}800\\text{ K}}$ (nearly identical to our Sun!).',
      },
      {
        id: 'phy-ast-q2',
        difficulty: 'Standard',
        prompt: 'What is the Schwarzschild radius of a black hole with mass $10 M_{\\odot}$ ($M_{\\odot} = 1.99\\times 10^{30}\\,\\text{kg}$, $G = 6.67\\times 10^{-11}$)?',
        hint: 'Apply $R_s = 2GM / c^2$.',
        answer: '$R_s = \\frac{2(6.67\\times 10^{-11})(1.99\\times 10^{31})}{(3.0\\times 10^8)^2} \\approx \\mathbf{29.5\\text{ km}}$ (smaller than Dar es Salaam!).',
      },
      {
        id: 'phy-ast-q3',
        difficulty: 'Standard',
        prompt: 'A supernova reaches luminosity $L = 1.0\\times 10^{36}\\,\\text{W}$ and appears with brightness $b = 8.0\\times 10^{-15}\\,\\text{W/m}^2$. Estimate its distance $d$.',
        hint: 'Solve $d = \\sqrt{L / (4\\pi b)}$.',
        answer: '$d = \\sqrt{\\frac{10^{36}}{4\\pi(8.0\\times 10^{-15})}} \\approx \\sqrt{9.95\\times 10^{48}} \\approx \\mathbf{3.15 \\times 10^{24}\\text{ m}}$ (~102 Mpc).',
      },
      {
        id: 'phy-ast-q4',
        difficulty: 'Exam',
        prompt: 'Explain why a Red Supergiant sits in the top-right of the HR diagram while a White Dwarf sits in the bottom-left, even though both evolved from main-sequence stars.',
        hint: 'Connect surface temperature ($x$-axis) and radius $R$ via $L = 4\\pi R^2\\sigma T^4$.',
        answer: 'A Red Supergiant has an expanded outer envelope ($R$ huge) with low surface $T$ ($\\sim 3500\\,\\text{K}$, red/right) yet giant radiating area $4\\pi R^2$ giving massive $L$ (top). A White Dwarf is the exposed hot core ($T \\sim 25{,}000\\,\\text{K}$, blue/left) compressed to Earth-sized radius $R$, making $4\\pi R^2$ tiny and $L$ very low (bottom).',
      },
    ],
    quickRecap: [
      'Parallax distance $d\\text{ (pc)} = 1 / p\\text{ (arcsec)}$; $1\\text{ pc} \\approx 3.26\\text{ ly}$.',
      'Star luminosity $L = 4\\pi R^2\\sigma T^4$ and apparent brightness $b = L / (4\\pi d^2)$.',
      'HR diagram classifies Main Sequence, Red Giants (cool/large), and White Dwarfs (hot/tiny).',
      'Hubble’s Law $v = H_0 d$ shows cosmic expansion and estimates the Universe’s age $\\approx 1/H_0$.',
    ],
  },

  'phy-ext-acoustics-doppler': {
    topicId: 'phy-ext-acoustics-doppler',
    overview:
      'Why does an ambulance siren suddenly drop in pitch the instant it speeds past you? Why does blowing across an open soda bottle produce a lower note than a half-full one? Acoustics bridges Form V waves and Form VI medical ultrasound / radar technologies.\n\nIn this topic you will master sound intensity & logarithmic decibels, standing-wave harmonics in stretched strings, open vs closed pipes (including end correction), beats, and the full **Acoustic Doppler Effect**.',
    sections: [
      {
        heading: '1. Sound Intensity & The Decibel (dB) Scale',
        explanation:
          'Sound energy spreading uniformly from a point source of power $P$ obeys the inverse-square law: **$I = \\frac{P}{4\\pi r^2}\\text{ (W/m}^2)$**. Because human ears hear intensities across 12 orders of magnitude (from whisper $I_0 = 10^{-12}\\,\\text{W/m}^2$ to jet engine $1\\,\\text{W/m}^2$), we use logarithmic **Decibels**:\n\n$$\\beta\\text{ (dB)} = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)$$\n\n**Handy rule:** Multiplying intensity by $10\\times$ adds **$+10\\,\\text{dB}$**; doubling intensity adds **$+3\\,\\text{dB}$**!',
        formula: 'I = \\frac{P}{4\\pi r^2}, \\qquad \\beta = 10\\log_{10}\\left(\\frac{I}{10^{-12}}\\right)',
      },
      {
        heading: '2. Standing Waves in Open & Closed Pipes',
        explanation:
          'Pipe ends set boundary conditions: **open ends** have free air motion (**Displacement Antinode**), while **closed ends** stop air motion (**Displacement Node**).\n- **Open–Open Pipe (both ends open, length $L$):** Supports **ALL harmonics** ($n = 1, 2, 3, \\dots$):\n  $$f_n = \\frac{n v}{2L}$$\n- **Closed–Open Pipe (one end closed, length $L$):** Supports **ONLY ODD harmonics** ($n = 1, 3, 5, \\dots$):\n  $$f_n = \\frac{n v}{4L}$$\n\nIn real tubes, air vibrates slightly past the open rim by an **end correction $e \\approx 0.3d$**, making effective length $L + e$ (closed) or $L + 2e$ (open)!',
        formula: '\\text{Open: } f_n = \\frac{nv}{2L}\\;(n=1,2,3\\dots) \\qquad \\text{Closed: } f_n = \\frac{nv}{4L}\\;(n=1,3,5\\dots)',
        keyIdea: 'A closed pipe has HALF the fundamental frequency (an octave lower!) of an open pipe of the same length, and skips every even harmonic!',
      },
      {
        heading: '3. Beats & Acoustic Interference',
        explanation:
          'When two slightly different frequencies $f_1$ and $f_2$ overlap, they drift in and out of phase, pulsing in loudness at the **Beat Frequency**:\n$$f_{\\text{beat}} = |f_1 - f_2|$$\nMusicians tune guitars and pianos by listening until beats disappear ($f_{\\text{beat}} = 0$).',
      },
      {
        heading: '4. The Doppler Effect (Moving Source & Observer)',
        explanation:
          'If a sound source moves toward you, it chases its own wavefronts, squeezing $\\lambda$ shorter and raising frequency $f\'$. With wave speed $v$, observer speed $v_o$, and source speed $v_s$:\n\n$$f\' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)$$\n\n### Foolproof Sign Rule\nAsk: **"Does this motion move them CLOSER together (expect HIGHER pitch)?"**\n- Observer moving **toward** source $\\to$ **Top `+`** ($v + v_o$); moving away $\\to$ **Top `-`**.\n- Source moving **toward** observer $\\to$ **Bottom `-`** ($v - v_s$, smaller denominator makes $f\'$ higher!); moving away $\\to$ **Bottom `+`**.',
        formula: "f' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)",
        keyIdea: 'Always check your answer’s direction: approaching MUST give $f\' > f$; receding MUST give $f\' < f$!',
      },
    ],
    commonMistakes: [
      'Including even harmonics ($2f_1, 4f_1$) in a **closed-one-end** pipe—only odd harmonics ($f_1, 3f_1, 5f_1$) fit a node-to-antinode boundary!',
      'Flipping the `+` and `-` signs in the Doppler denominator when the source approaches ($v - v_s$ increases $f\'$, NOT $v + v_s$).',
      'Adding decibels linearly ($60\\,\\text{dB} + 60\\,\\text{dB} = 120\\,\\text{dB}$)—two identical $60\\,\\text{dB}$ speakers double $I$, giving only **$63\\,\\text{dB}$**!',
    ],
    workedExamples: [
      {
        id: 'phy-snd-ex1',
        title: 'Decibel Level at Twice the Distance',
        problem: 'A loudspeaker creates $80\\,\\text{dB}$ at $5\\,\\text{m}$. What intensity level does it produce at $50\\,\\text{m}$?',
        solution:
          'Distance increases by $10\\times$, so by $I \\propto 1/r^2$, intensity drops by $10^2 = 100\\times$ ($\\Delta\\beta = 10\\log_{10}(1/100) = -20\\,\\text{dB}$).\nLevel at $50\\,\\text{m} = 80 - 20 = \\mathbf{60\\text{ dB}}$.',
      },
      {
        id: 'phy-snd-ex2',
        title: 'Resonance Tube with End Correction',
        problem: 'A $512\\,\\text{Hz}$ tuning fork resonates loudly in a closed water tube at air lengths $16.0\\,\\text{cm}$ (fundamental) and $50.0\\,\\text{cm}$ (next harmonic). Find the speed of sound $v$ and end correction $e$.',
        solution:
          '1. Subtracting removes $e$: $L_2 - L_1 = \\frac{3\\lambda}{4} - \\frac{\\lambda}{4} = \\frac{\\lambda}{2} = 50.0 - 16.0 = 34.0\\,\\text{cm} \\implies \\lambda = 68.0\\,\\text{cm} = 0.68\\,\\text{m}$.\n2. $v = f\\lambda = 512 \\times 0.68 = \\mathbf{348.2\\text{ m/s}}$.\n3. $L_1 + e = \\frac{\\lambda}{4} = 17.0\\,\\text{cm} \\implies e = 17.0 - 16.0 = \\mathbf{1.0\\text{ cm}}$.',
      },
      {
        id: 'phy-snd-ex3',
        title: 'Approaching and Receding Ambulance Siren',
        problem: 'An ambulance emitting $700\\,\\text{Hz}$ approaches a stationary pedestrian at $30\\,\\text{m/s}$ ($v_{\\text{sound}} = 340\\,\\text{m/s}$). Find the observed frequency before and after it passes.',
        solution:
          '1. **Approaching ($v - v_s$):** $f\' = 700\\left(\\frac{340}{340 - 30}\\right) = 700\\left(\\frac{340}{310}\\right) \\approx \\mathbf{767.7\\text{ Hz}}$.\n2. **Receding ($v + v_s$):** $f\'\' = 700\\left(\\frac{340}{340 + 30}\\right) = 700\\left(\\frac{340}{370}\\right) \\approx \\mathbf{643.2\\text{ Hz}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-snd-q1',
        difficulty: 'Foundation',
        prompt: 'What is the sound intensity level in $\\text{dB}$ for an intensity of $I = 10^{-5}\\,\\text{W/m}^2$ ($I_0 = 10^{-12}\\,\\text{W/m}^2$)?',
        hint: 'Evaluate $10\\log_{10}(10^{-5}/10^{-12})$.',
        answer: '$10\\log_{10}(10^7) = 10 \\times 7 = \\mathbf{70\\text{ dB}}$.',
      },
      {
        id: 'phy-snd-q2',
        difficulty: 'Standard',
        prompt: 'An organ pipe open at both ends is $0.85\\,\\text{m}$ long ($v_{\\text{sound}} = 340\\,\\text{m/s}$). Find its fundamental and third harmonic frequencies.',
        hint: 'Use $f_n = \\frac{nv}{2L}$ for $n = 1$ and $n = 3$.',
        answer: '$f_1 = \\frac{340}{2(0.85)} = \\mathbf{200\\text{ Hz}}$; $f_3 = 3(200) = \\mathbf{600\\text{ Hz}}$.',
      },
      {
        id: 'phy-snd-q3',
        difficulty: 'Standard',
        prompt: 'Two tuning forks sounded together produce $4\\text{ beats/s}$. One fork is marked $440\\,\\text{Hz}$. Waxing the unknown fork slightly lowers the beat frequency to $2\\text{ beats/s}$. What was its original frequency?',
        hint: 'Adding wax lowers a fork’s frequency; since $|f_{\\text{unknown}} - 440|$ shrank from 4 to 2, $f_{\\text{unknown}}$ must have moved *closer* to 440 when lowered!',
        answer: 'Originally either $444$ or $436\\,\\text{Hz}$. Lowering $436$ moves *away* from $440$ ($>4\\text{ Hz}$ beats), while lowering $444$ moves *closer* to $440$ ($2\\text{ Hz}$ beats). Original frequency $= \\mathbf{444\\text{ Hz}}$.',
      },
      {
        id: 'phy-snd-q4',
        difficulty: 'Exam',
        prompt: 'A medical ultrasound probe emits $2.00\\,\\text{MHz}$ ($v = 1540\\,\\text{m/s}$ in blood) toward red blood cells approaching at $0.40\\,\\text{m/s}$. Remember the waves experience a **double Doppler shift** (moving target receives, then reflects back as a moving source). Approximate the frequency shift $\\Delta f$.',
        hint: 'For $u \\ll v$, double Doppler gives $\\Delta f \\approx \\frac{2 u}{v} f$.',
        answer: '$\\Delta f \\approx \\frac{2(0.40)}{1540}(2.00 \\times 10^6) \\approx \\mathbf{1{,}039\\text{ Hz}}$ ($\\approx 1.04\\,\\text{kHz}$ audible Doppler shift!).',
      },
    ],
    quickRecap: [
      'Decibels follow $\\beta = 10\\log_{10}(I/I_0)$ ($+10\\,\\text{dB}$ = $10\\times$ intensity).',
      'Open pipes support all harmonics ($nv/2L$); closed pipes support only odd harmonics ($nv/4L$).',
      'Beats occur at $f_{\\text{beat}} = |f_1 - f_2|$.',
      'Doppler $f\' = f\\frac{v \\pm v_o}{v \\mp v_s}$ shifts higher when approaching and lower when receding.',
    ],
  },

  'phy-ext-quantum': {
    topicId: 'phy-ext-quantum',
    overview:
      'At the scale of atoms and electrons, solid particles stop behaving like tiny billiard balls—instead, every electron travels as a wave of probability! **Quantum Mechanics** explains why atoms emit crisp spectral lines, why chemistry’s periodic table exists, how flash memory and scanning tunnelling microscopes work, and why lasers shine coherently.\n\nThis guide covers **de Broglie matter waves**, **Heisenberg’s Uncertainty Principle**, wavefunctions $|\\psi|^2$, **quantized energy in a potential well**, and **Quantum Tunneling**.',
    sections: [
      {
        heading: '1. de Broglie Matter Waves & Electron Diffraction',
        explanation:
          'Just as light waves carry particle-like **photons** ($p = h/\\lambda$), Louis de Broglie proposed in 1924 that **every moving particle** with momentum $p = mv$ has a matter wavelength:\n\n$$\\lambda = \\frac{h}{p} = \\frac{h}{mv}$$\n\nAccelerating an electron across voltage $V$ gives $K = eV = \\frac{p^2}{2m} \\implies \\lambda = \\frac{h}{\\sqrt{2 m_e e V}}$. Firing electrons through thin graphite crystals produces circular diffraction rings—confirming electron waves! (Cricket balls have $\\lambda \\sim 10^{-34}\\,\\text{m}$, far too tiny to diffract.)',
        formula: '\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2meV}}',
      },
      {
        heading: '2. Heisenberg’s Uncertainty Principle',
        explanation:
          'Because a particle is a localized **wave packet**, pinching it into a tiny space $\\Delta x$ automatically spreads its mix of wavelengths (momentum uncertainty $\\Delta p$). Werner Heisenberg proved a fundamental limit of nature (not just sloppy instruments!):\n\n$$\\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2} = \\frac{h}{4\\pi}, \\qquad \\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2}$$\n\nConfining an electron inside an atom ($\\Delta x \\sim 10^{-10}\\,\\text{m}$) forces huge minimum momentum and kinetic energy—preventing the electron from spiralling into the nucleus!',
        formula: '\\Delta x\\,\\Delta p \\ge \\frac{\\hbar}{2} \\quad \\left(\\hbar = \\frac{h}{2\\pi}\\right)',
      },
      {
        heading: '3. Wavefunctions $|\\psi|^2$ & Particle in a 1D Box',
        explanation:
          'Erwin Schrödinger’s equation governs a particle’s **wavefunction $\\psi(x)$**. Max Born’s rule states that **$P(x) = |\\psi(x)|^2\\,dx$** gives the **probability density** of finding the particle at $x$.\n\nTrap a particle inside a rigid 1D box of width $L$ ($\\psi = 0$ at both walls). Just like standing waves on a guitar string, only integer half-wavelengths fit ($L = n\\frac{\\lambda}{2}$), forcing **quantized discrete energies**:\n\n$$E_n = \\frac{n^2 h^2}{8 m L^2}, \\qquad n = 1, 2, 3, \\dots$$\nNotice the particle can **never have zero energy** ($E_1 > 0$, **Zero-Point Energy**)!',
        formula: 'E_n = \\frac{n^2 h^2}{8 m L^2} \\quad (n = 1, 2, 3, \\dots)',
        keyIdea: 'Quantized atomic energy levels come directly from fitting standing matter waves around a confined space!',
      },
      {
        heading: '4. Quantum Tunneling',
        explanation:
          'Classically, if a ball lacks enough energy to roll over a hill, it bounces back 100% of the time. Quantumly, if a barrier is narrow enough, $\\psi(x)$ decays **exponentially** inside the barrier instead of dropping instantly to zero—leaving a small non-zero probability $|\\psi|^2 > 0$ on the far side! **Quantum Tunneling** lets protons fuse inside the Sun despite electrostatic repulsion and powers modern **SSD flash memory** and **Scanning Tunneling Microscopes (STM)**.',
      },
    ],
    commonMistakes: [
      'Using $\\Delta x\\,\\Delta p = h$ instead of $\\ge \\frac{h}{4\\pi}$ ($\\hbar/2$).',
      'Thinking a particle in a box can sit completely still with $E = 0$ ($n=0$ makes $\\psi = 0$ everywhere—zero-point $n=1$ is the lowest!).',
      'Applying $\\lambda = h/p$ with photon speed $c$ to massive electrons—use $p = \\sqrt{2mK}$ (non-relativistic) or $v = p/m$.',
    ],
    workedExamples: [
      {
        id: 'phy-qm-ex1',
        title: 'de Broglie Wavelength of a $100\\,\\text{V}$ Electron',
        problem: 'Find the de Broglie wavelength of an electron accelerated from rest through $100\\,\\text{V}$ ($h = 6.626\\times 10^{-34}$, $m_e = 9.11\\times 10^{-31}$, $e = 1.60\\times 10^{-19}$).',
        solution:
          '$\\lambda = \\frac{6.626\\times 10^{-34}}{\\sqrt{2(9.11\\times 10^{-31})(1.60\\times 10^{-19})(100)}} = \\frac{6.626\\times 10^{-34}}{5.40\\times 10^{-24}} \\approx \\mathbf{1.23 \\times 10^{-10}\\text{ m}}$ (**0.123 nm**—right at atomic spacing, perfect for crystal diffraction!).',
      },
      {
        id: 'phy-qm-ex2',
        title: 'Uncertainty Principle Minimum Velocity',
        problem: 'An electron is confined within an atom of diameter $\\Delta x = 1.0 \\times 10^{-10}\\,\\text{m}$. Estimate its minimum momentum and speed uncertainty.',
        solution:
          '1. $\\Delta p \\ge \\frac{h}{4\\pi\\,\\Delta x} = \\frac{6.626\\times 10^{-34}}{4\\pi(1.0\\times 10^{-10})} \\approx \\mathbf{5.27 \\times 10^{-25}\\text{ kg}\\cdot\\text{m/s}}$.\n2. $\\Delta v = \\frac{\\Delta p}{m_e} \\approx \\frac{5.27\\times 10^{-25}}{9.11\\times 10^{-31}} \\approx \\mathbf{5.8 \\times 10^5\\text{ m/s}}$.',
      },
      {
        id: 'phy-qm-ex3',
        title: 'Photon Emitted in a 1D Quantum Dot Well',
        problem: 'An electron is in a quantum well of width $L = 1.0\\,\\text{nm}$. Find its ground state energy $E_1$ in eV and the energy of a $n=2 \\to n=1$ transition.',
        solution:
          '1. $E_1 = \\frac{(1)^2(6.626\\times 10^{-34})^2}{8(9.11\\times 10^{-31})(1.0\\times 10^{-9})^2} \\approx 6.02\\times 10^{-20}\\,\\text{J} = \\mathbf{0.376\\text{ eV}}$.\n2. $E_2 = 2^2 E_1 = 4 E_1 = 1.504\\,\\text{eV}$.\n3. Photon energy $\\Delta E = E_2 - E_1 = 3 E_1 \\approx \\mathbf{1.13\\text{ eV}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-qm-q1',
        difficulty: 'Foundation',
        prompt: 'Calculate the de Broglie wavelength of a $0.15\\,\\text{kg}$ ball thrown at $40\\,\\text{m/s}$ and explain why you don’t see it diffract through a doorway.',
        hint: 'Apply $\\lambda = h/(mv)$.',
        answer: '$\\lambda = \\frac{6.626\\times 10^{-34}}{0.15 \\times 40} \\approx \\mathbf{1.10 \\times 10^{-34}\\text{ m}}$. Because $\\lambda$ is $10^{34}$ times smaller than a $1\\,\\text{m}$ doorway, diffraction angles are unobservably tiny.',
      },
      {
        id: 'phy-qm-q2',
        difficulty: 'Standard',
        prompt: 'Why is the ground-state energy $E_1$ of a particle in a box strictly proportional to $1/L^2$?',
        hint: 'Think of both $L = \\lambda/2$ and kinetic energy $E = p^2/(2m)$.',
        answer: 'For $n=1$, $\\lambda = 2L$, so momentum $p = h/(2L)$. Plugging into $K = p^2/(2m)$ gives $\\frac{h^2}{8m L^2} \\propto \\frac{1}{L^2}$: squeezing the box compresses the wave and raises energy quadratically!',
      },
      {
        id: 'phy-qm-q3',
        difficulty: 'Standard',
        prompt: 'An excited atomic state has an average lifetime $\\Delta t = 1.0 \\times 10^{-8}\\,\\text{s}$. Find the minimum natural energy spread $\\Delta E$ of its emitted spectral line.',
        hint: 'Use $\\Delta E \\ge \\frac{h}{4\\pi\\,\\Delta t}$.',
        answer: '$\\Delta E \\ge \\frac{6.626\\times 10^{-34}}{4\\pi(1.0\\times 10^{-8})} \\approx \\mathbf{5.27 \\times 10^{-27}\\text{ J}}$ ($\\approx 3.3 \\times 10^{-8}\\,\\text{eV}$).',
      },
      {
        id: 'phy-qm-q4',
        difficulty: 'Exam',
        prompt: 'For $n=2$ in a 1D box $[0, L]$, $\\psi_2(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{2\\pi x}{L}\\right)$. At which positions inside $(0, L)$ is the particle *most* likely to be found, and where is it *never* found?',
        hint: 'Check where $|\\psi_2(x)|^2$ hits its peaks (`1`) and zeros (`0`).',
        answer: 'Maxima of $\\sin^2(2\\pi x/L)$ occur at **$x = L/4$ and $x = 3L/4$** (most likely). A zero node occurs right at the centre **$x = L/2$** (zero probability!).',
      },
    ],
    quickRecap: [
      'Every particle has de Broglie wavelength $\\lambda = h/p$; electrons diffract just like light.',
      'Heisenberg’s Uncertainty Principle: $\\Delta x\\,\\Delta p \\ge \\hbar/2$ and $\\Delta E\\,\\Delta t \\ge \\hbar/2$.',
      'Probability density is $|\\psi(x)|^2$; 1D box confinement forces $E_n = n^2 h^2 / (8mL^2)$.',
      'Quantum tunneling lets wavefunctions leak through thin energy barriers.',
    ],
  },

  'phy-ext-materials-semiconductors': {
    topicId: 'phy-ext-materials-semiconductors',
    overview:
      'Every solar panel, LED streetlight, mobile phone processor, and MRI superconducting magnet depends on how electrons behave inside solid crystals (**Solid-State Physics**). Why does copper conduct electricity effortlessly, glass block it completely, and silicon switch smoothly between conductor and insulator?\n\nThis guide expands Form VI band theory into **band gaps ($E_g$)**, **$n$-type and $p$-type silicon doping**, **$p$-$n$ junction physics**, **LEDs & solar photovoltaics**, and **zero-resistance Superconductors**.',
    sections: [
      {
        heading: '1. Energy Bands & Band Gaps ($E_g$)',
        explanation:
          'In an isolated atom, electrons sit in sharp energy levels. Bring $10^{23}$ atoms together into a solid crystal and those levels merge into continuous **Energy Bands**:\n- **Valence Band (VB):** Lower band filled with outer bonding electrons.\n- **Conduction Band (CB):** Higher band where free electrons can move and carry current.\n- **Band Gap ($E_g$):** Forbidden energy gap separating VB and CB:\n  - **Conductors (Copper):** CB and VB overlap ($E_g = 0$) $\\to$ sea of free electrons.\n  - **Insulators (Diamond, Glass):** Huge gap ($E_g > 5\\,\\text{eV}$) $\\to$ thermal energy cannot jump electrons.\n  - **Semiconductors (Silicon $1.1\\,\\text{eV}$, Germanium $0.67\\,\\text{eV}$):** Small gap ($\\sim 1\\,\\text{eV}$)—heating or shining light lifts electrons across, *lowering* resistance as temperature rises!',
        keyIdea: 'Heating a metal *increases* resistance (more lattice collisions), whereas heating a pure semiconductor *decreases* resistance (exponentially more charge carriers jump $E_g$)!',
      },
      {
        heading: '2. Intrinsic vs Extrinsic Doping ($n$-Type & $p$-Type)',
        explanation:
          'Pure (**intrinsic**) silicon has equal concentrations of free electrons ($n$) and positive **holes** ($p$, vacant electron spots). Engineers dramatically boost conductivity by **doping** 1 impurity atom per million silicon atoms (**extrinsic**):\n- **$n$-Type (Donor, Group V like Phosphorus/Arsenic):** 5 outer electrons $\\to$ 4 bond with Si, **1 extra electron** jumps easily into CB (majority carriers = **electrons**).\n- **$p$-Type (Acceptor, Group III like Boron/Gallium):** Only 3 outer electrons $\\to$ leaves a **mobile positive hole** (majority carriers = **holes**). Both crystals remain electrically **neutral** overall!',
      },
      {
        heading: '3. The $p$-$n$ Junction, Diodes, LEDs & Solar Cells',
        explanation:
          'Joining $p$-type and $n$-type silicon makes electrons diffuse across the border and fill holes, leaving behind a bare **Depletion Region** containing a built-in electric field (~$0.7\\,\\text{V}$ barrier in Si):\n- **Forward Bias ($+$ to $p$, $-$ to $n$):** Shrinks the barrier $\\to$ current surges easily once $V > 0.7\\,\\text{V}$.\n- **Reverse Bias ($+$ to $n$, $-$ to $p$):** Widens the barrier $\\to$ current blocked.\n- **LED:** Forward-biased electrons drop across $E_g$ into holes, emitting a photon of energy **$hf \\approx E_g$** (blue LEDs need wide $E_g \\sim 2.7\\,\\text{eV}$; red LEDs need $\\sim 1.9\\,\\text{eV}$!).\n- **Solar Cell (Photovoltaic):** Sun photons ($hf \\ge E_g$) create electron–hole pairs inside the depletion zone, swept apart by the built-in field to generate DC voltage!',
        formula: 'h f = \\frac{hc}{\\lambda} \\approx E_g \\quad \\text{(LED emission / Solar absorption threshold)}',
      },
      {
        heading: '4. Superconductivity & Modern Materials',
        explanation:
          'Below a **Critical Temperature $T_c$**, certain materials (like Niobium–Titanium at $9\\,\\text{K}$ or YBCO ceramic at $93\\,\\text{K}$ cooled by liquid nitrogen) become **Superconductors**:\n1. **Exactly ZERO electrical resistance** (persistent current flows for years without battery!).\n2. **Meissner Effect:** Actively expels magnetic fields from its interior—allowing **Maglev trains** to float effortlessly and powering high-field **MRI hospital magnets**!',
      },
    ],
    commonMistakes: [
      'Thinking $n$-type silicon is negatively charged—every neutral silicon and neutral phosphorus atom keeps total charge **zero**; "$n$" means negative *majority mobile carriers*!',
      'Using an LED voltage formula expecting blue LEDs to turn on at $0.7\\,\\text{V}$—wide band-gap blue LEDs require ~$2.8\\text{–}3.2\\,\\text{V}$, while red LEDs turn on near ~$1.8\\text{–}2.0\\,\\text{V}$.',
      'Confusing semiconductor resistance-vs-temperature behaviour with metals (semiconductor resistance *drops* as $T$ rises!).',
    ],
    workedExamples: [
      {
        id: 'phy-mat-ex1',
        title: 'Maximum Wavelength Absorbed by a Silicon Solar Cell',
        problem: 'Silicon has band gap $E_g = 1.12\\,\\text{eV}$. Calculate the longest wavelength photon that can generate electricity in a silicon solar cell.',
        solution:
          '1. Convert $E_g$ to Joules: $1.12 \\times 1.602 \\times 10^{-19} = 1.794 \\times 10^{-19}\\,\\text{J}$.\n2. $\\lambda_{\\max} = \\frac{hc}{E_g} = \\frac{(6.626\\times 10^{-34})(3.00\\times 10^8)}{1.794\\times 10^{-19}} \\approx \\mathbf{1.11 \\times 10^{-6}\\text{ m}} = \\mathbf{1108\\text{ nm}}$ (near-infrared, so all visible light $400\\text{–}700\\,\\text{nm}$ works!).',
      },
      {
        id: 'phy-mat-ex2',
        title: 'Predicting LED Colour from Semiconductor Band Gap',
        problem: 'An InGaN LED has band gap $E_g = 2.65\\,\\text{eV}$. What wavelength and colour does it emit?',
        solution:
          '$\\lambda = \\frac{hc}{E_g} = \\frac{1240\\,\\text{eV}\\cdot\\text{nm}}{2.65\\,\\text{eV}} \\approx \\mathbf{468\\text{ nm}}$ (**Blue light**!).',
      },
      {
        id: 'phy-mat-ex3',
        title: 'Forward-Biased Silicon Diode Series Resistor',
        problem: 'A silicon diode ($V_f = 0.7\\,\\text{V}$) is in series with a $470\\,\\Omega$ resistor across a $5.4\\,\\text{V}$ battery. Find the current.',
        solution:
          '$I = \\frac{V_{\\text{supply}} - V_f}{R} = \\frac{5.4 - 0.7}{470} = \\frac{4.7}{470} = \\mathbf{0.010\\text{ A} = 10\\text{ mA}}$.',
      },
    ],
    practiceQuestions: [
      {
        id: 'phy-mat-q1',
        difficulty: 'Foundation',
        prompt: 'Which impurity element turns pure Silicon (Group IV) into a $p$-type semiconductor: Phosphorus (Group V) or Boron (Group III)?',
        hint: 'A $p$-type semiconductor needs an impurity with *fewer* than 4 valence electrons to create positive holes.',
        answer: '**Boron (Group III)** has 3 valence electrons, creating a missing bond (mobile positive hole) $\\implies$ **$p$-type**.',
      },
      {
        id: 'phy-mat-q2',
        difficulty: 'Standard',
        prompt: 'A red GaAsP LED emits light at $\\lambda = 650\\,\\text{nm}$. Estimate its semiconductor band gap $E_g$ in $\\text{eV}$.',
        hint: 'Compute $E_g = \\frac{hc}{\\lambda e}$.',
        answer: '$E_g = \\frac{(6.626\\times 10^{-34})(3.00\\times 10^8)}{(650\\times 10^{-9})(1.602\\times 10^{-19})} \\approx \\mathbf{1.91\\text{ eV}}$.',
      },
      {
        id: 'phy-mat-q3',
        difficulty: 'Standard',
        prompt: 'Why does an NTC thermistor (semiconductor) experience a *drop* in electrical resistance when heated, whereas a copper wire experiences a *rise*?',
        hint: 'Compare carrier concentration $n$ vs lattice vibration scattering in each.',
        answer: 'Copper already has maximum free electrons, so heating only shakes lattice ions faster, scattering electrons and *raising* resistance. In a semiconductor, heating breaks covalent bonds and increases carrier density $n$ *exponentially*, outweighing scattering and *lowering* resistance.',
      },
      {
        id: 'phy-mat-q4',
        difficulty: 'Exam',
        prompt: 'Explain the physics of the **depletion layer** in an unbiased $p$-$n$ junction and how forward vs reverse bias changes its width.',
        hint: 'Describe diffusion across the boundary leaving fixed charged ions, then apply an external voltage.',
        answer: 'At the junction, electrons diffuse from $n$ to $p$ and holes from $p$ to $n$, recombining and leaving immobile positive donor ions on the $n$-side and negative acceptor ions on the $p$-side—creating an internal electric field that halts further diffusion (**depletion layer**). **Forward bias** ($+$ to $p$) opposes this internal field and **narrows** the layer so current flows; **reverse bias** ($+$ to $n$) reinforces it, **widening** the layer and blocking current.',
      },
    ],
    quickRecap: [
      'Conductors overlap VB/CB ($E_g=0$); insulators have huge $E_g$; semiconductors have $E_g \\sim 1\\,\\text{eV}$.',
      'Group V dopants make $n$-type (extra electrons); Group III dopants make $p$-type (extra holes).',
      'LEDs convert $E_g$ to light ($hf \\approx E_g$); solar cells convert photons ($hf \\ge E_g$) to electricity.',
      'Superconductors exhibit zero resistance and magnetic flux expulsion (Meissner effect) below $T_c$.',
    ],
  },
};
