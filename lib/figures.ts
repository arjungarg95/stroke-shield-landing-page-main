/** Each figure appears exactly once across the site. */
export const figures = {
  insideBuild: {
    src: "/figures/inside-build.png",
    alt: "Assembled StrokeShield thermal stack with Peltier module, heat sink, cooling fan, and aluminum cold plate",
    label: "Prototype assembly",
    caption:
      "Bench-built thermal stack: TEC1-12706 Peltier module, aluminum heat sink, 40 mm fan, and skin-facing cold plate joined with thermal paste and Kapton tape.",
    page: "home",
  },
  finalSketch: {
    src: "/figures/final-sketch.png",
    alt: "Cutaway diagram of StrokeShield showing Arduino, fan, heat sink, Peltier module, cold plate, and outer housing",
    label: "Figure 1",
    caption:
      "StrokeShield design and construction model of the thermal stack and housed assembly, showing Peltier modules, heat sinks, sensors, and the 3D-printed enclosure with thermal venting.",
    page: "technology",
  },
  finalEnclosure: {
    src: "/figures/final-enclosure.png",
    alt: "3D-printed PLA enclosure with internal electronics, wiring, and ventilation slats",
    label: "Fabrication",
    caption:
      "3D-printed enclosure with side vents for heat exhaust, internal mounts for the thermal stack, and routing for power and sensor leads.",
    page: "technology",
  },
  wiringDiagram: {
    src: "/figures/wiring-diagram.png",
    alt: "Wiring schematic with Arduino Nano, N-channel MOSFET, 12V Peltier module, cooling fan, and power supply",
    label: "Figure A1",
    caption:
      "Control circuit schematic: Arduino toggles the Peltier through an N-channel MOSFET on pin 9 while the fan runs continuously from the 12 V rail.",
    page: "technology",
  },
  phantomSetup: {
    src: "/figures/phantom-setup.png",
    alt: "Biomimetic phantom with skin, fat, and muscle layers, perfused carotid tubing, thermocouples, and cooling patch",
    label: "Figure 2",
    caption:
      "Biomimetic phantom with skin, fat, muscle, and perfused carotid tissue. Silicone tubing simulates the artery, perfused at 300 mL/min with 37 °C water.",
    page: "science",
  },
  biochemicalValidation: {
    src: "/figures/biochemical-validation.png",
    alt: "Fluorescein acidosis assay setup with normothermic and hypothermic samples measured on a fluorometer",
    label: "Figure 3",
    caption:
      "Experimental setup using pH-sensitive fluorescein to model ischemic acidosis and biochemical injury under normothermia (37 °C) versus hypothermia (32–34 °C).",
    page: "science",
  },
  finalCad: {
    src: "/figures/final-cad.png",
    alt: "CAD render of the thermoelectric cooling stack with fan, heat sink, Peltier module, and cold plate",
    label: "CAD model",
    caption:
      "OnShape CAD assembly of the thermal stack: cold plate, Peltier module, heat sink, and 40 mm fan before enclosure integration.",
    page: "research",
  },
} as const;

export type FigureKey = keyof typeof figures;
