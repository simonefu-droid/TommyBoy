# USC Viterbi Bioengineering & Microchip Assistant ✌️

An elegant, high-fidelity interactive assistant designed with the custom **USC Viterbi School of Engineering** visual identity (Cardinal and Gold). The platform is a educational sandbox focused on bio-circuits, Brain-Computer Interfaces (BCI), biosensors, and microchip designs, powered by an intelligent interactive model named **TommyBot**.

This application features a dual-layout interactive environment:
1. **Fullscreen Deep Research Mode**: An immersive workspace for in-depth engineering prompts.
2. **Ambient Bubble Widget Mode**: A subtle, non-intrusive floating bubble helper that integrates cleanly into existing interfaces.

---

## 🎨 Visual Identity & Theme
- **USC Cardinal (`#990000`) & USC Gold (`#FFC72C`) Accent Palette**: Cleanly styled with customized modern tailwind states.
- **Deep Slate/Neutral Contrast**: Built using sleek modern dark/light contrast elements, entirely removing blue hue overtones for a highly focused engineering aesthetic.
- **Micro-Animations**: Features custom CSS-based message entry animations, smooth sliding panel transitions for toggling sidebar drawers, and custom-tailored scrollbars.

---

## 🚀 Core Features

### 1. **TommyBot AI Interactive Engineer**
- Custom-tailored system prompt focusing on engineering precision.
- Interactive suggestions and custom prompts designed to explore bioengineering domains.
- Clear message bubbles where user inputs are highlighted in custom USC Gold text over Cardinal backdrops for supreme readability.

### 2. **USC Viterbi Engineering Glossary**
- A searchable, filterable right-side drawer containing essential terms from the bioengineering and microelectronics domain.
- **Dynamic Term Filters**: Sort and find topics by domain (e.g., Bio-circuits, BCI, Biosensors, Microchips) and Technical Level (Beginner, Intermediate, Advanced).
- **TommyBot Integration**: Click any glossary term to instantly trigger an in-depth conversation or explanation with TommyBot in the chat.

### 3. **Smooth Adaptive Layouts**
- Dynamic slide-out navigation bar containing suggestions, historical topics, and engineering metrics.
- Fluid mobile-responsive layout designed around desktop-first precision and mobile accessibility.

---

## 🛠️ Tech Stack & Dependencies
- **Frontend Framework**: [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Tooling**: [Vite](https://vite.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/icons)
- **State Management**: React Hooks & Local Storage Persistence
- **Animations**: Custom keyframes with CSS transitions

---

## 📦 Getting Started & Local Installation

To run this project locally on your machine:

### 1. Clone your exported GitHub Repository
```bash
git clone <your-github-repo-url>
cd <your-repo-folder-name>
```

### 2. Install Dependencies
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended):
```bash
npm install
```

### 3. Set Up Environment Variables (If Any)
Create a `.env` file in the root directory and define any required server or client keys based on `.env.example`:
```bash
cp .env.example .env
```

### 4. Run Development Server
To launch the application locally in development mode:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (or the port specified in your console output) to view the application in your browser.

### 5. Build for Production
To compile and bundle the application into static files optimized for deployment:
```bash
npm run build
```
The compiled files will be located in the `dist/` folder, ready to be served by any static hosting provider (e.g., Vercel, Netlify, Cloud Run, or GitHub Pages).

---

## ✌️ Fight On!
Developed as a high-fidelity showcase of bioengineering knowledge combined with modern web design standards.
