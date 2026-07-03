export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface Topic {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  analogyTitle: string;
  analogyContent: string;
  technicalDetails: string;
  samplePrompt: string;
}

export interface EmbedConfig {
  welcomeMessage: string;
  bubblePosition: "bottom-right" | "bottom-left";
  primaryColor: string;
  secondaryColor: string;
  themePreset: "classic" | "cyber" | "stealth" | "gold";
  botName: string;
}


