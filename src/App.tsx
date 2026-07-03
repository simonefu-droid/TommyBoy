import { useState, useEffect, useRef } from "react";
import { 
  Send, Trash2, Sparkles, Cpu, Activity, Zap, Menu, X, Rocket, Globe, Wrench, ChevronRight, HelpCircle, BookOpen, GraduationCap,
  Radio, FileText, CheckCircle2, ShieldAlert, Code2, RefreshCw, Copy, Check, Info, ArrowUpRight, Search, Filter, HardHat
} from "lucide-react";
import { Message } from "./types";
import { GLOSSARY_TERMS, GlossaryTerm } from "./glossaryData";
import tommyAvatar from "./assets/images/tommy_trojan_logo_1782424533697.jpg";

export default function App() {
  // Detect presentation/slide/embed modes
  const isEmbedMode = typeof window !== "undefined" && (
    window.location.search.includes("embed=true") || 
    window.location.search.includes("slides=true") ||
    window.location.search.includes("sites=true") ||
    window.location.search.includes("bubble=true") ||
    window.location.search.includes("widget=true")
  );

  // Detect distinct interactive floating bubble mode
  const isBubbleMode = typeof window !== "undefined" && (
    window.location.search.includes("bubble=true") || 
    window.location.search.includes("widget=true")
  );

  // Navigation & Chat States
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Fight On! ✌️ I am **TommyBot**, your AI Engineering Mentor from the University of Southern California (USC). I am here to help you explore and master the beautiful world of all engineering fields—from aerospace propulsion and microchips, to bridges and biomedical biosensors!\n\nEvery time you ask me an engineering question, I will break it down with three balanced pillars:\n- **🎟️ Intuitive Analogy**: An elegant, relatable physical metaphor (often with a Trojan twist! ✌️) to build your physical intuition.\n- **📐 Technical Explanation**: A precise, scientifically accurate breakdown of the actual math, physics, or engineering principles.\n- **🛠️ Real-World Application**: How engineers use this concept to solve real-world problems or pioneer new frontiers.\n\nType in any question or click one of the quick suggestions on the sidebar to get started! Let's engineer a better future, Trojan style! 🚀",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(!isEmbedMode && !isBubbleMode);
  const [isBubbleOpen, setIsBubbleOpen] = useState(false);

  // Embedded Reading & Learning States
  const [learnedContext, setLearnedContext] = useState<string>("");
  const [contextSource, setContextSource] = useState<string>("");
  const [lastReceivedTimestamp, setLastReceivedTimestamp] = useState<Date | null>(null);
  const [manualContextInput, setManualContextInput] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedSlidesCode, setCopiedSlidesCode] = useState(false);
  const [copiedSitesCode, setCopiedSitesCode] = useState(false);
  const [copiedBubbleCode, setCopiedBubbleCode] = useState(false);
  const [embedTab, setEmbedTab] = useState<"web" | "sites" | "bubble" | "slides">("bubble"); // Default to bubble for user's convenience!
  const [isSimulationOpen, setIsSimulationOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Searchable Engineering Glossary States
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [glossarySearch, setGlossarySearch] = useState("");
  const [selectedGlossaryField, setSelectedGlossaryField] = useState<string>("All");
  const [selectedGlossaryLevel, setSelectedGlossaryLevel] = useState<string>("All");

  // Scroll reference
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom when messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Set up window postMessage listener to receive page contexts from anywhere we are embedded!
  useEffect(() => {
    const handleMessageEvent = (event: MessageEvent) => {
      // We expect messages like { type: "embed_context", content: "..." } or { type: "learn", text: "..." }
      const data = event.data;
      if (data && typeof data === "object") {
        const textContent = data.content || data.text || data.context || data.payload;
        const sourceUrl = data.url || data.source || event.origin || "Parent Embed Frame";

        if (textContent && typeof textContent === "string" && textContent.trim().length > 0) {
          setLearnedContext(textContent.trim());
          setContextSource(sourceUrl);
          setLastReceivedTimestamp(new Date());

          // Insert a beautiful Trojan synchronization announcement in the chat stream!
          setMessages(prev => [
            ...prev,
            {
              id: `embed-signal-${Date.now()}`,
              role: "assistant",
              content: `📡 **Trojan Sync Core: Connection Synchronized!**\n\nI have successfully received and analyzed the text context from the parent environment: **${sourceUrl}**.\n\n**What I Learned:**\n> "${textContent.slice(0, 240)}${textContent.length > 240 ? "..." : ""}"\n\nMy Viterbi learning modules are fully operational. Ask me any engineering question, and I will synthesize answers directly grounded in this newly absorbed knowledge! Fight On! ✌️`,
              timestamp: new Date()
            }
          ]);
        }
      }
    };

    window.addEventListener("message", handleMessageEvent);
    return () => {
      window.removeEventListener("message", handleMessageEvent);
    };
  }, []);

  // Handle Send
  const handleSendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: trimmed,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            ...messages.map(m => ({ role: m.role, content: m.content })),
            { role: "user", content: trimmed }
          ],
          context: learnedContext // Seamlessly transmit the learned frame context to Gemini!
        })
      });

      if (!response.ok) {
        throw new Error("Engineering server core offline");
      }

      const data = await response.json();
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.content,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Oops! My analytical circuits encountered some transmission interference. Let's try that query again! Fight On! ✌️⚡",
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset Chat
  const resetChat = () => {
    setMessages([
      {
        id: "welcome-reset",
        role: "assistant",
        content: "USC Viterbi Workspace cleared! I am fully charged and ready for our next engineering exploration. What topic or branch of engineering shall we analyze today? Fight On! ✌️🛠️",
        timestamp: new Date()
      }
    ]);
  };

  // Simulate receiving parent message locally (Proves standard iframe postMessage implementation works flawlessly)
  const triggerSimulation = () => {
    if (!manualContextInput.trim()) return;
    
    // Dispatch real postMessage event directly to our own window
    window.postMessage({
      type: "embed_context",
      content: manualContextInput,
      url: window.location.href
    }, "*");
    
    setManualContextInput("");
    setIsSimulationOpen(false);
  };

  // Clear learned memory
  const clearMemory = () => {
    setLearnedContext("");
    setContextSource("");
    setLastReceivedTimestamp(null);
    setMessages(prev => [
      ...prev,
      {
        id: `clear-${Date.now()}`,
        role: "assistant",
        content: "🧠 **Trojan Sync Memory Purged!** I have wiped the absorbed embedding context from my temporary cognitive buffers. I am now back to my general Viterbi knowledge base. Ready for any engineering query! Fight On! ✌️",
        timestamp: new Date()
      }
    ]);
  };

  // Copy embed script to clipboard
  const copyEmbedCode = () => {
    const embedCode = `<iframe 
  id="tommybot-iframe"
  src="${window.location.origin}" 
  width="100%" 
  height="650px" 
  style="border: 1px solid rgba(153, 0, 0, 0.15); border-radius: 16px; box-shadow: 0 4px 20px -2px rgba(0,0,0,0.05);"
></iframe>

<script>
  // Automatically feed parent page content so TommyBot can read and learn from it!
  const tommyFrame = document.getElementById("tommybot-iframe");
  tommyFrame.onload = () => {
    // Send full page text content to the embedded TommyBot
    tommyFrame.contentWindow.postMessage({
      type: "embed_context",
      content: document.body.innerText,
      url: window.location.href
    }, "*");
  };
</script>`;

    navigator.clipboard.writeText(embedCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Copy Google Slides / presentation optimized URL to clipboard
  const copySlidesLink = () => {
    const slidesUrl = `${window.location.origin}/?embed=true`;
    navigator.clipboard.writeText(slidesUrl);
    setCopiedSlidesCode(true);
    setTimeout(() => setCopiedSlidesCode(false), 2000);
  };

  // Copy Slides Iframe HTML Code
  const copySlidesEmbedCode = () => {
    const slidesCode = `<iframe 
  src="${window.location.origin}/?embed=true" 
  width="100%" 
  height="569px" 
  style="border: none; border-radius: 12px; box-shadow: 0 4px 30px rgba(0,0,0,0.1);" 
  allowfullscreen="true"
></iframe>`;
    navigator.clipboard.writeText(slidesCode);
    setCopiedSlidesCode(true);
    setTimeout(() => setCopiedSlidesCode(false), 2000);
  };

  // Copy Google Sites optimized URL to clipboard
  const copySitesLink = () => {
    const sitesUrl = `${window.location.origin}/?embed=true`;
    navigator.clipboard.writeText(sitesUrl);
    setCopiedSitesCode(true);
    setTimeout(() => setCopiedSitesCode(false), 2000);
  };

  // Copy Google Sites Iframe HTML Code
  const copySitesEmbedCode = () => {
    const sitesCode = `<iframe 
  src="${window.location.origin}/?embed=true" 
  width="100%" 
  height="600px" 
  style="border: none; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08);"
  allow="clipboard-write"
></iframe>`;
    navigator.clipboard.writeText(sitesCode);
    setCopiedSitesCode(true);
    setTimeout(() => setCopiedSitesCode(false), 2000);
  };

  // Copy Google Sites Bubble optimized URL to clipboard
  const copyBubbleLink = () => {
    const bubbleUrl = `${window.location.origin}/?bubble=true`;
    navigator.clipboard.writeText(bubbleUrl);
    setCopiedBubbleCode(true);
    setTimeout(() => setCopiedBubbleCode(false), 2000);
  };

  // Copy Google Sites Bubble Embed Code (HTML)
  const copyBubbleEmbedCode = () => {
    const bubbleCode = `<iframe 
  src="${window.location.origin}/?bubble=true" 
  width="100%" 
  height="650px" 
  style="border: none; background: transparent;" 
  allowtransparency="true"
  allow="clipboard-write"
></iframe>`;
    navigator.clipboard.writeText(bubbleCode);
    setCopiedBubbleCode(true);
    setTimeout(() => setCopiedBubbleCode(false), 2000);
  };

  // Copy standard floating bubble script for custom website
  const copyCustomFloatingBubbleScript = () => {
    const customScript = `<div id="tommybot-bubble-container" style="position: fixed; bottom: 20px; right: 20px; width: 420px; height: 650px; z-index: 999999; border: none; overflow: hidden; background: transparent; transition: all 0.3s ease;">
  <iframe src="${window.location.origin}/?bubble=true" style="width: 100%; height: 100%; border: none; background: transparent;" allowtransparency="true" allow="clipboard-write"></iframe>
</div>
<script>
  window.addEventListener('message', function(event) {
    var container = document.getElementById('tommybot-bubble-container');
    if (event.data && typeof event.data === 'object') {
      if (event.data.type === 'toggle_bubble') {
        if (event.data.isOpen) {
          container.style.width = '420px';
          container.style.height = '650px';
          container.style.boxShadow = 'none';
        } else {
          container.style.width = '100px';
          container.style.height = '100px';
          container.style.boxShadow = 'none';
        }
      }
    }
  });
</script>`;
    navigator.clipboard.writeText(customScript);
    setCopiedBubbleCode(true);
    setTimeout(() => setCopiedBubbleCode(false), 2000);
  };

  // Resize parent wrapper when bubble state toggles
  useEffect(() => {
    if (isBubbleMode) {
      try {
        window.parent.postMessage({
          type: "toggle_bubble",
          isOpen: isBubbleOpen
        }, "*");
      } catch (e) {
        console.warn("Parent postMessage failed:", e);
      }
    }
  }, [isBubbleOpen, isBubbleMode]);

  // Formatter for markdown-like text
  const FormattedMessage = ({ text }: { text: string }) => {
    const lines = text.split("\n");
    return (
      <div className="space-y-3 text-sm leading-relaxed text-zinc-800">
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          if (!trimmed) return <div key={idx} className="h-2" />;

          // Heading 3
          if (trimmed.startsWith("### ")) {
            return (
              <h3 key={idx} className="text-base font-bold text-usc-cardinal mt-5 mb-2 flex items-center gap-1.5 border-b border-usc-gold/30 pb-1">
                {renderBoldSegment(trimmed.substring(4))}
              </h3>
            );
          }

          // Heading 4
          if (trimmed.startsWith("#### ")) {
            return (
              <h4 key={idx} className="text-sm font-bold text-zinc-900 mt-3 flex items-center gap-1 text-usc-cardinal">
                {renderBoldSegment(trimmed.substring(5))}
              </h4>
            );
          }

          // Bullets
          if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
            return (
              <ul key={idx} className="list-disc pl-5 my-1 text-zinc-700">
                <li className="marker:text-usc-cardinal">{renderBoldSegment(trimmed.substring(2))}</li>
              </ul>
            );
          }

          // Numbered lists
          if (/^\d+\.\s/.test(trimmed)) {
            const content = trimmed.replace(/^\d+\.\s/, "");
            return (
              <ol key={idx} className="list-decimal pl-5 my-1 text-zinc-700">
                <li>{renderBoldSegment(content)}</li>
              </ol>
            );
          }

          return <p key={idx}>{renderBoldSegment(trimmed)}</p>;
        })}
      </div>
    );
  };

  const renderBoldSegment = (text: string) => {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return <strong key={index} className="font-semibold text-usc-cardinal bg-usc-gold/10 px-1 py-0.5 rounded border border-usc-gold/25">{part}</strong>;
      }
      return part;
    });
  };

  // Suggestions panel items
  const quickTopics = [
    {
      title: "Aerospace Propulsion",
      prompt: "How do rocket engines generate thrust in space?",
      icon: <Rocket className="w-4 h-4 text-usc-gold" />,
      tag: "Viterbi RPL Space"
    },
    {
      title: "Silicon Microchips",
      prompt: "Explain how transistors inside a microchip process digital data.",
      icon: <Cpu className="w-4 h-4 text-usc-gold" />,
      tag: "Electrical/Nanotech"
    },
    {
      title: "Biomedical Biosensors",
      prompt: "How do biosensors detect disease markers in a drop of blood?",
      icon: <Activity className="w-4 h-4 text-usc-gold" />,
      tag: "BME Diagnostics"
    },
    {
      title: "Bridges & Structures",
      prompt: "How do suspension bridges balance tension and compression?",
      icon: <HardHat className="w-4 h-4 text-usc-gold" />,
      tag: "Civil/Earthquake"
    },
    {
      title: "Brain-Computer Interfaces",
      prompt: "Explain how brain-computer interfaces read neural signals.",
      icon: <Zap className="w-4 h-4 text-usc-gold" />,
      tag: "Neuro-Engineering"
    }
  ];

  // Dynamic Glossary term filtering based on search and selected options
  const filteredTerms = GLOSSARY_TERMS.filter((term) => {
    const matchesSearch = glossarySearch.trim() === "" || 
      term.term.toLowerCase().includes(glossarySearch.toLowerCase()) ||
      term.definition.toLowerCase().includes(glossarySearch.toLowerCase()) ||
      (term.relatedTerms && term.relatedTerms.some(r => r.toLowerCase().includes(glossarySearch.toLowerCase())));

    const matchesField = selectedGlossaryField === "All" || term.field === selectedGlossaryField;
    const matchesLevel = selectedGlossaryLevel === "All" || term.technicalLevel === selectedGlossaryLevel;

    return matchesSearch && matchesField && matchesLevel;
  });

  // Render searchable side panel glossary of key terms
  const renderGlossaryDrawer = () => {
    return (
      <div 
        className={`fixed inset-0 z-50 pointer-events-none transition-all duration-300 ${
          isGlossaryOpen ? "bg-black/40 backdrop-blur-xs pointer-events-auto" : "bg-transparent"
        }`}
        onClick={() => setIsGlossaryOpen(false)}
      >
        <div 
          className={`absolute top-0 right-0 h-full w-full max-w-[460px] bg-white shadow-2xl border-l border-zinc-200 flex flex-col pointer-events-auto transition-transform duration-300 transform ${
            isGlossaryOpen ? "tranzinc-x-0" : "tranzinc-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer Header with USC crimson branding */}
          <header className="bg-usc-cardinal text-white p-5 shrink-0 relative border-b border-usc-gold/35 border-b-[3px]">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-usc-gold rounded-lg flex items-center justify-center text-usc-cardinal font-black text-sm border border-white/20 shadow-sm shrink-0">
                SC
              </div>
              <div>
                <h3 className="font-extrabold text-sm tracking-wide text-white uppercase">USC Viterbi Glossary</h3>
                <p className="text-[10px] text-zinc-200 font-medium">Search key bioengineering & microchip concepts</p>
              </div>
            </div>
            
            {/* Close Button */}
            <button 
              onClick={() => setIsGlossaryOpen(false)}
              className="absolute top-5 right-5 p-1.5 rounded-lg bg-black/10 hover:bg-black/20 text-zinc-200 hover:text-white transition-colors cursor-pointer"
              title="Close Glossary"
            >
              <X className="w-4 h-4" />
            </button>
          </header>

          {/* Search and Filters Section */}
          <div className="p-4 border-b border-zinc-100 bg-zinc-50 space-y-3 shrink-0">
            {/* Search Input Box */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
              <input 
                type="text"
                value={glossarySearch}
                onChange={(e) => setGlossarySearch(e.target.value)}
                placeholder="Search term, definition, or related terms..."
                className="w-full bg-white border border-zinc-200 rounded-xl pl-9 pr-8 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-usc-cardinal focus:border-usc-cardinal text-zinc-900 font-medium"
              />
              {glossarySearch && (
                <button 
                  onClick={() => setGlossarySearch("")}
                  className="absolute right-3 top-2.5 text-zinc-400 hover:text-zinc-600 font-bold text-xs"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Field Filters Grid */}
            <div>
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider block mb-1.5 flex items-center gap-1">
                <Filter className="w-3 h-3 text-usc-cardinal" />
                Filter by Engineering Domain
              </span>
              <div className="flex flex-wrap gap-1">
                {["All", "Bio-circuits", "BCI", "Biosensors", "Microchips", "USC Viterbi", "Civil Engineering"].map((field) => (
                  <button
                    key={field}
                    onClick={() => setSelectedGlossaryField(field)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                      selectedGlossaryField === field 
                        ? "bg-usc-cardinal text-white shadow-sm border border-usc-cardinal/10" 
                        : "bg-white border border-zinc-200 text-zinc-600 hover:bg-zinc-105"
                    }`}
                  >
                    {field}
                  </button>
                ))}
              </div>
            </div>

            {/* Technical Level Filter row */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider">Technical Level</span>
              <div className="flex gap-1">
                {["All", "Beginner", "Intermediate", "Advanced"].map((level) => (
                  <button
                    key={level}
                    onClick={() => setSelectedGlossaryLevel(level)}
                    className={`px-2 py-0.5 rounded text-[9px] font-bold transition-all cursor-pointer ${
                      selectedGlossaryLevel === level 
                        ? "bg-usc-gold text-usc-cardinal border border-usc-cardinal/10" 
                        : "bg-white border border-zinc-200 text-zinc-500 hover:bg-zinc-105"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Glossary Terms List View */}
          <div className="flex-1 overflow-y-auto p-4 bg-zinc-50/50 space-y-3.5 custom-scrollbar">
            {filteredTerms.length > 0 ? (
              filteredTerms.map((term, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl p-4 border border-zinc-150 shadow-xs hover:shadow-md transition-shadow duration-250 flex flex-col gap-2.5 text-left group"
                >
                  {/* Top Badges & Level */}
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      term.field === "USC Viterbi"
                        ? "bg-usc-gold/20 text-usc-cardinal border border-usc-cardinal/10"
                        : "bg-usc-cardinal/10 text-usc-cardinal border border-usc-cardinal/5"
                    }`}>
                      {term.field}
                    </span>
                    
                    <div className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        term.technicalLevel === "Beginner" 
                          ? "bg-emerald-500" 
                          : term.technicalLevel === "Intermediate" 
                            ? "bg-amber-500" 
                            : "bg-rose-500"
                      }`}></span>
                      <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-wider">
                        {term.technicalLevel}
                      </span>
                    </div>
                  </div>

                  {/* Term Name */}
                  <h4 className="font-extrabold text-[14px] text-zinc-900 leading-snug tracking-tight font-sans group-hover:text-usc-cardinal transition-colors">
                    {term.term}
                  </h4>

                  {/* Term Definition */}
                  <p className="text-[11.5px] text-zinc-600 leading-relaxed font-medium">
                    {term.definition}
                  </p>

                  {/* Related Terms tags */}
                  {term.relatedTerms && term.relatedTerms.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1 pt-1">
                      <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mr-1">Related:</span>
                      {term.relatedTerms.map((related) => (
                        <button
                          key={related}
                          onClick={() => {
                            setGlossarySearch(related);
                            setSelectedGlossaryField("All");
                            setSelectedGlossaryLevel("All");
                          }}
                          className="text-[9px] font-semibold text-usc-cardinal hover:text-usc-cardinal-dark bg-zinc-50 hover:bg-usc-cardinal/5 px-2 py-0.5 rounded border border-zinc-100 hover:border-usc-cardinal/15 transition-all cursor-pointer"
                        >
                          {related}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Ask TommyBot Action Button */}
                  <button
                    onClick={() => {
                      handleSendMessage(`Explain "${term.term}" from the ${term.field} domain. Provide an analogy, technical breakdown, and real-world application!`);
                      setIsGlossaryOpen(false);
                    }}
                    className="mt-1.5 w-full py-1.5 bg-zinc-50 hover:bg-usc-cardinal hover:text-white text-zinc-700 rounded-lg flex items-center justify-center gap-1.5 text-[10px] font-extrabold transition-all border border-zinc-150 hover:border-usc-cardinal cursor-pointer shadow-2xs group animate-pulse"
                  >
                    <Sparkles className="w-3 h-3 text-usc-gold group-hover:text-white transition-colors" />
                    <span>Consult TommyBot AI about this</span>
                    <ArrowUpRight className="w-3 h-3 text-zinc-400 group-hover:text-white transition-colors animate-none" />
                  </button>

                </div>
              ))
            ) : (
              <div className="text-center py-12 px-6">
                <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Search className="w-6 h-6 text-zinc-400" />
                </div>
                <h5 className="font-extrabold text-sm text-zinc-800">No terms match your search</h5>
                <p className="text-[11px] text-zinc-500 mt-1 max-w-[280px] mx-auto">
                  Try adjusting your search criteria, clearing your filters, or click "All" to restore the list.
                </p>
                <button
                  onClick={() => {
                    setGlossarySearch("");
                    setSelectedGlossaryField("All");
                    setSelectedGlossaryLevel("All");
                  }}
                  className="mt-4 px-4 py-1.5 bg-usc-cardinal text-white text-[10px] font-bold rounded-lg hover:bg-usc-cardinal-dark transition-colors cursor-pointer border border-usc-cardinal/10 shadow-sm"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

          {/* Footer of the Drawer */}
          <footer className="p-4 bg-white border-t border-zinc-100 text-center shrink-0">
            <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider flex items-center justify-center gap-1">
              <span>Fight On! ✌️ USC Viterbi School of Engineering</span>
            </p>
          </footer>
        </div>
      </div>
    );
  };

  if (isBubbleMode) {
    return (
      <div className="fixed inset-0 pointer-events-none flex items-end justify-end p-4 bg-transparent font-sans antialiased select-none">
        
        {/* COLLAPSED STATE: Floating Chat Bubble Launcher */}
        {!isBubbleOpen && (
          <button
            onClick={() => setIsBubbleOpen(true)}
            className="pointer-events-auto w-16 h-16 rounded-full bg-usc-cardinal hover:bg-usc-cardinal-dark text-usc-gold shadow-2xl flex items-center justify-center cursor-pointer border-2 border-usc-gold/30 hover:scale-110 active:scale-95 transition-all relative group animate-bounce-subtle"
            title="Chat with TommyBot! ✌️"
          >
            {/* Double outer pulsing rings */}
            <span className="absolute -inset-1 rounded-full bg-usc-cardinal/30 animate-ping duration-1000 opacity-60"></span>
            
            <img 
              src={tommyAvatar} 
              alt="TommyBot" 
              className="w-13 h-13 rounded-full object-cover shadow-inner"
            />
            {/* Mini Online Indicator Badge */}
            <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-usc-cardinal rounded-full"></span>
            
            {/* Tooltip on Hover */}
            <span className="absolute right-20 bg-zinc-950 text-white text-[10px] font-bold py-1.5 px-3 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-zinc-800">
              Fight On! Ask TommyBot ✌️
            </span>
          </button>
        )}

        {/* EXPANDED STATE: Compact Rounded Chat Popup Window */}
        {isBubbleOpen && (
          <div className="pointer-events-auto w-full max-w-[380px] h-[580px] bg-white rounded-3xl shadow-2xl border border-zinc-100 flex flex-col overflow-hidden animate-slideUp relative">
            
            {/* Header */}
            <header className="px-4 py-3 border-b border-zinc-100 bg-usc-cardinal text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full ring-2 ring-usc-gold/50 p-0.5 overflow-hidden bg-white">
                    <img 
                      src={tommyAvatar} 
                      alt="TommyBot" 
                      className="w-full h-full object-cover rounded-full" 
                    />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border border-usc-cardinal rounded-full"></div>
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1">
                    <h2 className="font-extrabold text-xs text-white leading-none">TommyBot</h2>
                    <span className="px-1 py-0.5 bg-usc-gold text-usc-cardinal font-black rounded text-[8px] uppercase tracking-wider">
                      USC AI
                    </span>
                  </div>
                  <p className="text-[9px] text-zinc-200 mt-0.5 font-medium">Your Engineering Companion</p>
                </div>
              </div>
              
              {/* Action buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setIsGlossaryOpen(true)}
                  className="p-1 hover:bg-white/10 rounded-md transition-colors cursor-pointer text-usc-gold animate-pulse"
                  title="Engineering Glossary"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    if (confirm("Reset conversation?")) {
                      setMessages([
                        {
                          id: "welcome",
                          role: "assistant",
                          content: "Fight On! ✌️ I am **TommyBot**, your AI Engineering Mentor. Ask me any engineering question, and I'll break it down into an Analogy, Technical explanation, and Real-world application! Let's build something epic. 🚀",
                          timestamp: new Date()
                        }
                      ]);
                    }
                  }}
                  className="p-1 hover:bg-white/10 rounded-md transition-colors cursor-pointer text-usc-gold"
                  title="Clear Chat"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsBubbleOpen(false)}
                  className="p-1 hover:bg-white/10 rounded-md transition-colors cursor-pointer text-usc-gold"
                  title="Collapse Chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Context Active Notification Pill (If learned dynamic page contexts) */}
            {learnedContext && (
              <div className="flex items-center justify-between bg-emerald-50 text-emerald-800 px-3 py-1.5 border-b border-emerald-100 text-[9px] font-bold shrink-0">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>TommyBot synchronized with page text!</span>
                </div>
                <button 
                  onClick={() => setLearnedContext("")}
                  className="text-emerald-500 hover:text-emerald-700 font-extrabold uppercase text-[8px]"
                >
                  Clear Sync
                </button>
              </div>
            )}

            {/* Message Pane */}
            <div className="flex-1 overflow-y-auto bg-zinc-50/70 p-4 space-y-4 custom-scrollbar">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"} animate-message-enter`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-7 h-7 rounded-full bg-usc-cardinal flex items-center justify-center text-usc-gold font-black text-[9px] shrink-0 shadow-md overflow-hidden border border-usc-gold/20">
                      <img 
                        src={tommyAvatar} 
                        alt="Tommy" 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                  )}

                  <div className={`flex flex-col gap-1 max-w-[85%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                    <div className={`p-3 rounded-xl shadow-sm border text-xs ${
                      msg.role === "user" 
                        ? "bg-usc-cardinal border-usc-cardinal/30 text-usc-gold font-semibold rounded-tr-none text-left" 
                        : "bg-white border-zinc-100 text-zinc-800 rounded-tl-none text-left"
                    }`}>
                      {msg.role === "assistant" && (
                        <div className="flex items-center gap-1 mb-1.5 pb-1 border-b border-zinc-50 text-usc-cardinal">
                          <Sparkles className="w-3 h-3 text-usc-gold fill-usc-gold/10" />
                          <span className="text-[8px] font-extrabold uppercase tracking-widest">Analysis</span>
                        </div>
                      )}
                      <FormattedMessage text={msg.content} />
                    </div>
                    
                    <span className="text-[8px] text-zinc-400 px-1 font-bold">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  {msg.role === "user" && (
                    <div className="w-7 h-7 rounded-full bg-usc-gold flex items-center justify-center text-usc-cardinal font-black text-[9px] shrink-0 shadow-md border border-usc-cardinal/25">
                      ✌️
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-3 items-start">
                  <div className="w-7 h-7 rounded-full bg-usc-cardinal flex items-center justify-center text-usc-gold font-black text-[9px] animate-pulse shrink-0 border border-usc-gold/20">
                    ✌️
                  </div>
                  <div className="bg-white border border-zinc-100 p-3 rounded-xl shadow-sm max-w-[85%]">
                    <div className="flex items-center gap-1.5 text-[10px] text-zinc-600 font-semibold">
                      <span className="flex h-1.5 w-1.5 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-usc-cardinal opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-usc-cardinal"></span>
                      </span>
                      Thinking...
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompts inside Expanded Widget */}
            <div className="px-3 py-1.5 bg-white border-t border-zinc-100 flex gap-1.5 overflow-x-auto whitespace-nowrap shrink-0 scrollbar-none">
              <button 
                onClick={() => handleSendMessage("Give an engineering analogy for how rocket engines work")}
                className="px-2 py-1 bg-usc-cardinal/5 hover:bg-usc-cardinal/10 text-[9px] text-usc-cardinal font-bold border border-usc-cardinal/15 rounded-full transition-all cursor-pointer"
              >
                Rocket Analogy 🚀
              </button>
              <button 
                onClick={() => handleSendMessage("How do suspension bridges handle heavy loads?")}
                className="px-2 py-1 bg-usc-cardinal/5 hover:bg-usc-cardinal/10 text-[9px] text-usc-cardinal font-bold border border-usc-cardinal/15 rounded-full transition-all cursor-pointer"
              >
                Suspension Bridges 🌉
              </button>
              <button 
                onClick={() => handleSendMessage("Explain transistors inside computer processors")}
                className="px-2 py-1 bg-usc-cardinal/5 hover:bg-usc-cardinal/10 text-[9px] text-usc-cardinal font-bold border border-usc-cardinal/15 rounded-full transition-all cursor-pointer"
              >
                Processor Transistors ⚡
              </button>
            </div>

            {/* Input form */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="p-3 border-t border-zinc-100 bg-white flex gap-2 shrink-0 items-center"
            >
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isLoading}
                placeholder="Ask TommyBot..." 
                className="flex-1 bg-zinc-50 border border-zinc-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-usc-cardinal focus:border-usc-cardinal text-zinc-900 font-medium" 
              />
              <button 
                type="submit"
                disabled={isLoading || !inputText.trim()}
                className="p-2 rounded-xl bg-usc-cardinal hover:bg-usc-cardinal-dark text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:opacity-40"
              >
                <Send className="w-3.5 h-3.5 text-usc-gold" />
              </button>
            </form>
            
            <div className="bg-zinc-50 py-1 text-center text-[7.5px] font-bold text-zinc-400 border-t border-zinc-100 uppercase tracking-widest leading-none">
              Fight On! ✌️ USC Viterbi Mentor
            </div>

          </div>
        )}
        {renderGlossaryDrawer()}
      </div>
    );
  }

  return (
    <div className="h-screen bg-zinc-50 text-zinc-900 flex font-sans overflow-hidden">
      
      {/* Sidebar: suggested topics and tools */}
      <aside 
        className={`${
          isSidebarOpen ? "w-80" : "w-0 -tranzinc-x-80 opacity-0"
        } bg-zinc-950 text-zinc-200 border-r border-zinc-900 flex flex-col justify-between transition-all duration-300 ease-in-out overflow-hidden z-20 shrink-0 h-full`}
      >
        <div className="w-80 p-5 flex flex-col h-full overflow-y-auto custom-scrollbar shrink-0">
          
          {/* Logo & Close Button with USC styling */}
          <div className="flex items-center justify-between mb-5 pb-4 border-b border-zinc-900">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-usc-cardinal rounded-xl flex items-center justify-center text-usc-gold font-black text-lg shadow-md border border-usc-gold/30 shrink-0">
                SC
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-extrabold text-sm tracking-wide text-white block">TommyBot</span>
                  <span className="text-xs">✌️</span>
                </div>
                <span className="text-[9px] text-usc-gold font-bold uppercase tracking-widest block">USC Engineering Mentor</span>
              </div>
            </div>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="p-1 hover:bg-zinc-900 rounded-md text-zinc-400 hover:text-usc-gold transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Clear Workspace */}
          <button
            onClick={resetChat}
            className="w-full py-2 px-3 mb-2.5 bg-usc-cardinal/15 hover:bg-usc-cardinal/25 text-usc-gold rounded-lg flex items-center justify-center gap-2 text-xs font-semibold transition-all border border-usc-cardinal/40 hover:border-usc-cardinal/60 shadow-sm cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5 text-usc-gold" />
            Clear Chat Session
          </button>

          {/* Searchable Engineering Glossary Button */}
          <button
            onClick={() => setIsGlossaryOpen(true)}
            className="w-full py-2 px-3 mb-5 bg-zinc-900 hover:bg-zinc-850 hover:text-white text-zinc-300 rounded-lg flex items-center justify-center gap-2 text-xs font-semibold transition-all border border-zinc-850 hover:border-usc-gold/30 shadow-sm cursor-pointer group"
          >
            <BookOpen className="w-3.5 h-3.5 text-usc-gold group-hover:scale-110 transition-transform" />
            Engineering Glossary
          </button>

          {/* --- EMBEDDED LEARNING MODULE --- */}
          <div className="mb-6 bg-zinc-900/60 rounded-xl border border-zinc-800/80 p-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <span className="flex h-2 w-2">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${learnedContext ? "bg-emerald-400" : "bg-usc-gold"}`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${learnedContext ? "bg-emerald-500" : "bg-usc-gold"}`}></span>
                  </span>
                </div>
                <span className="text-[10px] font-extrabold text-white uppercase tracking-wider block">Embed Sync Core</span>
              </div>
              <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded uppercase ${learnedContext ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25" : "bg-zinc-800 text-zinc-400"}`}>
                {learnedContext ? "Synchronized" : "Waiting"}
              </span>
            </div>

            {/* Context Status Details */}
            {learnedContext ? (
              <div className="space-y-2 mt-2">
                <div className="bg-zinc-950/60 p-2.5 rounded-lg border border-zinc-800 text-[10px]">
                  <div className="flex items-center gap-1 text-zinc-400 mb-1">
                    <Globe className="w-3 h-3 text-usc-gold" />
                    <span className="font-bold truncate" title={contextSource}>Source: {contextSource}</span>
                  </div>
                  <p className="text-zinc-300 italic line-clamp-3">
                    "{learnedContext}"
                  </p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={clearMemory}
                    className="flex-1 py-1 px-2 text-[9px] font-bold bg-rose-950/20 hover:bg-rose-950/40 text-rose-400 border border-rose-500/20 hover:border-rose-500/40 rounded transition-all cursor-pointer text-center"
                  >
                    Clear Core Memory
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-[10px] text-zinc-400 leading-normal mt-1.5 space-y-2">
                <p>
                  Embed TommyBot anywhere! This AI automatically intercepts postMessages from its hosting frames to read and master page context on the fly.
                </p>
                <div className="flex gap-2.5">
                  <button 
                    onClick={() => setIsSimulationOpen(!isSimulationOpen)}
                    className="flex-1 py-1.5 px-2 bg-zinc-800 hover:bg-zinc-750 text-white rounded font-bold border border-zinc-700 text-center transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Radio className="w-3 h-3 text-usc-gold" />
                    Simulate Signal
                  </button>
                  <button 
                    onClick={() => setIsHelpOpen(!isHelpOpen)}
                    className="py-1.5 px-2 bg-zinc-800 hover:bg-zinc-750 text-zinc-300 rounded font-bold border border-zinc-700 text-center transition-all cursor-pointer flex items-center justify-center"
                    title="Get Iframe Code"
                  >
                    <Code2 className="w-3 h-3 text-usc-gold" />
                  </button>
                </div>
              </div>
            )}

            {/* Simulated Signal Input Dropdown */}
            {isSimulationOpen && (
              <div className="mt-3 pt-3 border-t border-zinc-800/80 space-y-2.5 animate-fadeIn">
                <span className="text-[9px] font-bold text-usc-gold uppercase block">Sandbox Context Simulator</span>
                <textarea
                  value={manualContextInput}
                  onChange={(e) => setManualContextInput(e.target.value)}
                  placeholder="Paste article, page code, or technical parameters here to simulate an iframe page read signal..."
                  className="w-full h-24 bg-zinc-950 border border-zinc-800 rounded p-1.5 text-[10px] text-zinc-200 focus:outline-none focus:border-usc-gold/60 placeholder-zinc-500 font-mono resize-none"
                />
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => setIsSimulationOpen(false)}
                    className="px-2 py-1 bg-zinc-800 text-zinc-300 text-[9px] font-bold rounded cursor-pointer hover:bg-zinc-750"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={triggerSimulation}
                    disabled={!manualContextInput.trim()}
                    className="px-2.5 py-1 bg-usc-cardinal hover:bg-usc-cardinal/80 text-usc-gold text-[9px] font-bold rounded cursor-pointer disabled:opacity-40 border border-usc-gold/15"
                  >
                    Transmit Signal 🚀
                  </button>
                </div>
              </div>
            )}

             {/* Iframe Integration Guide Dropdown */}
            {isHelpOpen && (
              <div className="mt-3 pt-3 border-t border-zinc-800/80 space-y-2.5 animate-fadeIn">
                {/* Tabs to select Bubble vs Sites vs Web vs Slides integration */}
                <div className="grid grid-cols-4 bg-zinc-950 p-0.5 rounded-lg border border-zinc-800 gap-0.5">
                  <button
                    onClick={() => setEmbedTab("bubble")}
                    className={`py-1 text-[8.5px] font-bold rounded-md transition-all text-center cursor-pointer ${embedTab === "bubble" ? "bg-usc-cardinal text-white shadow-sm" : "text-zinc-400 hover:text-zinc-200"}`}
                  >
                    💬 Bubble
                  </button>
                  <button
                    onClick={() => setEmbedTab("sites")}
                    className={`py-1 text-[8.5px] font-bold rounded-md transition-all text-center cursor-pointer ${embedTab === "sites" ? "bg-usc-cardinal text-white shadow-sm" : "text-zinc-400 hover:text-zinc-200"}`}
                  >
                    🌐 Sites
                  </button>
                  <button
                    onClick={() => setEmbedTab("web")}
                    className={`py-1 text-[8.5px] font-bold rounded-md transition-all text-center cursor-pointer ${embedTab === "web" ? "bg-usc-cardinal text-white shadow-sm" : "text-zinc-400 hover:text-zinc-200"}`}
                  >
                    💻 Web
                  </button>
                  <button
                    onClick={() => setEmbedTab("slides")}
                    className={`py-1 text-[8.5px] font-bold rounded-md transition-all text-center cursor-pointer ${embedTab === "slides" ? "bg-usc-cardinal text-white shadow-sm" : "text-zinc-400 hover:text-zinc-200"}`}
                  >
                    📊 Slides
                  </button>
                </div>

                {embedTab === "bubble" && (
                  <div className="space-y-2.5 animate-fadeIn">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-extrabold text-zinc-300 uppercase tracking-wider">Bubble URL for Google Sites</span>
                        <button 
                          onClick={copyBubbleLink}
                          className="text-zinc-400 hover:text-white transition-colors"
                          title="Copy Google Sites Bubble link"
                        >
                          {copiedBubbleCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-usc-gold" />}
                        </button>
                      </div>
                      <p className="text-[9px] text-zinc-400 leading-normal">
                        **Perfect for Google Sites!** Paste this URL into the Sites "Embed By URL" block.
                      </p>
                      <pre className="p-2 bg-zinc-950 rounded text-[8px] text-usc-gold font-mono overflow-x-auto border border-zinc-850 select-all">
                        {`${window.location.origin}/?bubble=true`}
                      </pre>
                    </div>

                    <div className="space-y-1.5 pt-1.5 border-t border-zinc-900">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-extrabold text-zinc-300 uppercase tracking-wider">Custom Web Floating Script</span>
                        <button 
                          onClick={copyCustomFloatingBubbleScript}
                          className="text-zinc-400 hover:text-white transition-colors"
                          title="Copy Floating Script"
                        >
                          {copiedBubbleCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-usc-gold" />}
                        </button>
                      </div>
                      <p className="text-[9px] text-zinc-400 leading-normal">
                        For any standard HTML page or CMS (WordPress, etc.)—paste this script inside your body tag for a fully responsive, auto-resizing corner chat bubble!
                      </p>
                      <pre className="p-2 bg-zinc-950 rounded text-[8px] text-zinc-300 font-mono overflow-x-auto border border-zinc-850 select-all">
                        {`<!-- Copy & paste script before closing </body> -->`}
                      </pre>
                    </div>

                    <div className="p-2 bg-zinc-900/40 rounded border border-zinc-850 text-[8px] text-zinc-400 leading-normal">
                      <span className="font-extrabold text-usc-gold block uppercase mb-1">How to setup Chat Bubble in Google Sites:</span>
                      1. In **Google Sites**, click <span className="text-white">Embed</span> (Insert panel).<br />
                      2. Paste the **Bubble URL** above in the "By URL" tab.<br />
                      3. Position the embed block in the **bottom-right corner** of your page section.<br />
                      4. Resize the embed block to be **420px wide by 650px high** so there's plenty of space when the user expands the bubble into the full chat window! ✌️
                    </div>
                  </div>
                )}

                {embedTab === "web" && (
                  <div className="space-y-2 animate-fadeIn">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-extrabold text-zinc-300 uppercase tracking-wider">Web Embed Code</span>
                      <button 
                        onClick={copyEmbedCode}
                        className="text-zinc-400 hover:text-white transition-colors"
                        title="Copy Integration Code"
                      >
                        {copiedCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <p className="text-[9px] text-zinc-400 leading-normal">
                      Embed code with interactive PostMessage reading capability so TommyBot learns directly from your text content.
                    </p>
                    <pre className="p-2 bg-zinc-950 rounded text-[8px] text-zinc-300 font-mono overflow-x-auto border border-zinc-850">
                      {`<!-- Embed Frame -->\n<iframe id="tommybot" src="${window.location.origin}"></iframe>`}
                    </pre>
                  </div>
                )}

                {embedTab === "sites" && (
                  <div className="space-y-2.5 animate-fadeIn">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-extrabold text-zinc-300 uppercase tracking-wider">Google Sites URL</span>
                        <button 
                          onClick={copySitesLink}
                          className="text-zinc-400 hover:text-white transition-colors"
                          title="Copy Google Sites optimized link"
                        >
                          {copiedSitesCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-usc-gold" />}
                        </button>
                      </div>
                      <p className="text-[9px] text-zinc-400 leading-normal">
                        **Recommended Option!** Just insert this URL directly into the Google Sites "By URL" embed card.
                      </p>
                      <pre className="p-2 bg-zinc-950 rounded text-[8px] text-usc-gold font-mono overflow-x-auto border border-zinc-850 select-all">
                        {`${window.location.origin}/?embed=true`}
                      </pre>
                    </div>

                    <div className="space-y-1.5 pt-1.5 border-t border-zinc-900">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-extrabold text-zinc-300 uppercase tracking-wider">HTML Embed Code</span>
                        <button 
                          onClick={copySitesEmbedCode}
                          className="text-zinc-400 hover:text-white transition-colors"
                          title="Copy Google Sites Iframe HTML"
                        >
                          {copiedSitesCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-usc-gold" />}
                        </button>
                      </div>
                      <p className="text-[9px] text-zinc-400 leading-normal">
                        Alternatively, use the "Embed Code" (HTML) tab inside Google Sites and paste this code.
                      </p>
                      <pre className="p-2 bg-zinc-950 rounded text-[8px] text-zinc-300 font-mono overflow-x-auto border border-zinc-850 select-all">
                        {`<iframe src="${window.location.origin}/?embed=true" width="100%" height="600px" style="border:none; border-radius:12px;" allow="clipboard-write"></iframe>`}
                      </pre>
                    </div>

                    <div className="p-2 bg-zinc-900/40 rounded border border-zinc-850 text-[8px] text-zinc-400 leading-normal">
                      <span className="font-extrabold text-usc-gold block uppercase mb-1">How to embed in Google Sites:</span>
                      1. Open your page editor in **Google Sites**.<br />
                      2. Click <span className="text-white">Embed</span> from the Insert panel.<br />
                      3. Paste the **Google Sites URL** into the "By URL" tab, OR paste the **HTML Embed Code** into the "Embed Code" tab.<br />
                      4. Resize the card block to fit your custom page height! ✌️
                    </div>
                  </div>
                )}

                {embedTab === "slides" && (
                  <div className="space-y-2.5 animate-fadeIn">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-extrabold text-zinc-300 uppercase tracking-wider">Slides Embed Link</span>
                        <button 
                          onClick={copySlidesLink}
                          className="text-zinc-400 hover:text-white transition-colors"
                          title="Copy presentation link"
                        >
                          {copiedSlidesCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-usc-gold" />}
                        </button>
                      </div>
                      <p className="text-[9px] text-zinc-400 leading-normal">
                        Optimized URL that automatically hides sidebars and margins for a gorgeous presentation visual slide!
                      </p>
                      <pre className="p-2 bg-zinc-950 rounded text-[8px] text-usc-gold font-mono overflow-x-auto border border-zinc-850 select-all">
                        {`${window.location.origin}/?embed=true`}
                      </pre>
                    </div>

                    <div className="space-y-1.5 pt-1.5 border-t border-zinc-900">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] font-extrabold text-zinc-300 uppercase tracking-wider">Standard Iframe Code</span>
                        <button 
                          onClick={copySlidesEmbedCode}
                          className="text-zinc-400 hover:text-white transition-colors"
                          title="Copy Slides Iframe HTML"
                        >
                          {copiedSlidesCode ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-usc-gold" />}
                        </button>
                      </div>
                      <pre className="p-2 bg-zinc-950 rounded text-[8px] text-zinc-300 font-mono overflow-x-auto border border-zinc-850 select-all">
                        {`<iframe src="${window.location.origin}/?embed=true" width="100%" height="569px" style="border:none;" allowfullscreen="true"></iframe>`}
                      </pre>
                    </div>

                    <div className="p-2 bg-zinc-900/40 rounded border border-zinc-850 text-[8px] text-zinc-400 leading-normal">
                      <span className="font-extrabold text-usc-gold block uppercase mb-1">How to embed in Google Slides:</span>
                      1. Open your Slides deck.<br />
                      2. Install a free iframe add-on (e.g., <span className="text-white">Slides Web Viewer</span>) via Extensions &gt; Add-ons.<br />
                      3. Input the optimized URL above. Ready to project! ✌️
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Suggested Topics Section */}
          <div className="mb-6">
            <span className="text-[9px] font-extrabold text-zinc-400 uppercase tracking-wider block mb-3">Explore Branches</span>
            <div className="space-y-2.5">
              {quickTopics.map((topic, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(topic.prompt)}
                  disabled={isLoading}
                  className="w-full p-3 bg-zinc-900/60 hover:bg-usc-cardinal/10 border border-zinc-900 hover:border-usc-cardinal/30 rounded-xl text-left transition-all group flex items-start gap-3 cursor-pointer disabled:opacity-50"
                >
                  <div className="p-1.5 bg-usc-cardinal/20 rounded-lg group-hover:scale-105 transition-transform shrink-0 border border-usc-cardinal/30">
                    {topic.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-bold text-xs text-zinc-200 group-hover:text-usc-gold transition-colors block truncate">{topic.title}</span>
                    <span className="text-[9px] text-zinc-400 block truncate mt-0.5">{topic.tag}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-zinc-600 self-center group-hover:text-usc-gold transition-colors shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Guidelines info */}
          <div className="mt-auto bg-usc-cardinal/15 p-4 rounded-xl border border-usc-cardinal/35">
            <div className="flex items-center gap-1.5 mb-2">
              <GraduationCap className="w-4 h-4 text-usc-gold" />
              <span className="text-[9px] font-bold text-usc-gold uppercase tracking-wider block">The Viterbi Standard</span>
            </div>
            <p className="text-[10px] text-zinc-400 leading-relaxed">
              Every engineered explanation combines physical visual metaphors, mathematically precise theory, and cutting-edge industrial integration. Fight On!
            </p>
          </div>

        </div>

        {/* Workspace Footer */}
        <div className="p-4 border-t border-zinc-900 bg-zinc-950 text-[10px] text-zinc-500 flex justify-between items-center shrink-0">
          <span>Trojan Engine v2.1</span>
          <span className="text-usc-gold font-bold">Fight On! ✌️</span>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-white">
        
        {/* Floating Toggle Button (Visible when Sidebar is Closed and not in presentation embed mode) */}
        {!isSidebarOpen && !isEmbedMode && (
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="absolute top-4 left-4 p-2 bg-usc-cardinal text-usc-gold rounded-lg shadow-lg hover:bg-usc-cardinal-dark transition-all z-10 cursor-pointer flex items-center justify-center border border-usc-gold/20"
            title="Open Sidebar"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}

        {/* Upper Dashboard Header with USC Branding */}
        <header className="px-6 py-4 border-b border-zinc-100 border-t-[3px] border-t-usc-cardinal flex justify-between items-center shrink-0 bg-white shadow-sm">
          <div className={`flex items-center gap-3.5 ${isEmbedMode ? "" : "pl-12 sm:pl-0"}`}>
            {/* Double ring avatar representing USC Cardinal and Gold */}
            <div className="relative">
              <div className="w-11 h-11 rounded-full ring-2 ring-usc-cardinal p-0.5 overflow-hidden ring-offset-2 ring-offset-white bg-white shadow-sm">
                <img 
                  src={tommyAvatar} 
                  alt="TommyBot Mentor" 
                  className="w-full h-full object-cover rounded-full" 
                />
              </div>
              <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="font-extrabold text-sm text-usc-cardinal leading-none">TommyBot</h2>
                <div className="px-1.5 py-0.5 bg-usc-gold text-usc-cardinal font-black rounded text-[9px] uppercase tracking-wider border border-usc-cardinal/10">
                  USC Engineering AI
                </div>
              </div>
              <p className="text-[10px] text-zinc-500 mt-1 font-medium">Equipped with balanced analogies and rigorous technical breakdown</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Context Active Notification Pill */}
            {learnedContext && (
              <div className="animate-pulse flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-200 text-[10px] font-bold">
                <Radio className="w-3.5 h-3.5 text-emerald-500" />
                <span>Page Read Core Active</span>
              </div>
            )}
            
            {/* Engineering Glossary Header Button */}
            <button
              onClick={() => setIsGlossaryOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-50 hover:bg-usc-cardinal/10 text-zinc-700 hover:text-usc-cardinal rounded-full border border-zinc-250 hover:border-usc-cardinal/20 text-[11px] font-extrabold transition-all cursor-pointer shadow-sm group"
              title="Open searchable Glossary of terms"
            >
              <BookOpen className="w-3.5 h-3.5 text-usc-cardinal group-hover:scale-110 transition-transform" />
              <span>Glossary</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-usc-cardinal uppercase tracking-wider font-mono hidden sm:inline-block">Trojan Core Active</span>
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </header>

        {/* Chat Message Scroll Panel */}
        <div className="flex-1 overflow-y-auto bg-zinc-50/60 p-6 space-y-6 custom-scrollbar">
          <div className="max-w-3xl mx-auto space-y-6">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-4 ${msg.role === "user" ? "justify-end" : "justify-start"} animate-message-enter`}
              >
                {/* Bot Avatar */}
                {msg.role === "assistant" && (
                  <div className="w-9 h-9 rounded-full bg-usc-cardinal flex items-center justify-center text-usc-gold font-black text-xs shrink-0 shadow-md overflow-hidden border border-usc-gold/30">
                    <img 
                      src={tommyAvatar} 
                      alt="TommyBot" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                )}

                <div className={`flex flex-col gap-1.5 max-w-[85%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                  <div className={`p-4 rounded-2xl shadow-sm border ${
                    msg.role === "user" 
                      ? "bg-usc-cardinal border-usc-cardinal/35 text-usc-gold font-semibold rounded-tr-none text-left" 
                      : msg.id.startsWith("embed-signal-") 
                        ? "bg-amber-50/70 border-amber-200 text-zinc-800 rounded-tl-none text-left"
                        : "bg-white border-zinc-100 text-zinc-800 rounded-tl-none text-left"
                  }`}>
                    {msg.role === "assistant" && (
                      <div className="flex items-center justify-between mb-2.5 pb-1.5 border-b border-zinc-100/80 text-usc-cardinal">
                        <div className="flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-usc-gold fill-usc-gold/20" />
                          <span className="text-[10px] font-extrabold uppercase tracking-widest">
                            {msg.id.startsWith("embed-signal-") ? "Trojan Sync Core" : "TommyBot Analysis"}
                          </span>
                        </div>
                        {msg.id.startsWith("embed-signal-") && (
                          <span className="text-[8px] bg-usc-cardinal/10 px-1.5 py-0.5 rounded text-usc-cardinal font-black uppercase tracking-wider">
                            Sync Event
                          </span>
                        )}
                      </div>
                    )}
                    <FormattedMessage text={msg.content} />
                  </div>
                  
                  {/* Timestamp */}
                  <span className="text-[9px] text-zinc-400 px-1.5 font-bold uppercase tracking-wider">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                {/* User Avatar Placeholder */}
                {msg.role === "user" && (
                  <div className="w-9 h-9 rounded-full bg-usc-gold flex items-center justify-center text-usc-cardinal font-black text-xs shrink-0 shadow-md border border-usc-cardinal/20">
                    ✌️
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-4 items-start">
                <div className="w-9 h-9 rounded-full bg-usc-cardinal flex items-center justify-center text-usc-gold font-bold text-xs animate-pulse border border-usc-gold/20">
                  ✌️
                </div>
                <div className="bg-white border border-zinc-100 p-4 rounded-2xl shadow-sm max-w-[85%]">
                  <div className="flex items-center gap-2 text-xs text-zinc-600 font-semibold">
                    <span className="flex h-1.5 w-1.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-usc-cardinal opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-usc-cardinal"></span>
                    </span>
                    Trojans never yield! Compiling physical metrics and analogies...
                  </div>
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Bottom Input Area */}
        <footer className="p-4 border-t border-zinc-100 bg-white shrink-0">
          <div className="max-w-3xl mx-auto">
            
            {/* Simple Floating Help Hints with Trojan Colors */}
            <div className="flex flex-wrap gap-2 mb-3 items-center justify-center">
              <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-wider">Trojan Quick Links:</span>
              <button 
                onClick={() => handleSendMessage("How do suspension bridges balance tension and compression?")}
                className="px-2.5 py-1 bg-usc-cardinal/5 hover:bg-usc-cardinal/10 text-xs text-usc-cardinal font-bold border border-usc-cardinal/15 rounded-full transition-all cursor-pointer"
              >
                Suspension Bridges 🌉
              </button>
              <button 
                onClick={() => handleSendMessage("Explain how transistors inside a microchip process digital data.")}
                className="px-2.5 py-1 bg-usc-cardinal/5 hover:bg-usc-cardinal/10 text-xs text-usc-cardinal font-bold border border-usc-cardinal/15 rounded-full transition-all cursor-pointer"
              >
                Microchip Transistors ⚡
              </button>
              <button 
                onClick={() => handleSendMessage("How do rocket engines generate thrust in space?")}
                className="px-2.5 py-1 bg-usc-cardinal/5 hover:bg-usc-cardinal/10 text-xs text-usc-cardinal font-bold border border-usc-cardinal/15 rounded-full transition-all cursor-pointer"
              >
                Rocket Propulsion 🚀
              </button>
            </div>

            {/* Main Form input */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="relative flex items-center bg-zinc-50 border border-zinc-200 rounded-2xl focus-within:ring-2 focus-within:ring-usc-cardinal/20 focus-within:border-usc-cardinal transition-all shadow-sm"
            >
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isLoading}
                placeholder={learnedContext ? "Ground your question in the synchronized context! Ask away..." : "Ask TommyBot any engineering query... (e.g. Flight, Bridges, Semiconductors)"} 
                className="flex-1 bg-transparent border-none rounded-2xl px-5 py-4 text-sm focus:outline-none placeholder-gray-400 text-zinc-900 font-medium" 
              />
              <div className="pr-3 flex items-center gap-2">
                <button 
                  type="submit"
                  disabled={isLoading || !inputText.trim()}
                  className="p-2.5 rounded-xl bg-usc-cardinal hover:bg-usc-cardinal-dark text-white flex items-center justify-center transition-colors shadow-md shadow-usc-cardinal/20 cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                  title="Send message"
                >
                  <Send className="w-4 h-4 text-usc-gold" />
                </button>
              </div>
            </form>
            
            <p className="text-[10px] text-zinc-400 text-center mt-2 font-bold uppercase tracking-wider">
              Fight On! ✌️ Powered by Gemini & USC Viterbi Local Auxiliary Engines.
            </p>
          </div>
        </footer>

      </main>
      {renderGlossaryDrawer()}
    </div>
  );
}
