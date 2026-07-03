export interface GlossaryTerm {
  term: string;
  definition: string;
  field: "Bio-circuits" | "BCI" | "Biosensors" | "Microchips" | "USC Viterbi" | "Civil Engineering";
  relatedTerms?: string[];
  technicalLevel: "Beginner" | "Intermediate" | "Advanced";
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "Action Potential",
    definition: "A rapid, temporary change in the electrical membrane potential of a cell (such as a neuron or heart muscle cell). This impulse allows the body to transmit signals over distances, functioning as the biological equivalent of a digital pulse.",
    field: "BCI",
    relatedTerms: ["Utah Array", "Neural Decoding", "Depolarization"],
    technicalLevel: "Intermediate"
  },
  {
    term: "Antibodies",
    definition: "Specialized, Y-shaped proteins produced by biological immune systems that bind with extreme specificity to target pathogens or foreign molecules. In modern biosensors, engineered antibodies are anchored in micro-channels to trap specific viral particles or disease markers instantly.",
    field: "Biosensors",
    relatedTerms: ["Biosensor", "ELISA", "Lab-on-a-Chip"],
    technicalLevel: "Beginner"
  },
  {
    term: "Argus II",
    definition: "The world's first FDA-approved bionic eye system, pioneered and designed by researchers right here at USC. It uses a glasses-mounted camera, a wireless processor, and a sub-retinal electrode grid containing 60 electrodes to bypass damaged photoreceptors and stimulate the optic nerve electrically, restoring partial vision.",
    field: "USC Viterbi",
    relatedTerms: ["Action Potential", "Bio-circuits"],
    technicalLevel: "Beginner"
  },
  {
    term: "Bio-circuit",
    definition: "An electronic circuit designed to interface directly with biological tissue. Bio-circuits utilize bio-compatible materials to monitor neural or cardiac signals, amplify sub-millivolt physiological fluctuations, and transmit precise therapeutic pulses back into the tissue.",
    field: "Bio-circuits",
    relatedTerms: ["Action Potential", "Myocardium", "Depolarization"],
    technicalLevel: "Intermediate"
  },
  {
    term: "Biosensor",
    definition: "An analytical device that combines a biological receptor (such as an enzyme, antibody, or nucleic acid) with a physicochemical transducer (such as an electrode, light sensor, or transistor) to translate chemical or biological reactions into clear, measurable electrical readings.",
    field: "Biosensors",
    relatedTerms: ["Antibodies", "ELISA", "Lab-on-a-Chip"],
    technicalLevel: "Intermediate"
  },
  {
    term: "Capillary Force",
    definition: "The physical phenomenon where liquids flow spontaneously through narrow conduits or porous media without the aid of (and often against) gravity or external pumps. This force is harnessed in microfluidics to draw fluid samples passively through paper-based biosensors.",
    field: "Biosensors",
    relatedTerms: ["Microfluidics", "Lab-on-a-Chip"],
    technicalLevel: "Intermediate"
  },
  {
    term: "Depolarization",
    definition: "The physiological event where a cell's internal electrical charge becomes less negative relative to the outside, shifting toward zero or positive. In the heart, this electrical shift acts as the biological 'trigger wire' that coordinates uniform mechanical contractions.",
    field: "Bio-circuits",
    relatedTerms: ["Action Potential", "Myocardium"],
    technicalLevel: "Advanced"
  },
  {
    term: "DNA Computing",
    definition: "An experimental, revolutionary branch of computing that replaces silicon microchips with biological DNA strands and enzyme-catalyzed reactions to solve complex mathematical problems. This groundbreaking field was completely pioneered by USC Professor Leonard Adleman in 1994.",
    field: "USC Viterbi",
    relatedTerms: ["Silicon Wafer", "Field-Effect Transistor (FET)"],
    technicalLevel: "Advanced"
  },
  {
    term: "Electroencephalography (EEG)",
    definition: "A non-invasive technique to record the collective electrical activity of the brain using sensitive electrodes arranged on the scalp. EEG measures macro-level fluctuations from millions of neurons at once—often likened to listening to a stadium's roar from outside the building.",
    field: "BCI",
    relatedTerms: ["Action Potential", "Neural Decoding"],
    technicalLevel: "Beginner"
  },
  {
    term: "ELISA (Enzyme-Linked Immunosorbent Assay)",
    definition: "A classic laboratory test that uses enzymes and target antibodies to identify the presence and exact concentration of specific proteins, viruses, or substances. Lab-on-a-Chip engineering shrinks this massive, multi-step lab test down to a credit-card-sized plastic module.",
    field: "Biosensors",
    relatedTerms: ["Biosensor", "Antibodies", "Lab-on-a-Chip"],
    technicalLevel: "Intermediate"
  },
  {
    term: "Field-Effect Transistor (FET)",
    definition: "The core solid-state switch of modern computing. It applies an electrical voltage to a 'gate' terminal to create an electric field. This field controls a conductive channel, either permitting or blocking current flow (the digital 1 or 0) across nanoscale dimensions.",
    field: "Microchips",
    relatedTerms: ["Silicon Wafer"],
    technicalLevel: "Advanced"
  },
  {
    term: "Lab-on-a-Chip (LOC)",
    definition: "A miniature, integrated device that shrinks entire medical laboratory functions (like fluid transport, mixing, chemical analysis, and optical scanning) onto a single substrate. They use tiny microfluidic channels to provide point-of-care disease diagnostics in minutes.",
    field: "Biosensors",
    relatedTerms: ["Microfluidics", "Capillary Force", "ELISA", "PDMS"],
    technicalLevel: "Intermediate"
  },
  {
    term: "Microfluidics",
    definition: "The science and engineering discipline focused on manipulating microscopic volumes of fluids (picoliters to microliters) constrained within channels typically measuring tens of micrometers. Fluids at this scale exhibit unique laminar flow and capillary behaviors.",
    field: "Biosensors",
    relatedTerms: ["Lab-on-a-Chip", "Capillary Force", "PDMS"],
    technicalLevel: "Intermediate"
  },
  {
    term: "Motor Cortex",
    definition: "The physical region of the brain's cerebral cortex involved in planning, initiating, and executing voluntary muscle movements. It is the primary target area for implantable Motor Brain-Computer Interfaces (BCIs) aimed at restoring movement controls.",
    field: "BCI",
    relatedTerms: ["EEG", "Utah Array"],
    technicalLevel: "Intermediate"
  },
  {
    term: "Myocardium",
    definition: "The thick, muscular middle layer of the heart wall. It is the bio-electrically active tissue that contracts when stimulated by natural pace signals or a bionic pacemaker's electrical discharge, driving blood circulation.",
    field: "Bio-circuits",
    relatedTerms: ["Depolarization", "Bio-circuit"],
    technicalLevel: "Intermediate"
  },
  {
    term: "Neural Decoding",
    definition: "The computational process of interpreting high-speed, noisy biological neural firing patterns recorded via electrodes. Machine learning and neural network decoders translate these signals into mechanical vectors (like cursor coordinates or robotic hand movements).",
    field: "BCI",
    relatedTerms: ["Action Potential", "Motor Cortex", "Utah Array"],
    technicalLevel: "Advanced"
  },
  {
    term: "PDMS (Polydimethylsiloxane)",
    definition: "A flexible, optically transparent, gas-permeable, and biocompatible silicon-based elastomer. Because of its outstanding molding fidelity down to the nanometer scale, it is the standard material used to construct microfluidic chips.",
    field: "Biosensors",
    relatedTerms: ["Lab-on-a-Chip", "Microfluidics"],
    technicalLevel: "Advanced"
  },
  {
    term: "Silicon Wafer",
    definition: "A thin slice of highly pure crystalline silicon used as the standard structural substrate to fabricate high-precision integrated circuits and bio-MEMS devices. Billions of nanoscale transistors can be etched onto a single wafer.",
    field: "Microchips",
    relatedTerms: ["Field-Effect Transistor (FET)"],
    technicalLevel: "Beginner"
  },
  {
    term: "Utah Array",
    definition: "A classic high-density microelectrode array consisting of up to 100 tiny silicon needles tipped with bio-compatible platinum or gold. It is surgically implanted into the cortex to record high-fidelity action potentials from individual neighboring neurons.",
    field: "BCI",
    relatedTerms: ["Action Potential", "Motor Cortex", "Neural Decoding"],
    technicalLevel: "Advanced"
  },
  {
    term: "Tuned Mass Damper (TMD)",
    definition: "A massive, heavy steel sphere or concrete block suspended inside skyscrapers using high-tension cables and pistons. During earthquakes or high-wind forces, the damper swings out of phase with the building's sway, absorbing and dissipating kinetic energy to prevent structural collapse.",
    field: "Civil Engineering",
    relatedTerms: ["Seismic Base Isolation", "Truss Structure"],
    technicalLevel: "Intermediate"
  },
  {
    term: "Seismic Base Isolation",
    definition: "An earthquake engineering technology that decouples a superstructure from its shaking foundation. By sitting the building on flexible pads made of alternating layers of rubber, steel, and a heavy lead core, seismic energy is absorbed as shearing motion rather than cracking force.",
    field: "Civil Engineering",
    relatedTerms: ["Tuned Mass Damper (TMD)", "Soil Liquefaction"],
    technicalLevel: "Advanced"
  },
  {
    term: "Prestressed Concrete",
    definition: "A high-performance structural material where steel tendons or rebar inside concrete are tensioned (stretched tight) before or after casting. This places the concrete under constant compressive stress, dramatically boosting its ability to resist heavy bending and pulling loads.",
    field: "Civil Engineering",
    relatedTerms: ["Truss Structure", "Tuned Mass Damper (TMD)"],
    technicalLevel: "Intermediate"
  },
  {
    term: "Truss Structure",
    definition: "An assembly of straight structural members arranged in rigid triangles. Because triangles cannot be easily distorted, a truss transfers heavy external roadway or roof loads into purely axial tension (pulling) and compression (squeezing) forces.",
    field: "Civil Engineering",
    relatedTerms: ["Prestressed Concrete", "Tuned Mass Damper (TMD)"],
    technicalLevel: "Beginner"
  },
  {
    term: "Soil Liquefaction",
    definition: "A hazardous physical state where water-saturated sandy soil temporarily behaves like a thick liquid rather than a solid during violent earthquake vibrations. This loss of shear strength causes heavy structures to sink, slide, or tilt catastrophically.",
    field: "Civil Engineering",
    relatedTerms: ["Seismic Base Isolation"],
    technicalLevel: "Advanced"
  }
];
