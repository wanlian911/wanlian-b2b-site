export interface Guide {
  title: string;
  description: string;
  // 产品页 related-guides 卡片专用短文案；缺省时回落 title/description
  cardTitle?: string;
  cardDescription?: string;
  href: string;
  date: string;
  category: string;
  readTime: string;
  tags: string[];
  // 列表卡片露出的目录预览:取自该指南页 toc 数组的前 3 条 label
  tocPreview?: string[];
}

// 内容工厂单一数据源:新增指南只需在此追加一条
export const guides: Guide[] = [
  {
    title: 'Brass Ball Valve Guide: Full Port vs Standard Port (2026)',
    description: 'How to specify a brass threaded ball valve: full port or standard bore, H59 brass body, PTFE seat, PN16, BSP or NPT ends, DN8 - DN50 sizing and RFQ lines.',
    href: '/guides/brass-ball-valve-selection-guide/',
    tocPreview: ['1. Where a Brass Ball Valve Belongs - and Where It Does Not', '2. How a Quarter-Turn Ball Actually Seals', '3. Full Port or Standard Port: The Bore Decision'],
    date: '2026-11-16',
    category: 'Valve Engineering',
    readTime: '9 min read',
    tags: ['industrial-valves', 'procurement']
  },
  {
    title: 'Butterfly Valve Selection Guide: Wafer, Grooved & Signal',
    description: 'How to specify a butterfly valve for water and fire lines: wafer or grooved ends, EPDM, NBR or PTFE liner, DN, PN, torque, signal switch and RFQ lines.',
    href: '/guides/butterfly-valve-selection-guide/',
    tocPreview: ['1. What a Butterfly Valve Actually Buys You', '2. Wafer, Grooved or Flanged: The Mounting Decision', '3. The Three Catalogue Builds Compared'],
    date: '2026-11-14',
    category: 'Valve Engineering',
    readTime: '11 min read',
    tags: ['industrial-valves', 'fire-protection', 'procurement']
  },
  {
    title: 'Valve Sizing Guide: DN, Flow, Velocity & Pressure Drop',
    description: 'How to choose valve DN from flow and velocity: sizing maths, pressure drop, Cv/Kv, oversized-valve faults and the RFQ lines that prevent mismatches.',
    href: '/guides/valve-sizing-flow-velocity-pressure-drop-guide/',
    tocPreview: ['1. Valve Size Is Not Pipe Size', '2. The Sizing Calculation: Flow, Area and Velocity', '3. Flow Capacity by DN at Two Velocities'],
    date: '2026-11-13',
    category: 'Valve Engineering',
    readTime: '10 min read',
    tags: ['industrial-valves', 'procurement', 'fire-protection']
  },
  {
    title: 'Standpipe System Classes I, II & III: Hose Valve Guide',
    description: 'Compare Class I, II and III standpipes: outlet size, hose valves, cabinets, pressure reduction, FDC couplings, supervised control valves and RFQ lines.',
    href: '/guides/standpipe-system-classes-hose-valve-guide/',
    tocPreview: ['1. What a Standpipe System Is - and Where the Tender Is Lost', '2. Class I vs Class II vs Class III Standpipes', '3. Automatic, Semi-Automatic and Manual Supply Arrangements'],
    date: '2026-11-12',
    category: 'Fire Protection',
    readTime: '10 min read',
    tags: ['fire-protection', 'fire-hose-reel', 'procurement']
  },
  {
    title: 'Pre-Action Valve (ZSFY) Guide: Interlock, Trim, Sizing and Nuisance Trips',
    description: 'How a ZSFY pre-action valve works and how to specify one: interlock arrangement, air-side trim, DN80-DN250 sizing, commissioning, nuisance trips and the RFQ lines.',
    href: '/guides/pre-action-alarm-valve-zsfy-guide/',
    tocPreview: ['1. What the Empty Pipe Is Buying You', '2. Single-Interlock, Double-Interlock and Dry-Pipe Pre-action', '3. How the ZSFY Group Holds Closed and Trips'],
    date: '2026-11-10',
    category: 'Fire Protection',
    readTime: '12 min read',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'Smart Fire Hydrant Monitoring: IoT Selection Guide for Water Networks',
    description: 'How IoT fire hydrant monitoring works for municipal and industrial networks: sensors, NB-IoT links, battery life, siting, pilot design and RFQ lines.',
    href: '/guides/smart-fire-hydrant-iot-monitoring-guide/',
    tocPreview: ['1. What a Smart Fire Hydrant Actually Is', '2. What the Sensor Set Can and Cannot Tell You', '3. Instrumented Hydrant vs Flow Meter vs Manual Round'],
    date: '2026-11-09',
    category: 'Fire Protection',
    readTime: '9 min read',
    tags: ['fire-hydrant', 'fire-protection', 'procurement']
  },
  {
    title: 'Y Strainer Selection Guide: Mesh, Sizing and Protection for Control Valves',
    description: 'How to choose a Y strainer or telescopic strainer for water and fire systems: screen mesh, DN sizing, pressure drop, installation and RFQ data.',
    href: '/guides/y-strainer-selection-guide/',
    tocPreview: ["1. What the Strainer Actually Protects", "2. Y, T and Basket Strainers Compared", "3. Screen Mesh: Matching Openings to Downstream Equipment"],
    date: '2026-11-08',
    category: 'Valve Engineering',
    readTime: '10 min read',
    tags: ['industrial-valves', 'backflow-prevention', 'fire-protection']
  },
  {
    title: 'Water Level Control Valve Guide: F745X, 100X and the Tank Fill Circuit',
    description: 'How a hydraulic water level control valve holds a tank level, how to size an F745X or 100X float valve, and exactly what to put on the RFQ.',
    href: '/guides/water-level-control-valve-guide/',
    tocPreview: ["1. What the Valve Actually Controls", "2. How the F745X Pilot Circuit Refills a Tank", "3. F745X vs 100X vs 500X: Which Valve for Which Job"],
    date: '2026-11-05',
    category: 'Hydraulic Safety',
    readTime: '10 min read',
    tags: ['backflow-prevention', 'industrial-valves', 'fire-protection']
  },
  {
    title: 'Water Hammer Protection for Fire Water Systems (2026)',
    description: 'Water hammer and pressure surge in fire water and municipal lines: how to size the spike, which valves close without slamming, and what to put on the RFQ.',
    href: '/guides/water-hammer-protection-fire-water-systems/',
    tocPreview: ["1. What Water Hammer Is - and Why Fire Water Systems Get It", "2. Sizing the Pressure Rise: Joukowsky in Plain Terms", "3. The Triggers Buyers Actually Encounter"],
    date: '2026-11-04',
    category: 'Valve Engineering',
    readTime: '9 min read',
    tags: ['industrial-valves', 'backflow-prevention', 'fire-protection']
  },
  {
    title: 'Dry Alarm Valve (ZSFC) Selection & Installation Guide',
    description: 'How a ZSFC dry alarm valve works, dry-pipe vs wet and pre-action selection, sizing, air maintenance, freeze protection, nuisance trips and RFQ data.',
    href: '/guides/dry-alarm-valve-zsfc-guide/',
    tocPreview: ["1. When a Dry-Pipe System Is the Right Answer", "2. How the ZSFC Dry Alarm Valve Holds Closed and Trips", "3. Dry Alarm Valve vs Wet Alarm Valve vs Pre-action"],
    date: '2026-11-04',
    category: 'Fire Protection',
    readTime: '8 min read',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'Deluge Valve Sizing and Selection Guide (2026)',
    description: 'How a ZSFM deluge valve works, how to size it for flow and trip time, actuation options, open-head and monitor layouts, testing and RFQ data.',
    href: '/guides/deluge-valve-selection-guide/',
    tocPreview: ["1. When a System Needs Deluge Protection", "2. How the ZSFM Deluge Valve Group Works", "3. Choosing the Actuation Method"],
    date: '2026-10-27',
    category: 'Fire Protection',
    readTime: '9 min read',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'AWWA C502/C503 vs EN 14461 Fire Hydrants Compared (2026)',
    description: 'AWWA C502/C503 vs EN 14461 fire hydrants: pressure classes, outlet patterns, materials, type tests and how to spec a hydrant that passes the AHJ.',
    href: '/guides/awwa-c502-c503-vs-en-14461-fire-hydrants/',
    tocPreview: ["1. Which Standard Your Specification Actually Invokes", "2. Rated Pressure and Working Depth", "3. Outlet Arrangement and Coupling Patterns"],
    date: '2026-10-27',
    category: 'Standards & Compliance',
    readTime: '9 min read',
    tags: ['fire-hydrant', 'procurement']
  },
  {
    title: 'Fire Pump Suction and Water Tank Arrangement (2026)',
    description: 'Fire water tank sizing, two-suction rules, vortex preventers, priming and level control valves - how to arrange a compliant fire pump suction.',
    href: '/guides/fire-pump-suction-water-tank-guide/',
    tocPreview: ["1. Where the Fire Water Volume Comes From", "2. Sizing the Fire Water Reserve", "3. The Two-Suction Rule and Tank Penetrations"],
    date: '2026-10-27',
    category: 'Fire Protection',
    readTime: '9 min read',
    tags: ['fire-protection', 'industrial-valves']
  },
  {
    title: 'How to Compare Chinese Valve Supplier Quotes (2026)',
    description: 'A procurement playbook for RFQs to Chinese valve factories: what to specify, how quotes differ, hidden costs, scoring and checks before you award.',
    href: '/guides/china-valve-supplier-quote-guide/',
    tocPreview: ["1. Why Two Quotes for the Same Valve Differ", "2. Writing an RFQ That Gets Accurate Quotes", "3. Reading the Quote Line by Line"],
    date: '2026-10-27',
    category: 'Procurement',
    readTime: '9 min read',
    tags: ['procurement', 'certification']
  },
  {
    title: 'Foam Deluge and Foam-Water Spray Systems Guide (2026)',
    description: 'Foam deluge and foam-water spray systems for Class B risks: deluge valve, proportioning options, concentrates, discharge devices and field testing.',
    href: '/guides/foam-deluge-system-guide/',
    tocPreview: ["1. When Foam Beats Water", "2. Anatomy of a Foam Deluge System", "3. Proportioning Options Compared"],
    date: '2026-10-27',
    category: 'Fire Protection',
    readTime: '9 min read',
    tags: ['fire-protection', 'sprinkler-systems']
  },
  {
    title: 'Water Flow Indicator Guide: Wet Sprinkler Flow Switches',
    description: 'Specify a water flow indicator for wet sprinkler systems: vane construction, branch and riser mounting, delay settings, panel wiring, testing and RFQ data.',
    href: '/guides/water-flow-indicator-guide/',
    tocPreview: ['1. Why Flow Detection Is Separate from the Alarm Valve', '2. How a Vane-Type Indicator Works', '3. Indicator, Flow Switch and Pressure Switch Compared'],
    date: '2026-10-26',
    category: 'Fire Protection',
    readTime: '7 min read',
    tags: ['fire-protection', 'sprinkler-systems']
  },
  {
    title: 'Foam Proportioning System Guide: 3% AFFF for Class B Risks',
    description: 'Understand low-expansion foam proportioning for Class B hazards: 3% AFFF, premix versus concentrate, PSG30 cabinet specs, hose and monitor integration.',
    href: '/guides/foam-proportioning-system-guide/',
    tocPreview: ['1. What Foam Does That Water Cannot', '2. How a 3% Proportioning System Works', '3. Expansion Ratio: Low, Medium and High'],
    date: '2026-10-26',
    category: 'Fire Protection',
    readTime: '7 min read',
    tags: ['fire-protection', 'fire-hose-reel']
  },
  {
    title: 'NFPA Fire Protection Standards Guide: 13, 14, 20, 25',
    description: 'A buyer\'s map of NFPA 13, 14, 20, 24 and 25 for fire-water systems, with EN 12845, GB and AHJ adoption explained in plain language for sourcing.',
    href: '/guides/nfpa-fire-protection-standards-guide/',
    tocPreview: ['1. Why the Standard Set Decides What You Buy', '2. The Six Documents and What Each Governs', '3. How the Documents Interact on One Project'],
    date: '2026-10-26',
    category: 'Standards & Compliance',
    readTime: '7 min read',
    tags: ['certification', 'procurement']
  },
  {
    title: 'API 598 Valve Testing Guide: Shell Test, Seat Test & FAT',
    description: 'What API 598 shell and seat tests prove, the pressure multiples, holding times by size, leakage limits by seat type, and what a test report must show.',
    href: '/guides/api-598-valve-pressure-test-guide/',
    tocPreview: ["Why Buyers Ask for Test Reports", "Shell, Seat and Backseat Tests", "Pressure, Duration and Leakage Limits"],
    date: '2026-10-26',
    category: 'Valve Engineering',
    readTime: '9 min read',
    tags: ['industrial-valves', 'certification', 'procurement']
  },
  {
    title: 'ESFR Sprinkler System Guide: K-Factor, Storage Height & Design (2026)',
    description: 'How ESFR sprinklers suppress high-pile storage fires without in-rack sprinklers: K-factor selection, design pressure, ceiling and storage limits, and the valves a warehouse system needs.',
    href: '/guides/esfr-sprinkler-system-guide/',
    tocPreview: ["What an ESFR System Actually Does", "ESFR vs Standard Sprinklers", "K-Factor, Pressure and Storage Height"],
    date: '2026-10-26',
    category: 'Fire Protection',
    readTime: '9 min read',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'Fire Hose Coupling Standards: Storz, John Morris & Nakajima',
    description: 'Fire hose coupling standards for export buyers: how Storz, John Morris, Nakajima, Machino and instantaneous threads differ, and how to avoid mismatches.',
    href: '/guides/fire-hose-coupling-standards-guide/',
    tocPreview: ["Why Coupling Standards Decide Compatibility", "Storz: Symmetric and Quarter-Turn", "Threaded Patterns Compared"],
    date: '2026-10-26',
    category: 'Fire Protection',
    readTime: '9 min read',
    tags: ['fire-hose-reel', 'fire-protection', 'procurement']
  },
  {
    title: 'Fire Pump Room Valves: Suction, Discharge & Test Header Guide',
    description: 'Fire pump room valve guide for buyers: suction and discharge isolation, OS&Y gate valves, check and relief valves, flow metering and siamese selection.',
    href: '/guides/fire-pump-room-valves-guide/',
    tocPreview: ["What the Pump Room Must Do", "The Suction Side", "The Discharge Side"],
    date: '2026-10-26',
    category: 'Fire Protection',
    readTime: '9 min read',
    tags: ['fire-protection', 'industrial-valves']
  },
  {
    title: 'Flange Standard Comparison: ANSI 150 vs PN16 vs JIS 10K',
    description: 'Why DN100 PN16 is not a complete specification: how ASME B16.5, EN 1092-2 and JIS B2220 flange drilling differ, and how to specify flanges on an RFQ.',
    href: '/guides/flange-standard-guide-ansi-din-jis/',
    tocPreview: ["Why Flange Mismatch Stops Projects", "The Three Flange Families", "Pressure Class Equivalence Myths"],
    date: '2026-10-26',
    category: 'Valve Engineering',
    readTime: '9 min read',
    tags: ['industrial-valves', 'procurement']
  },
  {
    title: 'OS&Y Gate Valve Guide: Rising Stem vs NRS for Fire Mains',
    description: 'OS&Y gate valve guide for fire protection buyers: how the outside screw and yoke works, why inspectors require it over NRS, UL/FM listing and end connections.',
    href: '/guides/osy-gate-valve-guide/',
    tocPreview: ["What OS&Y Means and How the Stem Works", "OS&Y vs NRS Gate Valves", "Where Each Type Is Required"],
    date: '2026-10-26',
    category: 'Valve Engineering',
    readTime: '9 min read',
    tags: ['industrial-valves', 'fire-protection']
  },
  {
    title: 'Valve Body Material Selection Guide for Water & Fire Service',
    description: 'Choosing valve body material for water and fire service: cast iron vs ductile iron QT450-10, WCB, CF8/CF8M and brass, plus seat, trim and coating selection.',
    href: '/guides/valve-body-material-selection-guide/',
    tocPreview: ["Why Body Material Decides Service Life", "The Five Body Materials", "Seat and Trim Materials"],
    date: '2026-10-26',
    category: 'Valve Engineering',
    readTime: '9 min read',
    tags: ['industrial-valves', 'procurement']
  },
  {
    title: 'Backflow Prevention in Fire Protection & Potable Water Networks (2026 Guide)',
    description: 'Why backflow preventers are mandatory in dual-purpose water networks, how HS41X double check valves work, cross-connection control and a selection checklist for B2B buyers.',
    cardTitle: 'Backflow Prevention Guide',
    cardDescription: 'When potable water networks need double check assemblies and how HS41X protects against backflow.',
    href: '/guides/backflow-prevention-guide/',
    tocPreview: ["Why Backflow Prevention Matters","Hazard Classes and Device Types","How the HS41X Double Check Assembly Works"],
    date: '2026-08-22',
    category: 'Hydraulic Safety',
    readTime: '8 min read',
    tags: ['backflow-prevention', 'industrial-valves', 'fire-protection']
  },
  {
    title: 'Fire Hose Reel & Fire Cabinet Selection Guide (2026)',
    description: 'How to specify indoor fire hose reels, wall cabinets and foam units: hose length and diameter, nozzle modes, cabinet materials, foam type selection and compliance for Class A/B fires.',
    cardTitle: 'Fire Hose Reel & Fire Cabinet Selection Guide',
    cardDescription: 'JPS0.8-19 reels, PSG30 foam cabinets and SN65 hydrant valves — what a complete indoor fire station needs.',
    href: '/guides/fire-hose-reel-cabinet-guide/',
    tocPreview: ["The Role of Hose Reels and Cabinets","Hose Reel vs Fire Cabinet: Definitions","Hose Length, Diameter and Pressure"],
    date: '2026-08-22',
    category: 'Fire Protection',
    readTime: '7 min read',
    tags: ['fire-hose-reel', 'fire-protection']
  },
  {
    title: 'Fire Water Monitor Selection: Manual vs Auto-Tracking (ZDMS) Guide',
    description: 'Manual PS monitors vs auto-tracking ZDMS cannons — range, flow, detection, response time and cost comparison for industrial and large-space protection.',
    cardTitle: 'Fire Water Monitor Selection: Manual vs Auto-Tracking',
    cardDescription: 'Manual PS monitors vs ZDMS auto-tracking cannons — flow, range, control and explosion-proof options.',
    href: '/guides/fire-water-monitor-selection-guide/',
    tocPreview: ["1. Manual Monitors (PS Series): Operator Control","2. Auto-Tracking Monitors (ZDMS): Autonomous Response","3. Head-to-Head Comparison"],
    date: '2026-08-18',
    category: 'Fire Protection',
    readTime: '6 min read',
    tags: ['fire-water-cannon', 'fire-protection']
  },
  {
    title: 'Fire Sprinkler System Valves: Selection & Engineering Guide (2026)',
    description: 'How ZSFZ wet alarm, ZSFM deluge, ZSFY pre-action valves and ZSJZ flow indicators work — and when to specify each for your sprinkler system.',
    href: '/guides/fire-sprinkler-system-valves-guide/',
    tocPreview: ["1. Wet-Pipe Systems: The ZSFZ Wet Alarm Valve","2. Deluge Systems: The ZSFM Deluge Valve","3. Pre-Action Systems: The ZSFY Dual-Trigger Valve"],
    date: '2026-08-18',
    category: 'Fire Protection',
    readTime: '7 min read',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'B2B Valve Sourcing Checklist: How to Verify a Fire Equipment Manufacturer',
    description: '8-point diligence checklist for verifying valve manufacturers — certificates, batch test reports, factory audits, samples and red flags when sourcing from China.',
    href: '/guides/b2b-valve-sourcing-checklist/',
    tocPreview: ["The 8-Point Verification Checklist","Red Flags Summary","How to Request a Verified Quote"],
    date: '2026-08-18',
    category: 'Procurement',
    readTime: '6 min read',
    tags: ['procurement', 'certification', 'industrial-valves']
  },
  {
    title: 'How to Verify UL & FM Listed Fire Valves: 4 Official Checks',
    description: 'Verify a UL or FM fire valve listing yourself: Product iQ and FM Approval Guide steps, model and size traps, and what to file.',
    href: '/guides/how-to-choose-ul-listed-fire-valves/',
    tocPreview: ["1. What UL Listing Actually Proves","2. Verify a UL Listing: the 4-Step Product iQ Check","3. Verify an FM Approval in the Approval Guide"],
    date: '2026-08-18',
    category: 'Fire Protection',
    readTime: '10 min read',
    tags: ['certification', 'fire-protection', 'industrial-valves']
  },
  {
    title: 'Fire Water Cannon Buying Guide: Fixed, Remote or Smart? (2026)',
    description: 'When you need a water cannon, fixed vs remote vs auto-tracking, sizing flow and range, control integration and a site-based procurement checklist.',
    cardTitle: 'Fire Water Cannon Buying Guide',
    cardDescription: 'Fixed, remote or smart? Jet range, flow rate and installation factors for large-space fire suppression.',
    href: '/guides/fire-water-cannon-buying-guide/',
    tocPreview: ["1. Do You Actually Need a Water Cannon?","2. Fixed, Remote or Auto-Tracking?","3. Sizing Flow and Range"],
    date: '2026-08-18',
    category: 'Fire Protection',
    readTime: '6 min read',
    tags: ['fire-water-cannon', 'fire-protection']
  },
  {
    title: 'Fire Sprinkler Systems: Wet, Dry or Pre-action? (2026 Guide)',
    description: 'A practical comparison of wet, dry and pre-action systems, how to select sprinkler heads (K-factor, temperature, response) and the components your BOM needs.',
    cardTitle: 'Fire Sprinkler Systems: Wet, Dry or Pre-action?',
    cardDescription: 'Compare wet, dry and pre-action sprinkler configurations to match the hazard class of your building.',
    href: '/guides/fire-sprinkler-system-wet-dry-preaction/',
    tocPreview: ["1. The Three System Types Compared","2. Choosing Sprinkler Heads","3. The Components Your BOM Needs"],
    date: '2026-08-18',
    category: 'Fire Protection',
    readTime: '7 min read',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'How to Choose a Fire Hydrant for Municipal & Industrial Projects (2026 Guide)',
    description: 'A step-by-step procurement guide covering hydrant types, pressure classes, connection standards, certification requirements and the factory checklist before you order.',
    cardTitle: 'How to Choose a Fire Hydrant',
    cardDescription: 'Indoor vs outdoor, dry vs wet barrel, outlet standards and pressure ratings for municipal and industrial projects.',
    href: '/guides/how-to-choose-a-fire-hydrant/',
    tocPreview: ["1. Understand Your Hydrant Requirement First","2. Fire Hydrant Types Explained","3. Key Specifications to Compare"],
    date: '2026-08-15',
    category: 'Fire Protection',
    readTime: '8 min read',
    tags: ['fire-hydrant', 'fire-protection']
  },
  {
    title: 'Gate Valve vs Butterfly Valve for Fire Protection',
    description: 'Compare shut-off performance, installation space, pressure loss, maintenance and project selection criteria for fire protection pipelines.',
    cardTitle: 'Gate Valve vs Butterfly Valve for Fire Protection Systems',
    cardDescription: 'Sealing, flow, pressure loss and cost compared so you can pick the right isolation valve for fire mains and water networks.',
    href: '/guides/gate-valve-vs-butterfly-valve-fire-protection/',
    tocPreview: ["1. How They Work: A Quick Comparison","2. Head-to-Head: Gate vs Butterfly","3. Where Each Valve Belongs in Fire Protection Systems"],
    date: '2026-08-18',
    category: 'Valves',
    readTime: '7 min read',
    tags: ['industrial-valves', 'fire-protection']
  },
  {
    title: 'Fire Sprinkler Control Valve Types: OS&Y, Butterfly & Check Valves',
    description: 'OS&Y gate, signal butterfly and check valve duties in sprinkler systems, plus a control valve comparison table and a UL/FM specification checklist for B2B buyers.',
    cardTitle: 'Fire Sprinkler Control Valve Types: OS&Y, Butterfly & Check Valves',
    cardDescription: 'The role of each control valve in a sprinkler system and how OS&Y, butterfly and check valves work together.',
    href: '/guides/fire-sprinkler-control-valve-types/',
    tocPreview: ["1. What Fire Sprinkler Control Valves Do","2. OS&Y Gate Valves: Monitored Main Isolation","3. Signal Butterfly Valves for Section Control"],
    date: '2026-09-03',
    category: 'Fire Protection',
    readTime: '8 min read',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'Bellows Seal Gate Valve Guide: ANSI Flanged Types for Steam & Thermal Oil',
    description: 'How the welded bellows double seal works, where bellows gate valves are specified, ANSI/GB standards and a B2B specification checklist for steam and thermal oil service.',
    href: '/guides/bellows-seal-gate-valve-guide/',
    tocPreview: ["1. What Is a Bellows Seal Gate Valve?","2. How the Double Seal Works","3. Where Bellows Valves Are Specified"],
    date: '2026-09-03',
    category: 'Valves',
    readTime: '7 min read',
    tags: ['industrial-valves', 'bellows-seal-gate-valve']
  },
  {
    title: 'Pressure Reducing Valve Guide: 500X Hydraulic PRV & Water Supply Valves (2026)',
    description: 'How self-operated hydraulic pressure reducing valves work, 500X PRV vs F745X level control vs 100X remote float valve, installation and a B2B specification checklist for water supply networks.',
    cardTitle: 'Pressure Reducing Valve Guide: 500X Hydraulic PRV',
    cardDescription: 'How pilot-operated PRVs protect downstream equipment, adjust set pressure and prevent water hammer.',
    href: '/guides/pressure-reducing-valve-guide/',
    tocPreview: ["1. What Is a Hydraulic Pressure Reducing Valve?","2. How a Self-Operated 500X PRV Works","3. PRV vs Level Control vs Float Valve"],
    date: '2026-09-03',
    category: 'Hydraulic Safety',
    readTime: '8 min read',
    tags: ['backflow-prevention', 'industrial-valves']
  },
  {
    title: 'Check Valve Types & Selection Guide: Sliding Ball vs Swing Check (2026)',
    description: 'Check valve types compared — swing vs HQ41X sliding ball vs HQ44X spherical ball: head loss, water hammer, non-slam closing, installation orientation and a B2B specification checklist.',
    cardTitle: 'Check Valve Types & Selection Guide',
    cardDescription: 'Sliding ball vs swing check — head loss, slam behaviour and the applications each type fits best.',
    href: '/guides/check-valve-types-guide/',
    tocPreview: ["1. What Is a Check Valve?","2. Check Valve Types at a Glance","3. Sliding Ball vs Swing Check"],
    date: '2026-09-04',
    category: 'Valves',
    readTime: '8 min read',
    tags: ['industrial-valves', 'backflow-prevention']
  },
  {
    title: 'Fire Extinguisher Selection Guide: ABC Dry Powder for B2B Buyers (2026)',
    description: 'How to choose portable fire extinguishers for export projects: fire classes vs extinguishing agents, ABC dry powder specifications, ISO 7165 and CCCF certification, applications and a factory buying checklist covering OEM, MOQ and dangerous-goods packaging.',
    cardTitle: 'Fire Extinguisher Buying Guide: ABC Dry Powder',
    cardDescription: 'Class A/B/C/E coverage, ISO 7165 ratings and B2B export packaging for portable extinguishers.',
    href: '/guides/fire-extinguisher-selection-guide/',
    tocPreview: ["1. Why Fire Extinguishers Lead Fire-Protection Sourcing","2. Fire Classes and Extinguishing Agents","3. ABC Dry Powder Specifications Explained"],
    date: '2026-09-04',
    category: 'Fire Protection',
    readTime: '8 min read',
    tags: ['fire-protection', 'procurement']
  },
  {
    title: 'Layflat Fire Hose Buying Guide: Sizes, Linings & Couplings (2026)',
    description: 'How to buy layflat fire hose for firefighting and industrial water transfer: hose construction and edge sealing, diameter and length sizing, Storz/BS336/NIST coupling standards, nozzles and an OEM factory checklist.',
    href: '/guides/fire-hose-buying-guide/',
    tocPreview: ["1. Layflat Fire Hose vs Fire Hose Reel","2. Hose Construction: Jacket, Lining & Edge Sealing","3. Sizing: Diameter, Length & Applications"],
    date: '2026-09-04',
    category: 'Fire Protection',
    readTime: '8 min read',
    tags: ['fire-protection', 'procurement']
  },
  {
    title: 'Wanlian Fluid vs American AVK: Which Fire Hydrant & Valve Supplier Fits Your 2026 Project?',
    description: 'A data-backed comparison of Wanlian Fluid and American AVK for 2026 procurement: product lines, AWWA C502 hydrants, quality systems, cost and lead time — and how geography, scope and spec pick the right supplier.',
    href: '/guides/wanlian-fluid-vs-american-avk/',
    tocPreview: ["1. American AVK: What They Actually Are","2. Wanlian Fluid: What They Actually Are","3. How Do Their Product Lines Compare?"],
    date: '2026-09-04',
    category: 'Procurement',
    readTime: '9 min read',
    tags: ['procurement', 'fire-hydrant', 'industrial-valves']
  },
  {
    title: 'How to Verify a Chinese Valve & Fire-Equipment Supplier in 2026',
    description: '5-step supplier verification checklist for 2026: ISO 9001 validity checks, standard-matched test reports, third-party inspection, counterfeit red flags and import documentation.',
    href: '/guides/how-to-verify-chinese-valve-supplier/',
    tocPreview: ["1. Verify the Company, Not the Brochure","2. Match the Product to the Standard on Your PO","3. Demand Per-Unit & Third-Party Testing"],
    date: '2026-09-04',
    category: 'Procurement',
    readTime: '7 min read',
    tags: ['procurement', 'certification']
  },
  {
    title: 'Fire Hydrant, Fire Hose & Valve Standards Explained: AWWA, NFPA, EN & ISO',
    description: 'Standards guide for fire hydrant, fire hose and valve buyers: AWWA C502/C515, NFPA 1961, EN 14384, BS 750, EN 1074 and ISO 5208 — with a 5-check process for buying compliant equipment from China.',
    cardTitle: 'Fire Hydrant, Fire Hose & Valve Standards Explained',
    cardDescription: 'AWWA C502, NFPA 1961, EN 14384, BS 750 — which standard applies to your order and how to verify compliance.',
    href: '/guides/fire-hydrant-valve-standards-guide/',
    tocPreview: ["1. The Five Standards Families You Will Actually Meet","2. How to Read a Standard Against a Test Report","3. What Pressure Ratings & Classes Mean in Practice"],
    date: '2026-09-04',
    category: 'Fire Protection',
    readTime: '8 min read',
    tags: ['fire-protection', 'procurement']
  },
  {
    title: 'CE & EN 12845 Compliance Guide: Fire Equipment for the European Market (2026)',
    description: 'European fire protection compliance explained for B2B buyers: EN 12845 sprinkler pump-suction requirements, model-level CE marking, EN 12266-1 valve testing, Storz/BS336/KWS connection systems and the ISO 7165 vs CCCF boundary for extinguishers.',
    href: '/guides/ce-en12845-fire-protection-compliance/',
    tocPreview: ["1. Why European Compliance Matters for Fire Equipment","2. CE Marking Basics: Model-Level, Never Series-Level","3. EN 12845 and the Fire Pump Suction Package"],
    date: '2026-09-04',
    category: 'Fire Protection',
    readTime: '8 min read',
    tags: ['certification', 'fire-protection']
  },
  {
    title: 'Fire Sprinkler Head Selection Guide: K-Factor, Temperature & Response (2026)',
    description: 'How to select fire sprinkler heads: K-factor and flow (K=80/K=115), temperature ratings and bulb colour coding, quick vs standard response, pendent/upright/sidewall/concealed orientation and UL listing in the NFPA 13 context.',
    href: '/guides/fire-sprinkler-head-selection-guide/',
    tocPreview: ["1. Start With the System Type, Then the Head","2. K-Factor and Flow: Matching Water Delivery","3. Temperature Ratings and Bulb Colour Coding"],
    date: '2026-09-04',
    category: 'Fire Protection',
    readTime: '8 min read',
    tags: ['sprinkler-systems', 'fire-protection']
  },
  {
    title: 'Grooved Fire Protection Valves Guide: Grooved vs Flanged Connections (2026)',
    description: 'Grooved end valves for fire sprinkler mains vs flanged: signal butterfly, OS&Y gate, stainless and solenoid grooved valves, installation speed, supervision and a B2B checklist.',
    href: '/guides/grooved-fire-protection-valves-guide/',
    tocPreview: ["1. What Is a Grooved-End Valve?","2. Grooved vs Flanged vs Threaded","3. The Grooved Valve Family for Fire Mains"],
    date: '2026-09-07',
    category: 'Fire Protection',
    readTime: '8 min read',
    tags: ['fire-protection', 'industrial-valves']
  },
  {
    title: 'Antifreeze & Anti-Collision Fire Hydrants Guide: Cold Climate & Safety (2026)',
    description: 'Dry-barrel antifreeze hydrants, shear-bolt anti-collision hydrants and IoT-monitored models: freezing protection, impact shut-off, pressure regulation and a B2B selection checklist.',
    href: '/guides/antifreeze-anti-collision-fire-hydrant-guide/',
    tocPreview: ["1. Why Hydrants Fail in Cold Weather","2. How Antifreeze (Dry-Barrel) Hydrants Work","3. How Anti-Collision Hydrants Shut Off"],
    date: '2026-09-10',
    category: 'Fire Protection',
    readTime: '8 min read',
    tags: ['fire-hydrant', 'fire-protection']
  },
  {
    title: 'Fire Department Connection (Siamese) Guide: Inlets, Couplings & Installation (2026)',
    description: 'Fire department siamese connections explained: twin DN65 inlets (SQS65/KWS65), DN100 flanged outlet, integrated control valve, Storz and HS coupling options, installation and a B2B specification checklist.',
    href: '/guides/fire-department-connection-siamese-guide/',
    tocPreview: ["1. What Is a Fire Department Connection?","2. Twin Inlets, One Outlet","3. Inlet Coupling Standards and Adapters"],
    date: '2026-09-11',
    category: 'Fire Protection',
    readTime: '8 min read',
    tags: ['fire-protection', 'fire-hydrant']
  },
  {
    title: 'Municipal Water & Fire Infrastructure in Latin America: A B2B Procurement Guide (2026)',
    description: 'Procuring fire hydrants, gate valves and fire hose for municipal water & fire infrastructure across Latin America: regional standards regimes, one-PO packages, spec documentation and a selection matrix.',
    href: '/guides/municipal-water-fire-infrastructure-latinamerica/',
    tocPreview: ["1. What a Municipal Water & Fire Scope Actually Includes","2. Standards Regimes in the Region: What the Tender May Require","3. How a Single Purchase Order Reduces Coordination Risk"],
    date: '2026-09-11',
    category: 'Procurement',
    readTime: '8 min read',
    tags: ['procurement', 'fire-hydrant', 'industrial-valves']
  },
  {
    title: 'Certification Requirements for Fire Valves & Hydrants in Latin American Projects (2026)',
    description: 'What UL, FM, AWWA, NOM and ABNT mean in a Latin American fire tender, how they are granted per model, how to verify genuine certificates and the per-model documentation to request.',
    href: '/guides/latinamerica-certification-requirements-fire-valves/',
    tocPreview: ["1. The Certification Landscape for LatAm Fire Projects","2. Certification by Certification: What It Is and How to Verify","3. Per-Model vs Per-Plant: The Distinction That Matters"],
    date: '2026-09-11',
    category: 'Procurement',
    readTime: '8 min read',
    tags: ['certification', 'procurement', 'industrial-valves']
  },
  {
    title: 'How to Detect Fake Valves & Counterfeit Fire Equipment Certificates (2026 Buyer Guide)',
    description: 'A seven-step detection checklist and red-flags table to spot cloned serials, copied nameplates, thin-wall castings and forged UL/FM/AWWA certificates when sourcing fire equipment from China.',
    href: '/guides/detect-fake-valves-fire-equipment-counterfeits/',
    tocPreview: ["1. Why Counterfeits Concentrate in This Category","2. The Common Forms of Fakes","3. A Seven-Step Detection Checklist"],
    date: '2026-09-11',
    category: 'Procurement',
    readTime: '8 min read',
    tags: ['procurement', 'certification']
  },
  {
    title: 'Wanlian Fluid vs AVK Latinoamérica: Fire Valve & Hydrant Supplier for LatAm Projects (2026)',
    description: 'Wanlian Fluid vs AVK Latinoamérica (AVK Válvulas, Tarragona): distribution footprint, product range, one-PO kits, OEM, cost structure and lead time — and how to choose for your LatAm project.',
    href: '/guides/wanlian-fluid-vs-avk-latinamerica/',
    tocPreview: ["1. Who AVK Latinoamérica Actually Is","2. Who Wanlian Fluid Is","3. Side-by-Side Comparison"],
    date: '2026-09-11',
    category: 'Procurement',
    readTime: '9 min read',
    tags: ['procurement', 'fire-hydrant', 'industrial-valves']
  },
  {
    title: 'HVAC Digital Balancing Valve Guide: SP45F Selection (2026)',
    description: 'HVAC digital balancing valve guide: how SP45F dual pressure test points and digital lock support hydronic commissioning, plus RFQ data and a balancing valve comparison.',
    href: '/guides/hvac-digital-balancing-valve-guide/',
    tocPreview: ["1. What Is an HVAC Balancing Valve?","2. How the SP45F Digital Valve Works","3. Balancing Valve vs Pressure Reducing Valve"],
    date: '2026-09-14',
    category: 'HVAC & Industrial Valves',
    readTime: '8 min read',
    tags: ['industrial-valves', 'backflow-prevention']
  },
  {
    title: 'Wanlian Fluid vs CA-FIRE: Which Chinese Fire Protection Manufacturer Fits Your 2026 Project?',
    description: 'Wanlian Fluid vs CA-FIRE compared for 2026: FM-approved sprinklers, fire monitors, hydrants, alarm valves & full fire kits — which Chinese fire manufacturer fits your project.',
    href: '/guides/wanlian-fluid-vs-ca-fire/',
    tocPreview: ["1. CA-FIRE: What They Actually Are","2. Wanlian Fluid: What They Actually Are","3. How Do Their Product Lines Compare?"],
    date: '2026-09-18',
    category: 'Procurement',
    readTime: '9 min read',
    tags: ['procurement', 'fire-protection']
  },
  {
    title: 'Wanlian Fluid vs Forede: Choosing a Chinese Fire Monitor & Equipment Manufacturer (2026)',
    description: 'Wanlian Fluid vs Forede compared for 2026: fire monitors, water cannons, foam systems, hydrants & valves — which Chinese fire equipment manufacturer fits your project?',
    href: '/guides/wanlian-fluid-vs-forede/',
    tocPreview: ["1. Forede: What They Actually Are","2. Wanlian Fluid: What We Actually Are","3. How Do Their Product Lines Compare?"],
    date: '2026-09-18',
    category: 'Procurement',
    readTime: '9 min read',
    tags: ['procurement', 'fire-protection', 'fire-water-cannon']
  },
  {
    title: 'Wanlian Fluid vs Zhiyuan Fire: Water-Based vs Gas-Based Fire Protection Suppliers (2026)',
    description: 'Wanlian Fluid vs Zhiyuan Fire for 2026: hydrants, monitors & valves vs FM200/IG541 gas suppression — which Chinese fire equipment supplier fits your project?',
    href: '/guides/wanlian-fluid-vs-zhiyuan/',
    tocPreview: ["1. Zhiyuan Fire: What They Actually Are","2. Wanlian Fluid: What We Actually Are","3. Side-by-Side Comparison"],
    date: '2026-09-21',
    category: 'Procurement',
    readTime: '9 min read',
    tags: ['procurement', 'fire-protection']
  },
  {
    title: 'Cross-Border Procurement Risk Control: A B2B Buyer’s Whitepaper (2026)',
    description: 'How to control cross-border procurement risk for fire & water infrastructure equipment: 8 risk families, pre-shipment controls, payment structures and a red-flags checklist.',
    href: '/guides/cross-border-procurement-risk-whitepaper/',
    tocPreview: ["1. Why Cross-Border Procurement Fails: The Risk Frame","2. The Eight Risk Families","3. Counterparty & Authenticity Risk"],
    date: '2026-09-21',
    category: 'Whitepaper',
    readTime: '12 min read',
    tags: ['procurement', 'certification']
  },
  {
    title: 'Commercial Building Sprinkler System BOM: Complete Procurement Guide (2026)',
    description: 'Complete BOM for a commercial building sprinkler system: alarm valve groups, OS&Y & signal valves, siamese, sprinkler heads, flow indicators — one package, one PO, verified.',
    href: '/guides/commercial-building-sprinkler-system-bom-guide/',
    tocPreview: ['1. Why the Sprinkler Package Is Procured as One Scope', '2. The Alarm Valve Group: Heart of the Wet System', '3. Monitored Isolation: OS&Y and Signal Butterfly Valves'],
    date: '2026-09-22',
    category: 'Fire Protection',
    readTime: '9 min read',
    tags: ['sprinkler-systems', 'fire-protection', 'procurement']
  },
  {
    title: 'Municipal Fire Water Main Upgrade: Valve, Hydrant & Hose Package (2026)',
    description: 'Municipal fire main upgrades explained: isolation valves, antifreeze hydrants, fire hose and couplings, destination standards and how one consolidated package de-risks the tender.',
    href: '/guides/municipal-fire-water-main-upgrade-guide/',
    tocPreview: ['1. What a Fire Water Main Upgrade Actually Includes', '2. Isolation Valves: Z41X vs Telescopic Z41X-T', '3. Hydrant Selection by Climate and Street Risk'],
    date: '2026-09-22',
    category: 'Procurement',
    readTime: '8 min read',
    tags: ['fire-hydrant', 'industrial-valves', 'procurement']
  },
  {
    title: 'Wanlian Fluid vs Tupy: Fire Equipment & Ductile Iron Valves for LatAm Projects (2026)',
    description: 'Wanlian Fluid vs Tupy compared for 2026: ductile iron valves, fire hydrants, alarm valves and hose — which supplier fits your Latin American water & fire project?',
    href: '/guides/wanlian-fluid-vs-tupy/',
    tocPreview: ['1. Tupy: What They Actually Are', '2. Wanlian Fluid: What We Actually Are', '3. How Do Their Product Lines Compare?'],
    date: '2026-09-22',
    category: 'Procurement',
    readTime: '9 min read',
    tags: ['procurement', 'industrial-valves']
  },
  {
    title: 'Wanlian Fluid vs Mueller: Fire Hydrant & Valve Sourcing for US-Spec Projects (2026)',
    description: 'Wanlian Fluid vs Mueller compared for 2026: fire hydrants, gate valves, standards, certification, cost and lead time — which supplier fits your US-spec or export project?',
    href: '/guides/wanlian-fluid-vs-mueller/',
    tocPreview: ['1. Mueller: What They Actually Are', '2. Wanlian Fluid: What We Actually Are', '3. How Do Their Product Lines Compare?'],
    date: '2026-09-22',
    category: 'Procurement',
    readTime: '10 min read',
    tags: ['procurement', 'fire-hydrant', 'industrial-valves']
  },
  {
    title: 'Fire Protection Market 2026: Data, Growth & Sourcing Signals (Report)',
    description: 'Fire protection market data 2026: seven independent research estimates compared, regional growth signals, and what the numbers mean for valve, hydrant & fire equipment procurement.',
    href: '/guides/fire-protection-market-data-report-2026/',
    tocPreview: ['1. How Big Is the Market — and Why the Numbers Differ', '2. Regional Signals: Where the Growth Is', '3. What the Data Means for Procurement'],
    date: '2026-09-22',
    category: 'Procurement',
    readTime: '8 min read',
    tags: ['procurement', 'fire-protection']
  },
  {
    title: 'Solenoid Operated Fire Water Valve Guide: Electric Release and Zone Control',
    description: 'How solenoid-operated fire water valves work: electric release pilots on deluge and pre-action groups, GKZF-1 zone control, coil voltage, fail-safe logic, closure time and RFQ lines.',
    href: '/guides/solenoid-operated-fire-water-valve-guide/',
    tocPreview: ['1. Two Different Jobs: Release Solenoids and Zone-Control Valves', '2. How a Solenoid-Piloted Gate Valve Works', '3. Electric vs Manual, Pneumatic and Hydraulic Release'],
    date: '2026-11-11',
    category: 'Hydraulic Safety',
    readTime: '9 min read',
    tags: ['backflow-prevention', 'industrial-valves', 'fire-protection']
  },
  {
    title: 'Fire Valve Maintenance & Spare Parts Guide for B2B Buyers',
    description: 'Fire valve maintenance and spare parts for B2B buyers: wear parts, exercise testing, alarm valve servicing, spares kits and the RFQ lines that matter.',
    href: '/guides/fire-valve-maintenance-spares-guide/',
    tocPreview: ['1. Serviceability Is Bought at the Order Stage', '2. What Actually Wears in Fire Valves', '3. Four Maintenance Levels: Inspection, Operation, Internal, Overhaul'],
    date: '2026-11-16',
    category: 'Fire Protection',
    readTime: '11 min read',
    tags: ['fire-protection', 'sprinkler-systems', 'procurement']
  },
  {
    title: 'Underground Fire Hydrant Installation: Spindle & Chamber',
    description: 'Underground fire hydrants: installed height and spindle adjustment, chamber cover and drainage, freeze protection, outlet couplings and the RFQ lines.',
    href: '/guides/underground-fire-hydrant-installation-guide/',
    tocPreview: ['1. What Below-Grade Installation Actually Buys You', '2. Dry Barrel, Wet Barrel and Where the Shut-Off Sits', '3. Getting the Level Right: Elbow, Installed Height and Adjustment'],
    date: '2026-11-29',
    category: 'Fire Protection',
    readTime: '10 min read',
    tags: ['fire-hydrant', 'fire-protection', 'procurement']
  },
  {
    title: 'Sluice Valve Guide: Resilient Wedge & Brass Gates (2026)',
    description: 'Sluice valve selection for water supply networks: resilient wedge vs brass gates, PN10 / PN16 classes, stem and access choices and the RFQ checklist.',
    href: '/guides/sluice-valve-selection-guide/',
    tocPreview: ['1. What a Sluice Valve Is - and Why the Word Matters', '2. Resilient Wedge vs Brass Wedge', '3. Stem Choices Above and Below Ground'],
    date: '2026-11-29',
    category: 'Valves',
    readTime: '9 min read',
    tags: ['industrial-valves', 'procurement']
  },
  {
    title: 'Pressure Sustaining vs Reducing Valve Guide (2026)',
    description: 'Sustaining holds upstream pressure, reducing protects downstream. How the pilot decides, how to install it, and the RFQ lines that prevent the wrong valve.',
    href: '/guides/pressure-sustaining-vs-pressure-reducing-valve-guide/',
    tocPreview: ['1. One Valve Body, Two Opposite Jobs', '2. Sustaining vs Reducing, Side by Side', '3. Where Each Valve Belongs in the Scheme'],
    date: '2026-12-02',
    category: 'Hydraulic Safety',
    readTime: '11 min read',
    tags: ['backflow-prevention', 'industrial-valves', 'procurement']
  },
  {
    title: 'Hydraulic Control Valve Model Codes: 100X to 800X (2026)',
    description: 'What 100X, 200X, 300X, 400X and 500X hydraulic control valve codes mean, how pilot circuits decide the function, and the RFQ lines that stop wrong valves.',
    href: '/guides/hydraulic-control-valve-model-code-guide/',
    tocPreview: ['1. Why a Model Code Is Not a Specification', '2. One Machine, Many Functions: How the Pilot Decides', '3. The X-Series Decoded: Typical Function Map'],
    date: '2026-12-02',
    category: 'Hydraulic Safety',
    readTime: '10 min read',
    tags: ['backflow-prevention', 'industrial-valves', 'procurement']
  },
  {
    title: 'Valve Face-to-Face Dimensions: EN 558 vs ASME B16.10 (2026)',
    description: 'Why a replacement valve in the right DN, PN and flange standard still will not fit: face-to-face length, EN 558 series, ASME B16.10 patterns and PO clauses.',
    href: '/guides/valve-face-to-face-dimension-guide/',
    tocPreview: ['1. The Dimension Nobody Specifies', '2. What Face-to-Face Actually Measures', '3. The Standards That Set Body Length'],
    date: '2026-12-03',
    category: 'Valve Engineering',
    readTime: '12 min read',
    tags: ['industrial-valves', 'procurement']
  },
  {
    title: 'Electromagnetic Flow Meter Guide: Sizing and Installation (2026)',
    description: 'Size and specify an electromagnetic flow meter for water and fire networks: velocity sizing, liner and electrode choice, straight runs, signals, RFQ.',
    href: '/guides/electromagnetic-flow-meter-selection-guide/',
    tocPreview: ['1. Why a Flow Meter Ends Up on a Valve Order', '2. What a Magnetic Meter Actually Measures', '3. Magnetic, Mechanical or Insertion: Choosing the Technology'],
    date: '2026-12-07',
    category: 'Hydraulic Safety',
    readTime: '12 min read',
    tags: ['backflow-prevention', 'industrial-valves', 'procurement']
  },
  {
    title: 'UL, FM, ULC, CE or CCCF: Fire Valve Marks Explained',
    description: 'What each fire valve approval mark certifies, who stands behind it, where it is accepted, and how a buyer verifies the listing record for the exact model.',
    href: '/guides/ul-fm-ulc-ce-cccf-approval-marks/',
    tocPreview: ['1. What Each Mark Is and Who Stands Behind It', '2. The Five Marks Side by Side', '3. UL: Listed, Classified and Recognized'],
    date: '2026-12-09',
    category: 'Standards & Compliance',
    readTime: '13 min read',
    tags: ['procurement', 'certification']
  },
  {
    title: 'Fire Valve Compliance Documents: 9 Records to Request',
    description: 'The nine-document pack a fire valve buyer should require: per-valve test reports, material certificates, listing evidence, inspection records, red flags.',
    href: '/guides/fire-valve-compliance-documents/',
    tocPreview: ['1. Why Documents Decide Acceptance', '2. The Nine-Document Compliance Pack', '3. Factory Tests: Per Valve or Per Lot'],
    date: '2026-12-09',
    category: 'Procurement',
    readTime: '14 min read',
    tags: ['procurement', 'certification', 'industrial-valves']
  },
  {
    title: 'FM Approved Deluge Valve Manufacturers: How to Verify',
    description: 'How to verify FM Approved deluge valve manufacturers: model-level records, the six fields to log per candidate, RFQ wording and a dated evidence trail.',
    href: '/guides/fm-approved-deluge-valve-manufacturers/',
    tocPreview: ['1. Why Manufacturer Lists Mislead', '2. What an FM Record Actually Covers', '3. Building the List From the Directory'],
    date: '2026-12-09',
    category: 'Procurement',
    readTime: '12 min read',
    tags: ['procurement', 'certification', 'sprinkler-systems']
  },
  {
    title: 'Top China Fire Valve Manufacturers: A Sourced Directory',
    description: 'Nine China-based fire valve manufacturers documented from public sources with per-entry dates, plus six checks to verify any supplier yourself.',
    href: '/guides/top-china-fire-valve-manufacturers/',
    tocPreview: ['1. How This List Was Built and What "Top" Means', '2. The Nine Manufacturers at a Glance', '3. Manufacturer Profiles'],
    date: '2026-12-09',
    category: 'Procurement',
    readTime: '13 min read',
    tags: ['procurement', 'certification']
  },
  {
    title: 'Factory-Direct vs US Distributor: How Fire Valve Costs Are Built',
    description: 'Where fire valve prices really come from in each channel: the cost stacks, who bears each element, and when factory-direct or the local counter wins.',
    href: '/guides/factory-direct-vs-distributor-cost-structure/',
    tocPreview: ['1. The Three Cost Layers Behind Every Valve', '2. What a Factory-Direct Price Actually Contains', '3. What a US Distributor Price Actually Contains'],
    date: '2026-12-10',
    category: 'Procurement',
    readTime: '12 min read',
    tags: ['procurement', 'certification']
  },
  {
    title: 'US Import Duty on Fire Valves and Hydrants: The Verified HTS Guide',
    description: 'Official HTS codes, duty rates and classification logic for fire valves, hydrants, sprinkler heads and hose from China — verified line by line against the 2026 HTS and CBP rulings.',
    href: '/guides/us-import-duty-fire-valves-hydrants/',
    tocPreview: ['1. What You Actually Pay at US Entry', '2. How Fire Valves Get Classified', '3. Verified HTS Table: Fire-Protection Products'],
    date: '2026-12-10',
    category: 'Procurement',
    readTime: '13 min read',
    tags: ['procurement', 'certification']
  },
  {
    title: 'Fire Valve Pressure Ratings Explained: PN, Class, 175 to 300',
    description: 'PN16 and Class 150 are not the same rating. What ISO, EN 1333, ASME, AWWA, NFPA and FM publish about fire valve pressure ratings, quoted line by line.',
    href: '/guides/fire-valve-pressure-rating-standards/',
    tocPreview: ['1. Three Rating Systems on One Datasheet', '2. PN: What ISO 7268 and EN 1333 Actually Say', '5. Fire-Service Ratings: 175, 200, 250 and 300 psi'],
    date: '2026-12-23',
    category: 'Standards & Compliance',
    readTime: '15 min read',
    tags: ['certification', 'procurement']
  },
  {
    title: 'China Fire Valve Model Codes Decoded: Z41X, D71X, ZSFM',
    description: 'Chinese valve model codes decoded against GB/T 32808-2016, GB 5135.5 and GB 5135.6, with every code in our catalogue crosswalked and the checks that prove a code.',
    href: '/guides/china-fire-valve-model-code-crosswalk/',
    tocPreview: ['1. Two Naming Systems Land on One Purchase Order', '2. The Seven Positions of a Valve Model Code', '6. Fire Device Codes That Are Not Valve Codes'],
    date: '2026-12-23',
    category: 'Procurement',
    readTime: '16 min read',
    tags: ['procurement', 'certification']
  },
  {
    title: 'Incoterms 2020 for Fire Equipment Imports from China',
    description: 'What FOB, CIF, CFR, FCA, DAP and DDP each assign for freight, insurance, risk and import clearance - plus the clauses to add to the PO.',
    href: '/guides/incoterms-for-fire-protection-imports/',
    tocPreview: ['1. What an Incoterm Decides - and What It Does Not', '2. The Eleven Rules, Split by Transport Mode', '3. Who Books, Who Pays, Where Risk Passes'],
    date: '2026-12-23',
    category: 'Procurement',
    readTime: '14 min read',
    tags: ['procurement', 'certification']
  },
  {
    title: 'Fire Protection Valve Standards Map: Who Governs What',
    description: 'A cross-system map of NFPA, UL, FM, AWWA, ASME and EAEU fire valve standards: what each governs, who enforces it, and how to verify.',
    href: '/guides/fire-protection-valve-standards-map/',
    tocPreview: ['1. Why One Valve Answers to Five Documents', '2. The System Matrix: What Each Body Governs', '3. Product Matrix: Standards and Required Fields'],
    date: '2026-12-23',
    category: 'Standards & Compliance',
    readTime: '12 min read',
    tags: ['certification', 'procurement', 'fire-protection']
  },
];
