export const team = [
  {
    name: "Arjun Garg",
    role: "Co-Lead Researcher & Engineer",
    affiliation: "Thomas Jefferson High School for Science and Technology",
    focus: "Thermal systems design, bioheat modeling, and phantom validation",
  },
  {
    name: "Srishanth Ravi",
    role: "Co-Lead Researcher & Engineer",
    affiliation: "Thomas Jefferson High School for Science and Technology",
    focus: "Biochemical assay development, CAD fabrication, and experimental analysis",
  },
] as const;

export const keyMetrics = [
  {
    value: "31.9°C",
    label: "Arterial temperature reached",
    detail: "Simulated carotid artery cooled from 37°C baseline in 15 minutes across five independent phantom trials.",
  },
  {
    value: "0.334°C/min",
    label: "Overall cooling rate",
    detail: "Sustained therapeutic-phase rate of 0.339°C/min with shock-phase peak of 0.358°C/min in the first 3 minutes.",
  },
  {
    value: "25%",
    label: "Biochemical retention gain",
    detail: "Higher fluorescence retention at 32°C versus 37°C at 120 minutes in the acidosis simulation assay.",
  },
  {
    value: "33.1%",
    label: "CMRO₂ reduction",
    detail: "Average cerebral metabolic rate suppression across linear, Q₁₀, and Arrhenius modeling frameworks.",
  },
  {
    value: "$29.04",
    label: "Per-use prototype cost",
    detail: "At 20.04°C/hr cooling performance, compared with $50 to $2,000 for existing alternatives.",
  },
  {
    value: "5.09°C",
    label: "Arterial temperature drop",
    detail: "From 36.99°C ± 0.10°C baseline to 31.90°C ± 0.45°C at the perfused carotid depth.",
  },
] as const;

export const coolingMethods = [
  {
    method: "Systemic cold saline / surface blankets",
    speed: "Slow (whole-body)",
    setting: "Hospital / EMS",
    drawbacks: "Shivering, coagulopathy risk, slow brain penetration",
  },
  {
    method: "Intravascular cooling catheters",
    speed: "Fast",
    setting: "Hospital only",
    drawbacks: "Invasive, infection risk, requires specialist expertise",
  },
  {
    method: "Cooling helmets / nasal devices",
    speed: "<1°C/min to brain",
    setting: "Clinical trials",
    drawbacks: "Skull thermal barrier limits deep brain cooling",
  },
  {
    method: "StrokeShield carotid patch",
    speed: "20.04°C/hr (phantom)",
    setting: "Prehospital / EMS",
    drawbacks: "Bench-validated; human trials pending",
  },
] as const;

export const deviceComparison = [
  {
    device: "StrokeShield",
    coolingRate: "20.04°C/hr",
    cost: "$29.04",
    invasive: "Noninvasive",
    setting: "Prehospital",
  },
  {
    device: "Cooling helmet",
    coolingRate: "1.0–2.6°C/hr",
    cost: "$500–$2,000",
    invasive: "Noninvasive",
    setting: "Hospital",
  },
  {
    device: "Intravascular catheter",
    coolingRate: "Fast (invasive)",
    cost: "$1,000+",
    invasive: "Invasive",
    setting: "Hospital ICU",
  },
  {
    device: "Cold saline infusion",
    coolingRate: "Slow",
    cost: "$50–$200",
    invasive: "Minimally invasive",
    setting: "EMS / Hospital",
  },
] as const;

export const phantomLayers = [
  { layer: "Skin", composition: "3% agar, 5% gelatin, 1% silicone oil", depth: "Top layer", tempEnd: "6.46°C ± 0.68°C" },
  { layer: "Subcutaneous fat", composition: "2% agar, 10% gelatin, 3% silicone oil", depth: "2 cm", tempEnd: "19.19°C ± 0.92°C" },
  { layer: "Muscle", composition: "4% agar, 8% gelatin", depth: "5 cm", tempEnd: "—" },
  { layer: "Carotid artery", composition: "8 mm OD silicone tubing, perfused", depth: "2.5 cm", tempEnd: "31.90°C ± 0.45°C" },
] as const;

export const thermalStack = [
  {
    layer: "Cold Plate",
    component: "Aluminum 45×45×2 mm",
    role: "Bio-interface conducting heat from cervical tissue above the carotid artery",
  },
  {
    layer: "Peltier Module",
    component: "TEC1-12706 (6A @ 12V)",
    role: "Solid-state heat pump transferring thermal energy from cold to hot junction",
  },
  {
    layer: "Heat Sink",
    component: "Aluminum 6061 with copper integration",
    role: "Spreads rejected heat across high surface area for dissipation",
  },
  {
    layer: "Cooling Fan",
    component: "40 mm forced-air fan",
    role: "Active convection preventing thermal saturation of the hot side",
  },
  {
    layer: "Controller",
    component: "Arduino Nano + DS18B20 + IRLZ44N MOSFET",
    role: "PWM-modulated feedback loop maintaining safe cold-plate temperatures",
  },
] as const;

export const references = [
  {
    authors: "Saver, J. L.",
    year: 2006,
    title: "Time is brain—quantified",
    journal: "Stroke",
    doi: "10.1161/01.STR.0000196957.55928.ab",
  },
  {
    authors: "Yenari, M. A., & Han, H. S.",
    year: 2012,
    title: "Neuroprotective mechanisms of hypothermia in brain ischaemia",
    journal: "Nature Reviews Neuroscience",
    doi: "10.1038/nrn3174",
  },
  {
    authors: "Polderman, K. H.",
    year: 2009,
    title: "Mechanisms of action, physiological effects, and complications of hypothermia",
    journal: "Critical Care Medicine",
    doi: "—",
  },
  {
    authors: "Lyden, P. D., et al.",
    year: 2005,
    title: "Therapeutic hypothermia for acute ischemic stroke",
    journal: "International Journal of Stroke",
    doi: "—",
  },
  {
    authors: "Wang, H., et al.",
    year: 2004,
    title: "Cold as a therapeutic agent",
    journal: "Acta Neurochirurgica",
    doi: "—",
  },
  {
    authors: "Konstas, A. A., et al.",
    year: 2009,
    title: "A theoretical model of selective cooling using intracarotid cold saline infusion",
    journal: "Journal of Applied Physiology",
    doi: "—",
  },
  {
    authors: "Hypothermia after Cardiac Arrest Study Group",
    year: 2002,
    title: "Mild therapeutic hypothermia to improve neurologic outcome after cardiac arrest",
    journal: "New England Journal of Medicine",
    doi: "—",
  },
  {
    authors: "Majumder, D.",
    year: 2024,
    title: "Ischemic Stroke: Pathophysiology and Evolving Treatment Approaches",
    journal: "Neuroscience Insights",
    doi: "10.1177/26331055241292600",
  },
  {
    authors: "Amaral-Silva, L., & Santin, J.",
    year: 2024,
    title: "Neural Processing without O₂ and Glucose Delivery",
    journal: "Physiology",
    doi: "10.1152/physiol.00030.2023",
  },
  {
    authors: "Choi, J. H., & Marshall, R. S.",
    year: 2016,
    title: "Intravascular hypothermia for acute ischemic stroke",
    journal: "Therapeutic Hypothermia and Temperature Management",
    doi: "10.1089/ther.2016.0004",
  },
  {
    authors: "Abou-Chebl, A., et al.",
    year: 2010,
    title: "Local brain temperature reduction through intranasal cooling with saline",
    journal: "Stroke",
    doi: "10.1161/STROKEAHA.110.583336",
  },
] as const;

export const faqItems = [
  {
    question: "What is StrokeShield?",
    answer:
      "StrokeShield is a portable thermoelectric neck patch that cools the carotid arteries, which carry most blood to the brain, toward 32 to 34 °C during stroke transport. The goal is to extend the window before reperfusion treatment.",
  },
  {
    question: "How does it differ from cooling helmets or cold IV fluids?",
    answer:
      "Cooling helmets struggle to penetrate the skull and often cool the brain at less than 1 °C/min. Cold IV fluids work slowly and can trigger shivering. StrokeShield cools at the carotid instead, reaching 20.04 °C/hr in phantom testing without breaking the skin.",
  },
  {
    question: "Is StrokeShield FDA approved?",
    answer:
      "No. StrokeShield is an investigational device currently validated through bench testing, biomimetic phantom models, biochemical assays, and computational bioheat modeling. It has not yet undergone human clinical trials or FDA clearance.",
  },
  {
    question: "What evidence supports neuroprotection?",
    answer:
      "Three independent validation pillars: (1) phantom cooling to 31.9°C arterial temperature in 15 minutes, (2) 25% improved fluorescence retention at 32°C in an acidosis simulation assay, and (3) 33.1% projected CMRO₂ reduction via Pennes bioheat and metabolic modeling.",
  },
  {
    question: "Is the patch safe for skin?",
    answer:
      "The control system maintains cold-plate temperatures between 15–17°C via DS18B20 sensor feedback, avoiding frostbite while maximizing cooling. Safety measures include inline fuses, Kapton insulation, foam edge sealing against condensation, and PWM modulation to prevent thermal shock.",
  },
  {
    question: "What are the limitations?",
    answer:
      "Current validation is bench-scale only. Cooling efficacy may vary with neck anatomy and blood flow. Continuous long-term cooling requires recharging. Integration with emergency protocols and animal-model validation are planned next steps.",
  },
  {
    question: "How can I partner with StrokeShield?",
    answer:
      "We are actively seeking clinical, manufacturing, and research partners to advance toward animal-model validation and prehospital deployment. Reach out via the contact form or email on our Contact page.",
  },
] as const;

export const futureWork = [
  "Feedback-based loop to maintain arterial temperature at 32–34°C with controlled rewarming",
  "Sustained hypothermia testing (60+ minutes) under physiological flow",
  "Dual-patch configurations to increase cerebral heat extraction",
  "Miniaturize electronics and thermal stack for battery-powered prehospital use",
  "In-vivo animal model validation measuring infarct size and neurological outcomes",
  "Pulsatile flow pumps for improved physiological phantom mimicry",
  "Multi-marker biochemical assay panels beyond pH-sensitive fluorescein",
] as const;
