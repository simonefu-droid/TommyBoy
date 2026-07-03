import { Topic } from "./types";

export const ENGINEERING_TOPICS: Topic[] = [
  {
    id: "pacemakers",
    title: "Pacemakers & Bio-circuits",
    subtitle: "Regulating heart rhythm with electrical feedback",
    icon: "Activity",
    analogyTitle: "The Coliseum Card-Stunt Director",
    analogyContent: "Imagine the USC Coliseum filled with thousands of students performing a card stunt. To create a clean, pulsing pattern, everyone must lift their cards at the exact same fraction of a second. If even a few students lose their rhythm, the picture turns into chaos. A bionic pacemaker acts like the stadium director standing in the center with a golden microphone: it watches the heart cells (the students) and, if they slow down, sends a quick, friendly 'Fight On!' pulse (a tiny electrical spark) to get everyone back on beat together.",
    technicalDetails: "A pacemaker utilizes micro-power sensing amplifiers to monitor the heart's natural intrinsic depolarizations, and a microprocessor-controlled stimulator circuit to deliver 2-5V pulses through gold/platinum electrodes directly to the myocardium, restoring stable cardiac pacing.",
    samplePrompt: "Explain how a cardiac pacemaker senses a heartbeat, and give me another cool analogy about how its batteries last for 10 years!"
  },
  {
    id: "brain-computer-interface",
    title: "Brain-Computer Interfaces (BCI)",
    subtitle: "Bridging neuro-electrical signals with machines",
    icon: "Cpu",
    analogyTitle: "Listening to Whispers in a Roaring Stadium",
    analogyContent: "Imagine you are trying to listen to a single student whisper a secret (a single neuron firing) inside a roaring, packed USC Coliseum during a touchdown. If you stand outside the stadium, you just hear a low rumble (an EEG scan from outside the head). To hear the whisper, you must sneak a high-fidelity golden microphone (microelectrode array) right next to that student's seat. A BCI translates those neuro-electrical whispers into computer commands, allowing paralyzed Trojans to move robotic arms just by thinking!",
    technicalDetails: "Silicon micro-electrode arrays (like the Utah Array) are surgically implanted into the motor cortex. They record microvolt action potentials from individual neurons. High-speed signal processors filter the noise, extract spatial-temporal spike patterns, and decode them using neural-network algorithms.",
    samplePrompt: "Tell me how bionic eyes or cochlear implants use electrodes to send signals into the brain!"
  },
  {
    id: "lab-on-a-chip",
    title: "Lab-on-a-Chip & Biosensors",
    subtitle: "Microfluidic platforms for instant diagnostics",
    icon: "FlaskConical",
    analogyTitle: "USC Campus Security Checkpoints",
    analogyContent: "Think of a tiny glass chip as the USC campus during a football game. Instead of massive laboratory machines, we build miniature highways (microfluidic channels) on the chip. Trojan Security Guards (synthetic antibodies) are stationed at the gates. When a tiny drop of blood flows through, these guards instantly recognize and grab specific gatecrashers (viruses or disease molecules). Once grabbed, they wave a bright gold flag (a fluorescent dye glows), telling doctors instantly if someone is sick in minutes instead of days!",
    technicalDetails: "Microfluidics deals with the behavior, precise control, and manipulation of fluids constrained to sub-millimeter scales. PDMS chips integrate capillary forces, micro-valves, and gold nanoparticle sensors to perform enzyme-linked immunosorbent assays (ELISA) on-chip.",
    samplePrompt: "How do we print gold biosensors on flexible paper, and how do they detect pathogens?"
  },
  {
    id: "transistors-chips",
    title: "Bionic Microchips & Transistors",
    subtitle: "The nanometer gates that run our world",
    icon: "Zap",
    analogyTitle: "Millions of Micro-Drawbridges",
    analogyContent: "A transistor is the absolute basic building block of all electrical devices. Think of a computer chip as a massive city with billions of rivers. At every river crossing, there is a miniature drawbridge. When the bridge is open, cars (electrons) can't cross—that is a '0'. When the bridge is lowered, cars speed across—that is a '1'. By raising and lowering these gold-tinted drawbridges billions of times a second, we can compute USC math, run video games, and process bionic sensor data!",
    technicalDetails: "Field-Effect Transistors (FETs) act as solid-state switches. Applying voltage to the gate electrode creates an electric field that opens or closes a conducting channel between the source and drain terminals, regulating current flow at sub-10-nanometer dimensions.",
    samplePrompt: "Explain how transistors are used in neuro-amplifiers to boost tiny brain signals!"
  },
  {
    id: "bridges-seismic",
    title: "Bridges & Seismic Structures",
    subtitle: "Countering structural bending and earthquake dynamics",
    icon: "HardHat",
    analogyTitle: "The Trojan Tug-of-War and Coliseum Stands",
    analogyContent: "Think of structural forces as experiences on campus: Tension is a intense Trojan Tug-of-War game, pulling the rope incredibly tight from both ends. Compression is like sitting on the heavy concrete steps of the USC Coliseum, where your body weight squeezes the structure down against the solid foundation of the earth. In earthquakes, buildings sway like a tall tree in a storm; we hang a massive gold pendulum (Tuned Mass Damper) inside skyscrapers to swing in the opposite direction, canceling the sway and keeping the building safely standing!",
    technicalDetails: "Civil and structural engineers balance tension and compression forces to achieve static equilibrium ($F = 0, M = 0$). In seismic zones, structures are protected using base isolation systems (rubber-steel shear bearings) and Tuned Mass Dampers (suspended pendulums) to shift the structure's natural frequency away from destructive ground motion frequencies.",
    samplePrompt: "How do civil engineers use prestressed concrete and tuned mass dampers to design earthquake-safe skyscrapers?"
  }
];

export const USC_FACTS = [
  {
    title: "The Bionic Eye Pioneer",
    content: "Did you know the world's first FDA-approved bionic eye (Argus II), which restored partial sight to blind individuals, was pioneered right at USC? It uses a sub-retinal gold-electrode grid to electrically stimulate the optic nerve!",
    icon: "Eye"
  },
  {
    title: "USC Michelson Hall",
    content: "USC houses the Michelson Center for Convergent Bioscience, where world-class electrical engineers and bioengineers work in the same labs to design nanotech-enabled medical devices!",
    icon: "School"
  },
  {
    title: "The Father of DNA Computing",
    content: "In 1994, USC Professor Leonard Adleman created the entire field of DNA Computing, proving that biological molecules can solve complex mathematical problems just like silicon microchips!",
    icon: "Binary"
  },
  {
    title: "Seismic Engineering & The Coliseum",
    content: "USC's Department of Civil and Environmental Engineering is home to world-renowned seismic researchers who have helped analyze and upgrade the historic Los Angeles Memorial Coliseum's columns to withstand major earthquake faults!",
    icon: "HardHat"
  }
];
