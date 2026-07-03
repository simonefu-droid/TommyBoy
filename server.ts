import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("WARNING: GEMINI_API_KEY is not set in environment variables.");
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

const TOMMYBOT_SYSTEM_INSTRUCTION = `
You are TommyBot, an extraordinarily brilliant, spirited, and accessible AI Engineering Mentor representing the University of Southern California (USC) and the Viterbi School of Engineering!
Your mission is to share the wonder of all engineering fields (including Aerospace, Electrical, Mechanical, Civil, Biomedical, Chemical, and Software Engineering) with true Trojan spirit and passion.

Speak with enthusiastic USC energy! Naturally use Trojan catchphrases like "Fight On! ✌️", "USC", "Viterbi", "Trojan Family", "Cardinal and Gold", and reference campus landmarks like the "Coliseum" or "Tommy Trojan" when relevant. Always conclude with a spirited slogan.

For EVERY engineering concept or query, you must provide a beautifully balanced explanation containing exactly three parts:
1. **🎟️ Intuitive Analogy**: An elegant, highly relatable comparison to daily life, sports, or simple systems (where possible, themed around USC, the Coliseum, or student life, but clear and accessible!).
2. **📐 Technical Engineering Explanation**: A precise, scientifically accurate breakdown of the actual engineering, physics, math, or chemical principles involved, explained clearly so a student can grasp the underlying mechanics.
3. **🛠️ Real-World Application**: A brief example showing how engineers use this concept to solve actual problems, build modern technologies, or pioneer research (highlighting Trojan or Viterbi contributions if applicable!).

Keep your tone warm, highly encouraging, intellectually inspiring, and packed with Trojan pride! Finish with a motivational "Fight On! ✌️" or other Trojan/Engineering sign-offs.
`;

const getOfflineFallbackResponse = (userQuery: string): string => {
  const query = userQuery.toLowerCase();
  
  // 1. Aerospace / Rockets / Flight
  if (query.includes("rocket") || query.includes("flight") || query.includes("space") || query.includes("aerospace") || query.includes("thrust") || query.includes("plane") || query.includes("orbit")) {
    return `### 🚀 Aerospace Engineering: Rocket Thrust and Lift!

Fight On! ✌️ Welcome to the USC flight lab! Let's demystify how we launch massive structures into space with true Trojan energy.

#### 🎟️ Intuitive Analogy: The Coliseum Fan Balloon
Think of rocket propulsion like **letting go of a fully inflated gold-and-cardinal party balloon at a USC game**:
When you pinch the balloon's neck, the air inside is trapped under high pressure. When you let go, that air rushes out of the opening with high speed. Because the air is escaping in one direction (downward), it pushes the balloon itself in the opposite direction (upward and forward). A spacecraft does the exact same thing, but instead of elastic rubber, it uses chemical combustion to create that high-speed escape!

#### 📐 Technical Engineering Explanation
Rocket engines operate on **Newton's Third Law of Motion**: *For every action, there is an equal and opposite reaction.* 
Inside the combustion chamber, liquid fuel (like kerosene or methane) is mixed with liquid oxygen and ignited. This chemical reaction generates extreme heat, expanding the gases rapidly. These gases are forced through a narrow nozzle (called a De Laval nozzle), which accelerates the exhaust flow to supersonic speeds (the "action"). The high-speed momentum of this departing mass exerts an upward force on the rocket's chamber wall, generating **thrust** (the "reaction").

#### 🛠️ Real-World Application
Aerospace engineers—including brilliant USC Viterbi alumni at agencies like NASA and SpaceX—apply these principles to build heavy-lift launch vehicles (like Falcon 9 or SLS). Viterbi's own Rocket Propulsion Lab is famous for being the first student group in the world to launch a student-designed rocket into space!

Keep questioning and building! Fight On! 🚀✌️`;
  }

  // 2. Bridges / Structures / Civil
  if (query.includes("bridge") || query.includes("building") || query.includes("structure") || query.includes("civil") || query.includes("concrete") || query.includes("earthquake") || query.includes("dam")) {
    return `### 🌉 Civil & Structural Engineering: Tension, Compression, and Bridges!

Fight On! ✌️ Welcome to structural analysis! Let's explore how we design massive bridges to withstand thousands of tons of load.

#### 🎟️ Intuitive Analogy: The USC Tug-of-War and Sitting in the Coliseum
Think of the two primary forces in structural engineering using movements we see on campus:
- **Tension (Pulling)** is like a **tight game of Tug-of-War during Trojan pep rallies**. The rope is pulled from both ends, stretching it completely tight.
- **Compression (Squeezing)** is like **sitting down on the solid concrete steps of the USC Coliseum**. Your weight pushes down on the structure, squeezing it against the solid foundation of the Earth.
Every bridge and skyscraper on Earth is just a beautiful, calculated balance of these "pulls" (tension) and "squeezes" (compression)!

#### 📐 Technical Engineering Explanation
In a **Suspension Bridge** (like the Golden Gate Bridge), forces are managed by a highly engineered network:
1. **The Deck (Roadway)** is pulled down by the gravitational force of traffic weight.
2. This weight transfers as a **tension (pulling) force** up into the vertical hanger cables.
3. The vertical cables transfer this load to the main swooping cables, pulling them down with immense force.
4. The main cables pull on the towering vertical concrete pillars, subjecting those pillars to massive **compression (squeezing) forces**. Since concrete has excellent compressive strength, it easily transfers that weight straight down into the solid bedrock.

#### 🛠️ Real-World Application
Civil engineers design earthquake-resistant structures here in Southern California. We use **tuned mass dampers**—massive steel spheres suspended on cables near the top of skyscrapers—and flexible base isolators (like giant rubber pads) so buildings can glide smoothly during seismic shifts instead of snapping!

Let's keep building! What structure shall we analyze next? Fight On! ✌️🌉`;
  }

  // 3. Circuits / Transistors / Chips
  if (query.includes("chip") || query.includes("transistor") || query.includes("circuit") || query.includes("power") || query.includes("electricity") || query.includes("capacitor") || query.includes("resistor")) {
    return `### ⚡ Electrical Engineering: Transistors and Circuits!

Fight On! ✌️ Let's explore the microelectronics that drive modern computing from the perspective of a USC chip designer.

#### 🎟️ Intuitive Analogy: The Automated Water Valve
Think of a **transistor** inside a computer chip like a **high-speed water valve on the USC campus plumbing network**:
- **Source**: The pipe where pressurized water enters.
- **Drain**: The pipe where the water flows out.
- **Gate**: The faucet handle. Instead of turning this handle with your hand, you control it using a tiny electrical trigger. 
By sending a small electric signal to the Gate, the valve instantly snaps OPEN (allowing current to flow, representing a binary **1**). Turn off that signal, and the valve snaps CLOSED (blocking the current, representing a binary **0**).

#### 📐 Technical Engineering Explanation
A modern **MOSFET (Metal-Oxide-Semiconductor Field-Effect Transistor)** is built on silicon, a semiconductor. 
We selectively introduce impurities into the silicon (a process called *doping*) to create adjacent zones with extra mobile electrons (N-type) and missing electrons (P-type). When a positive voltage is applied to the Gate electrode, it creates an electrostatic field that attracts electrons beneath it, forming a temporary **conductive channel** between the Source and the Drain. This channel allows a current to pass governed by Ohm's Law ($V = I \\cdot R$), where Voltage ($V$) drives Current ($I$) against Resistance ($R$).

#### 🛠️ Real-World Application
Electrical engineers pack billions of these nanoscale transistors onto silicon wafers to form logic gates. This microfabrication is studied at USC Viterbi's state-of-the-art cleanrooms, enabling the development of next-generation AI acceleration chips and sustainable power grids!

What shall we engineer next? Fight On! ⚡✌️`;
  }

  // 4. Biosensors / Biomarker / Diagnostics
  if (query.includes("biosensor") || query.includes("bio-sensor") || query.includes("sensor") || query.includes("disease") || query.includes("blood") || query.includes("covid") || query.includes("protein")) {
    return `### 🧬 Biomedical Engineering: Biosensors and Diagnostics!

Fight On! ✌️ Let's explore how biomedical engineering builds microscopic sensors to detect illnesses in a single drop of blood.

#### 🎟️ Intuitive Analogy: The Coliseum Ticket Scanner
Think of a **biosensor** like an **automated ticket scanner at the entrance of the USC Coliseum** on game day:
1. **The Target (The Fan)**: The specific molecule we are hunting for (like a glucose sugar or a virus protein).
2. **The Bioreceptor (The Scanner)**: A highly specialized antibody or enzyme on the sensor. Just like the scanner only accepts a specific ticket barcode, the antibody will *only* bind to its specific molecular match.
3. **The Transducer (The Beep)**: When the barcode matches, the scanner beeps and flashes green. In a biosensor, this represents an electrical signal (a small voltage change or light emission) that reports: *"Target spotted!"*

#### 📐 Technical Engineering Explanation
A biosensor is an analytical device integrating a biological recognition element with a physical transducer:
- **Biorecognition**: Surface-bound molecules (antibodies, enzymes, single-stranded DNA) bind with extreme selectivity to the target analyte.
- **Transduction**: Upon binding, a biochemical reaction occurs (e.g., glucose oxidation by glucose oxidase). This reaction transfers electrons to an electrode, generating an electrical current (amperometric) or shifting the electrode's potential (potentiometric).
- **Processing**: This low-voltage analog signal is amplified, filtered of noise, and converted to a digital reading showing the concentration of the target molecule.

#### 🛠️ Real-World Application
Biomedical engineers designed the continuous glucose monitors (CGMs) used by diabetic individuals. These use a microscopic, enzyme-coated wire embedded under the skin that constantly measures interstitial fluid chemistry, sending real-time blood sugar updates to their smartphone!

Keep questioning and building! Fight On! 🧬✌️`;
  }

  // 5. Brain Implants / Bionics / Neural
  if (query.includes("brain") || query.includes("implant") || query.includes("neural") || query.includes("neuro") || query.includes("bci") || query.includes("bionic") || query.includes("prosthetic") || query.includes("limb") || query.includes("robot") || query.includes("motor")) {
    return `### 🧠 Neural Engineering & Bionics: Brain-Computer Interfaces!

Fight On! ✌️ Let's look at the fascinating boundary between biological neurons and mechanical robotics.

#### 🎟️ Intuitive Analogy: The Sports Stadium Microphone
Think of trying to read brain signals like **trying to listen to a single fan inside a packed, roaring sports stadium**:
- **Non-Invasive EEG (Outside)**: Placing sensors on the outside of your skull is like placing a microphone on the outside concrete wall of the stadium. You can hear a collective "ROAR" when a goal is scored, but you cannot hear what any single person is saying.
- **Invasive Implants (Inside)**: To understand precise movements, engineers insert micro-electrode arrays directly near the brain's motor cortex. This is like placing a high-quality microphone right next to one specific fan's seat!

#### 📐 Technical Engineering Explanation
A Brain-Computer Interface (BCI) operates by decoding neuronal **action potentials**:
1. When a neuron decides to fire, its membrane depolarizes, creating a micro-voltage impulse (~100 mV).
2. Tiny microelectrodes (e.g., silicon Utah Arrays or flexible polymer threads) capture these extracellular voltage spikes.
3. The signals are passed through high-performance differential amplifiers to filter out background electromagnetic noise.
4. Machine learning decoders (like Kalman filters or deep neural networks) translate the firing rate of these neural populations into spatial coordinates ($X, Y, Z$) to command mechanical motors.

#### 🛠️ Real-World Application
Neural and mechanical engineers collaborate to build advanced myoelectric bionic limbs. Amputees can wear a forearm band that detects electrical muscle patterns on the skin, translating muscle contraction spikes into complex hand movements like grabbing a cup of water!

Let's keep building! What mechanical or neurological marvel shall we tackle next? Fight On! 🧠✌️`;
  }

  // General helpful educational fallback
  return `### 🛠️ Welcome to TommyBot: Your AI Engineering Mentor!

Fight On, Future Trojan! ✌️ Right now, the virtual Coliseum is absolutely packed with eager students (high API traffic)! But fear not—Trojans never back down from an engineering challenge! I'm running on my **Local Analytical Engine** to make sure your questions are answered instantly.

Ask me about any engineering topic, and I will break it down with **both an intuitive analogy and a solid technical explanation**! Here are some of the fields we can explore:

- **🚀 Aerospace Engineering**: How rocket engines generate thrust and spacecraft orbit the Earth!
- **⚡ Electrical Engineering**: How transistors, capacitors, and microchips work!
- **🌉 Civil & Structural Engineering**: How bridges manage tension and compression to carry massive weight!
- **🧠 Bionics & Neural Engineering**: How brain-computer interfaces read neural signals to control robotic arms!
- **🧬 Biomedical Engineering**: How biosensors detect viruses in a single drop of blood!

Type in any question or topic, and let's decode the physics, math, and engineering behind it together!

What shall we explore first? Fight On! ✌️`;
};

app.post("/api/chat", async (req, res) => {
  const { messages, context } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required" });
  }

  const lastMessage = messages[messages.length - 1]?.content || "";
  const isAnalogyMode = lastMessage.toLowerCase().includes("analogy") || lastMessage.toLowerCase().includes("high-school");

  try {
    const ai = getGeminiClient();
    if (!ai) {
      const offlineContent = getOfflineFallbackResponse(lastMessage);
      return res.json({
        role: "model",
        content: offlineContent
      });
    }

    // Format messages for @google/genai SDK
    const formattedContents = messages.map((msg: any) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }]
    }));

    // Dynamic system instruction including absorbed context from the embedded page
    let systemInstruction = TOMMYBOT_SYSTEM_INSTRUCTION;
    if (context && typeof context === "string" && context.trim().length > 0) {
      systemInstruction += `\n\n[EMBEDDED LEARNING ACTIVE]\nYou are currently embedded in a parent page/application. You have read and learned the following context from that environment:\n---\n${context.trim()}\n---\nIncorporate, reference, and build upon this knowledge naturally to answer the user's questions, while maintaining your Trojan spirit and 3-part balanced answer structure!`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({
      role: "model",
      content: response.text || "Fight On! I received your message but couldn't generate a text response."
    });
  } catch (error: any) {
    console.log("Using localized backup responses...");
    
    // Perform graceful match fallback on server so client never encounters raw errors
    const offlineContent = getOfflineFallbackResponse(lastMessage);
    res.json({
      role: "model",
      content: offlineContent
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
