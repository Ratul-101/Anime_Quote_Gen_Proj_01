import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Copy, 
  Check, 
  Search, 
  Filter, 
  BookOpen, 
  Plus, 
  Wifi, 
  WifiOff, 
  Compass, 
  Flame, 
  Sword, 
  BrainCircuit, 
  Heart,
  Quote,
  Smile,
  Zap
} from "lucide-react";
import { localQuotes, getMoodFromQuote } from "./quotesData";

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("anime_echoes_theme");
    return saved || "cyberpunk";
  });
  const [quotesList, setQuotesList] = useState([]);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [activeMoodFilter, setActiveMoodFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [apiStatus, setApiStatus] = useState("checking"); // 'online' | 'offline' | 'checking'
  const [isLoading, setIsLoading] = useState(false);
  const [transitionKey, setTransitionKey] = useState(0);

  // Form state for adding custom quote
  const [showAddForm, setShowAddForm] = useState(false);
  const [newQuote, setNewQuote] = useState({ quote: "", character: "", anime: "" });

  // Style configurations for both themes
  const themeStyles = {
    cyberpunk: {
      body: "min-h-screen cyber-grid bg-[#0b0c10] text-[#c5c6c7] relative overflow-x-hidden font-sans",
      header: "border-b border-[#1f2833] bg-[#0b0c10]/80 backdrop-blur-md sticky top-0 z-50",
      logoTitle: "text-2xl font-bold font-display tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-white to-vaporwave-purple uppercase select-none m-0",
      logoSub: "text-[10px] text-cyber-cyan font-mono tracking-widest uppercase block",
      badge: "flex items-center space-x-2 bg-[#151a22] border border-[#1f2833] px-3 py-1.5 rounded-full text-xs font-mono",
      btnTranscribe: "px-4 py-1.5 rounded-md border border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan hover:text-black font-semibold text-sm transition-all duration-300 flex items-center space-x-2 shadow-[0_0_10px_rgba(0,240,255,0.15)]",
      showcaseCardWrapper: "relative rounded-xl border border-[#1f2833] bg-[#151a22]/90 backdrop-blur-xl p-8 md:p-12 overflow-hidden shadow-2xl text-white",
      showcaseQuoteText: "text-2xl md:text-3xl font-medium font-sans leading-relaxed tracking-wide text-white relative",
      showcaseAuthor: "not-italic text-lg font-bold text-white tracking-wide block",
      showcaseAnime: "text-sm text-cyber-cyan/70 font-mono tracking-wider uppercase block mt-0.5",
      btnAction: "relative group overflow-hidden px-8 py-3 rounded-lg bg-[#0b0c10] border border-cyber-cyan text-cyber-cyan hover:text-black font-bold uppercase tracking-wider text-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]",
      btnCopy: "p-2.5 rounded-lg border border-[#1f2833] hover:border-cyber-cyan bg-[#0b0c10] text-[#c5c6c7] hover:text-cyber-cyan transition-all duration-300 relative group",
      inputField: "w-full bg-[#0b0c10] border border-[#1f2833] hover:border-cyber-cyan/50 focus:border-cyber-cyan focus:outline-none rounded-md py-2 pl-9 pr-4 text-sm text-white placeholder-gray-500 font-sans",
      formCard: "border border-cyber-cyan/30 bg-[#151a22]/90 p-6 rounded-lg",
      formLabel: "block text-xs font-mono uppercase text-gray-400 mb-1",
      formInput: "w-full bg-[#0b0c10] border border-[#1f2833] focus:border-cyber-cyan focus:outline-none p-2.5 rounded-md text-white text-sm",
      formBtnSubmit: "px-5 py-2 bg-cyber-cyan text-black hover:bg-cyber-cyan/80 text-sm font-bold uppercase rounded",
      deckTitle: "text-xl font-bold font-display text-white tracking-widest uppercase flex items-center space-x-2 m-0",
      deckCountBadge: "text-xs font-mono bg-[#151a22] border border-[#1f2833] px-2 py-1 rounded text-gray-400",
      deckQuoteCardSelected: "p-4 rounded-lg cursor-pointer transition-all duration-300 border bg-[#151a22] scale-[1.01]",
      deckQuoteCardUnselected: "p-4 rounded-lg cursor-pointer transition-all duration-300 border border-[#1f2833] bg-[#151a22]/40 hover:bg-[#151a22]/80 hover:border-gray-700",
      footer: "border-t border-[#1f2833] mt-16 bg-[#0b0c10]/90 py-8 relative z-10 text-xs text-gray-500",
      divider: "h-4 w-[1px] bg-[#1f2833]",
      quoteStyle: "text-white text-glow-cyan"
    },
    kawaii: {
      body: "min-h-screen kawaii-grid bg-[#faf6f0] text-cute-brown relative overflow-x-hidden font-cute-sans kawaii-theme-scroll",
      header: "border-b-4 border-cute-brown bg-[#fff0f3] sticky top-0 z-50 shadow-cute",
      logoTitle: "text-2xl font-black font-cute-title tracking-tight text-cute-pink uppercase select-none m-0 animate-float",
      logoSub: "text-xs text-cute-brown/80 font-bold tracking-normal block mt-0.5",
      badge: "flex items-center space-x-2 bg-white border-2 border-cute-brown px-3 py-1.5 rounded-full text-xs font-bold text-cute-brown",
      btnTranscribe: "px-4 py-1.5 rounded-full border-2 border-cute-brown bg-cute-pink text-white hover:bg-cute-pink-hover font-bold text-sm transition-all duration-200 flex items-center space-x-2 shadow-cute active:translate-y-0.5 active:shadow-none",
      showcaseCardWrapper: "relative rounded-3xl border-4 border-cute-brown bg-white p-8 md:p-12 overflow-hidden shadow-cute-lg text-cute-brown animate-float",
      showcaseQuoteText: "text-xl md:text-2xl font-bold font-cute-sans leading-relaxed text-cute-brown relative",
      showcaseAuthor: "not-italic text-lg font-black text-cute-brown tracking-normal block",
      showcaseAnime: "text-sm text-cute-pink font-bold tracking-normal block mt-0.5",
      btnAction: "relative px-6 py-3 rounded-full border-2 border-cute-brown bg-[#ffccd5] text-cute-brown hover:bg-[#ffb3c6] hover:text-cute-brown font-bold tracking-normal text-sm transition-transform active:scale-95 shadow-cute",
      btnCopy: "p-2.5 rounded-full border-2 border-cute-brown bg-[#fff0f3] text-cute-brown hover:bg-cute-pink hover:text-white transition-all duration-200 relative group shadow-cute active:translate-y-0.5",
      inputField: "w-full bg-white border-2 border-cute-brown focus:border-cute-pink focus:outline-none rounded-full py-2 pl-9 pr-4 text-sm transition-colors duration-200 text-cute-brown placeholder-gray-400 font-cute-sans",
      formCard: "border-4 border-cute-brown bg-[#fff0f3] p-6 rounded-3xl shadow-cute",
      formLabel: "block text-xs font-bold uppercase text-cute-brown mb-1",
      formInput: "w-full bg-white border-2 border-cute-brown focus:border-cute-pink focus:outline-none p-2.5 rounded-xl text-cute-brown text-sm",
      formBtnSubmit: "px-5 py-2 bg-cute-pink border-2 border-cute-brown text-white hover:bg-cute-pink-hover text-sm font-bold uppercase rounded-xl shadow-cute",
      deckTitle: "text-xl font-bold font-cute-title text-cute-brown tracking-normal uppercase flex items-center space-x-2 m-0",
      deckCountBadge: "text-xs bg-white border-2 border-cute-brown px-2 py-1 rounded-full font-bold text-cute-brown",
      deckQuoteCardSelected: "p-4 rounded-2xl cursor-pointer transition-all duration-300 border-2 border-cute-brown bg-[#ffe5ec] shadow-cute scale-[1.01] text-cute-brown",
      deckQuoteCardUnselected: "p-4 rounded-2xl cursor-pointer transition-all duration-300 border-2 border-cute-brown bg-white/70 hover:bg-[#fff0f3]/65 hover:shadow-cute hover:translate-x-0.5 text-cute-brown",
      footer: "border-t-4 border-cute-brown mt-16 bg-[#fff0f3] py-8 relative z-10 text-xs text-cute-brown/80 font-bold",
      divider: "h-4 w-[2px] bg-cute-brown",
      quoteStyle: "text-cute-brown"
    }
  };

  // Mood style configurations by theme
  const moodStyles = {
    cyberpunk: {
      All: { color: "text-cyber-yellow", bg: "bg-cyber-yellow/10", border: "border-cyber-yellow/30", icon: Compass, shadow: "rgba(254, 254, 0, 0.2)" },
      Motivation: { color: "text-cyber-cyan", bg: "bg-cyber-cyan/10", border: "border-cyber-cyan/30", icon: Flame, shadow: "rgba(0, 240, 255, 0.2)" },
      Discipline: { color: "text-cyber-green", bg: "bg-cyber-green/10", border: "border-cyber-green/30", icon: Sword, shadow: "rgba(57, 255, 20, 0.2)" },
      Wisdom: { color: "text-cyber-yellow", bg: "bg-cyber-yellow/10", border: "border-cyber-yellow/30", icon: BrainCircuit, shadow: "rgba(254, 254, 0, 0.2)" },
      Emotional: { color: "text-cyber-pink", bg: "bg-cyber-pink/10", border: "border-cyber-pink/30", icon: Heart, shadow: "rgba(255, 0, 127, 0.2)" }
    },
    kawaii: {
      All: { color: "text-cute-pink-hover", bg: "bg-white", border: "border-2 border-cute-brown", icon: Compass, shadow: "rgba(255, 133, 161, 0.2)" },
      Motivation: { color: "text-amber-600", bg: "bg-cute-peach", border: "border-2 border-cute-brown", icon: Flame, shadow: "rgba(255, 211, 182, 0.3)" },
      Discipline: { color: "text-emerald-700", bg: "bg-cute-mint", border: "border-2 border-cute-brown", icon: Sword, shadow: "rgba(216, 243, 220, 0.3)" },
      Wisdom: { color: "text-amber-800", bg: "bg-cute-yellow", border: "border-2 border-cute-brown", icon: BrainCircuit, shadow: "rgba(255, 239, 166, 0.3)" },
      Emotional: { color: "text-purple-700", bg: "bg-cute-lavender", border: "border-2 border-cute-brown", icon: Heart, shadow: "rgba(232, 219, 252, 0.3)" }
    }
  };

  // Toggle Theme
  const toggleTheme = () => {
    const nextTheme = theme === "cyberpunk" ? "kawaii" : "cyberpunk";
    setTheme(nextTheme);
    localStorage.setItem("anime_echoes_theme", nextTheme);
    
    // Toggle class on document element for nested global styles
    if (nextTheme === "kawaii") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  };

  // Initialize doc dark class based on theme on mount
  useEffect(() => {
    if (theme === "kawaii") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, [theme]);

  // Initialize quotes list
  useEffect(() => {
    const saved = localStorage.getItem("anime_echoes_quotes");
    if (saved) {
      setQuotesList(JSON.parse(saved));
    } else {
      setQuotesList(localQuotes);
      localStorage.setItem("anime_echoes_quotes", JSON.stringify(localQuotes));
    }
  }, []);

  // Default initial quote once loaded
  useEffect(() => {
    if (quotesList.length > 0 && !selectedQuote) {
      const randomQ = quotesList[Math.floor(Math.random() * quotesList.length)];
      setSelectedQuote(randomQ);
    }
  }, [quotesList, selectedQuote]);

  // Handle Fetching from API
  const handleFetchRandom = async () => {
    setIsLoading(true);
    setTransitionKey(prev => prev + 1);
    try {
      const res = await fetch("https://api.animechan.io/v1/quotes/random");
      if (!res.ok) throw new Error("Rate limit or API issue");
      
      const data = await res.json();
      let quoteText = data.quote || (data.data && data.data.content);
      let characterName = data.character || (data.data && data.data.character && data.data.character.name);
      let animeTitle = data.anime || (data.data && data.data.anime && data.data.anime.name);

      if (!quoteText) throw new Error("Invalid format");

      const mood = getMoodFromQuote(quoteText);
      const newFetchedQuote = {
        quote: quoteText,
        character: characterName || "Unknown",
        anime: animeTitle || "Unknown Anime",
        mood: mood,
        isApi: true
      };

      setQuotesList(prev => {
        const exists = prev.some(q => q.quote.toLowerCase() === newFetchedQuote.quote.toLowerCase());
        if (exists) return prev;
        const updated = [newFetchedQuote, ...prev];
        localStorage.setItem("anime_echoes_quotes", JSON.stringify(updated));
        return updated;
      });

      setSelectedQuote(newFetchedQuote);
      setApiStatus("online");
    } catch (err) {
      console.warn("API offline or limited. Serving from local deck.", err);
      setApiStatus("offline");
      
      let pool = quotesList.length > 0 ? quotesList : localQuotes;
      if (activeMoodFilter !== "All") {
        pool = pool.filter(q => q.mood === activeMoodFilter);
      }
      if (pool.length === 0) pool = quotesList.length > 0 ? quotesList : localQuotes;
      
      const randomQ = pool[Math.floor(Math.random() * pool.length)];
      setSelectedQuote(randomQ);
    } finally {
      setIsLoading(false);
    }
  };

  // Copy to clipboard
  const handleCopy = () => {
    if (!selectedQuote) return;
    const format = `"${selectedQuote.quote}" - ${selectedQuote.character} (${selectedQuote.anime})`;
    navigator.clipboard.writeText(format);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Add custom quote
  const handleAddQuote = (e) => {
    e.preventDefault();
    if (!newQuote.quote || !newQuote.character || !newQuote.anime) return;

    const mood = getMoodFromQuote(newQuote.quote);
    const added = {
      ...newQuote,
      mood,
      custom: true
    };

    const updated = [added, ...quotesList];
    setQuotesList(updated);
    localStorage.setItem("anime_echoes_quotes", JSON.stringify(updated));
    setSelectedQuote(added);
    setTransitionKey(prev => prev + 1);
    
    setNewQuote({ quote: "", character: "", anime: "" });
    setShowAddForm(false);
  };

  // Reset quotes to default
  const handleResetDefaults = () => {
    if (window.confirm("Restore default quote deck?")) {
      setQuotesList(localQuotes);
      localStorage.setItem("anime_echoes_quotes", JSON.stringify(localQuotes));
      setSelectedQuote(localQuotes[0]);
      setActiveMoodFilter("All");
      setTransitionKey(prev => prev + 1);
    }
  };

  // Filter list
  const filteredQuotes = quotesList.filter(q => {
    const matchesMood = activeMoodFilter === "All" || q.mood === activeMoodFilter;
    const matchesSearch = 
      q.quote.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.character.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.anime.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesMood && matchesSearch;
  });

  const activeStyles = themeStyles[theme];
  const activeMoodConfigs = moodStyles[theme];

  return (
    <div className={activeStyles.body}>
      {/* Decorative Background Elements */}
      {theme === "cyberpunk" ? (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(189,0,255,0.1),transparent_50%)] pointer-events-none" />
      ) : (
        <div className="absolute top-10 left-10 w-24 h-24 rounded-full bg-cute-yellow/40 blur-xl pointer-events-none animate-float" />
      )}

      {/* Header bar */}
      <header className={activeStyles.header}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
              theme === "cyberpunk" 
                ? "bg-gradient-to-tr from-cyber-cyan to-vaporwave-purple border-cyber-cyan/50 shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                : "bg-cute-pink border-2 border-cute-brown shadow-cute"
            }`}>
              <Quote className={`w-5 h-5 ${theme === "cyberpunk" ? "text-black" : "text-white"}`} />
            </div>
            <div>
              <h1 className={activeStyles.logoTitle}>
                {theme === "cyberpunk" ? "Anime Echoes" : "🌸 Echo Cafe 🌸"}
              </h1>
              <span className={activeStyles.logoSub}>
                {theme === "cyberpunk" ? "Cyber Quote Terminal v1.2" : "Your daily dose of cute inspiration"}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3 md:space-x-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full border-2 border-cute-brown flex items-center justify-center transition-all duration-300 ${
                theme === "cyberpunk"
                  ? "bg-[#151a22] text-cyber-cyan border-[#1f2833] hover:border-cyber-cyan hover:shadow-[0_0_10px_#00f0ff]"
                  : "bg-cute-pink text-white hover:bg-cute-pink-hover shadow-cute active:translate-y-0.5"
              }`}
              title={theme === "cyberpunk" ? "Switch to Kawaii Cafe" : "Switch to Cyberpunk Terminal"}
            >
              {theme === "cyberpunk" ? <Smile className="w-5 h-5" /> : <Zap className="w-5 h-5" />}
            </button>

            {/* Status dot */}
            <div className={activeStyles.badge}>
              {apiStatus === "checking" ? (
                <>
                  <span className={`w-2 h-2 rounded-full animate-pulse ${theme === "cyberpunk" ? "bg-cyber-yellow" : "bg-amber-400"}`} />
                  <span className="text-gray-400 hidden sm:inline">Checking</span>
                </>
              ) : apiStatus === "online" ? (
                <>
                  <Wifi className="w-3.5 h-3.5 text-cyber-green" />
                  <span className={theme === "cyberpunk" ? "text-cyber-green font-semibold" : "text-emerald-700 font-bold"}>API</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3.5 h-3.5 text-cyber-pink" />
                  <span className={theme === "cyberpunk" ? "text-cyber-pink font-semibold" : "text-cute-pink-hover font-bold"}>DECK</span>
                </>
              )}
            </div>

            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              className={activeStyles.btnTranscribe}
            >
              <Plus className="w-4 h-4" />
              <span className="hidden md:inline">{theme === "cyberpunk" ? "Transcribe" : "Write"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main dashboard body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
        
        {/* Left 2 cols: Main Showcase and search filters */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Main Showcase Panel */}
          <section className="relative">
            {theme === "cyberpunk" && (
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyber-cyan via-vaporwave-purple to-cyber-pink opacity-20 blur-xl" />
            )}
            
            <div className={activeStyles.showcaseCardWrapper}>
              {/* Background watermark text */}
              <div className={`absolute bottom-4 right-4 text-9xl font-extrabold font-display opacity-[0.02] uppercase pointer-events-none select-none tracking-tighter ${
                theme === "kawaii" ? "text-cute-pink opacity-[0.05]" : ""
              }`}>
                {theme === "cyberpunk" ? "ECHO" : "KAWAII"}
              </div>
              
              {/* Card Header */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  {selectedQuote && (
                    <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold font-mono tracking-wider uppercase ${
                      activeMoodConfigs[selectedQuote.mood]?.bg
                    } ${activeMoodConfigs[selectedQuote.mood]?.color} border-2 ${
                      theme === "cyberpunk" ? "border-transparent" : "border-cute-brown"
                    }`}>
                      {React.createElement(activeMoodConfigs[selectedQuote.mood]?.icon || Compass, { className: "w-3 h-3" })}
                      <span>{selectedQuote.mood}</span>
                    </span>
                  )}
                  {selectedQuote?.custom && (
                    <span className={`ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase ${
                      theme === "cyberpunk" 
                        ? "bg-[#ff007f]/10 text-cyber-pink border-[#ff007f]/20"
                        : "bg-cute-pink text-white border-cute-brown"
                    }`}>
                      Custom
                    </span>
                  )}
                </div>
                
                <div className="flex space-x-2">
                  <button 
                    onClick={handleCopy}
                    className={activeStyles.btnCopy}
                    title="Copy Quote"
                  >
                    {isCopied ? <Check className="w-5 h-5 text-emerald-500 animate-scale" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Main quote screen */}
              <div className="min-h-[160px] flex flex-col justify-center">
                {selectedQuote ? (
                  <div key={transitionKey} className="animate-fade-in space-y-6">
                    <p className={`${activeStyles.showcaseQuoteText} ${theme === "cyberpunk" ? "text-glow-cyan" : ""}`}>
                      <span className={`${theme === "cyberpunk" ? "text-cyber-cyan text-4xl -top-4 -left-3" : "text-cute-pink text-5xl -top-5 -left-4"} font-serif absolute`}>“</span>
                      {selectedQuote.quote}
                      <span className={`${theme === "cyberpunk" ? "text-cyber-cyan text-4xl -bottom-8 ml-1" : "text-cute-pink text-5xl -bottom-9 ml-1"} font-serif absolute`}>”</span>
                    </p>
                    
                    <div className={`pt-4 flex items-center justify-between border-t ${
                      theme === "cyberpunk" ? "border-[#1f2833]/40" : "border-cute-brown/20"
                    }`}>
                      <div>
                        <cite className={activeStyles.showcaseAuthor}>
                          {selectedQuote.character}
                        </cite>
                        <span className={activeStyles.showcaseAnime}>
                          {selectedQuote.anime}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-10 text-gray-500 font-mono">
                    <div className="animate-pulse">LOADING DASHBOARD...</div>
                  </div>
                )}
              </div>

              {/* Action trigger button */}
              <div className="mt-8 flex justify-end">
                <button
                  onClick={handleFetchRandom}
                  disabled={isLoading}
                  className={activeStyles.btnAction}
                >
                  {theme === "cyberpunk" && (
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyber-cyan to-vaporwave-purple scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
                  )}
                  <span className="relative z-10 flex items-center space-x-2">
                    <Sparkles className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
                    <span>{isLoading ? "Echoing..." : theme === "cyberpunk" ? "Instant Echo" : "Get Random Quote"}</span>
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* Search and interactive filter controls */}
          <div className={`flex flex-col md:flex-row gap-4 items-center justify-between p-4 ${
            theme === "cyberpunk" 
              ? "bg-[#151a22]/50 border border-[#1f2833]" 
              : "bg-white border-4 border-cute-brown shadow-cute"
          } rounded-xl`}>
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search quotes, characters, anime..."
                className={activeStyles.inputField}
              />
            </div>

            <div className="flex flex-wrap gap-2 w-full md:w-auto justify-end">
              {Object.keys(activeMoodConfigs).map((mood) => {
                const isActive = activeMoodFilter === mood;
                const moodCfg = activeMoodConfigs[mood];
                return (
                  <button
                    key={mood}
                    onClick={() => setActiveMoodFilter(mood)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase transition-all duration-300 ${
                      theme === "cyberpunk"
                        ? isActive 
                          ? `${moodCfg.color} ${moodCfg.bg} border ${moodCfg.border} shadow-[0_0_10px_${moodCfg.shadow}] font-mono`
                          : "border border-transparent text-gray-400 hover:text-white hover:bg-[#1f2833] font-mono"
                        : isActive
                          ? `bg-cute-pink text-white border-2 border-cute-brown shadow-cute font-cute-title`
                          : `bg-white border-2 border-cute-brown text-cute-brown hover:bg-cute-pink-bg font-cute-title`
                    }`}
                  >
                    {mood}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add custom quote drawer form */}
          {showAddForm && (
            <div className={activeStyles.formCard}>
              <h3 className={`text-lg font-bold mb-4 flex items-center space-x-2 ${
                theme === "cyberpunk" ? "text-cyber-cyan font-display" : "text-cute-pink font-cute-title"
              }`}>
                <Plus className="w-5 h-5" />
                <span>{theme === "cyberpunk" ? "Transcribe a Legendary Quote" : "Add Your Own Favorite Quote"}</span>
              </h3>
              
              <form onSubmit={handleAddQuote} className="space-y-4">
                <div>
                  <label className={activeStyles.formLabel}>Quote Text</label>
                  <textarea
                    required
                    value={newQuote.quote}
                    onChange={(e) => setNewQuote(prev => ({ ...prev, quote: e.target.value }))}
                    placeholder="Enter the quote here..."
                    rows="2"
                    className={activeStyles.formInput}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={activeStyles.formLabel}>Character Name</label>
                    <input
                      type="text"
                      required
                      value={newQuote.character}
                      onChange={(e) => setNewQuote(prev => ({ ...prev, character: e.target.value }))}
                      placeholder="e.g. Naruto Uzumaki"
                      className={activeStyles.formInput}
                    />
                  </div>
                  <div>
                    <label className={activeStyles.formLabel}>Anime Name</label>
                    <input
                      type="text"
                      required
                      value={newQuote.anime}
                      onChange={(e) => setNewQuote(prev => ({ ...prev, anime: e.target.value }))}
                      placeholder="e.g. Naruto"
                      className={activeStyles.formInput}
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className={`px-4 py-2 text-sm font-semibold transition ${
                      theme === "cyberpunk" ? "text-gray-400 hover:text-white" : "text-cute-brown hover:text-cute-pink"
                    }`}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={activeStyles.formBtnSubmit}
                  >
                    {theme === "cyberpunk" ? "Transcribe" : "Save Quote"}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Right 1 col: Quotes Feed Gallery */}
        <div className="space-y-6">
          <div className={`flex items-center justify-between border-b ${
            theme === "cyberpunk" ? "border-[#1f2833]" : "border-cute-brown"
          } pb-4`}>
            <h2 className={activeStyles.deckTitle}>
              <BookOpen className={`w-5 h-5 ${theme === "cyberpunk" ? "text-vaporwave-purple" : "text-cute-pink"}`} />
              <span>{theme === "cyberpunk" ? "Quote Deck" : "My Echoes"}</span>
            </h2>
            <span className={activeStyles.deckCountBadge}>
              {filteredQuotes.length} / {quotesList.length}
            </span>
          </div>

          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
            {filteredQuotes.length > 0 ? (
              filteredQuotes.map((q, index) => {
                const isSelected = selectedQuote?.quote === q.quote;
                const moodCfg = activeMoodConfigs[q.mood] || activeMoodConfigs.All;
                return (
                  <div
                    key={index}
                    onClick={() => {
                      setSelectedQuote(q);
                      setTransitionKey(prev => prev + 1);
                    }}
                    className={isSelected ? activeStyles.deckQuoteCardSelected : activeStyles.deckQuoteCardUnselected}
                  >
                    <p className={`text-sm italic mb-3 leading-relaxed line-clamp-2 ${
                      theme === "cyberpunk" ? "text-gray-200" : "text-cute-brown font-medium"
                    }`}>
                      "{q.quote}"
                    </p>
                    <div className="flex justify-between items-center text-xs">
                      <div>
                        <span className={`font-bold block ${theme === "cyberpunk" ? "text-white" : "text-cute-brown"}`}>
                          {q.character}
                        </span>
                        <span className={`${
                          theme === "cyberpunk" ? "text-cyber-cyan/70 font-mono text-[10px]" : "text-cute-pink text-[11px]"
                        } uppercase tracking-wider block mt-0.5`}>
                          {q.anime}
                        </span>
                      </div>
                      <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        theme === "cyberpunk" ? "font-mono" : "font-cute-title border-2 border-cute-brown"
                      } tracking-wider ${moodCfg.bg} ${moodCfg.color}`}>
                        {q.mood}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className={`text-center py-12 border border-dashed rounded-lg font-mono text-sm ${
                theme === "cyberpunk" ? "border-[#1f2833] text-gray-500" : "border-cute-brown text-cute-brown"
              }`}>
                {theme === "cyberpunk" ? "NO RESONANCES FOUND" : "NO ECHOES FOUND 🌸"}
              </div>
            )}
          </div>

          <button
            onClick={handleResetDefaults}
            className={`w-full py-2.5 text-xs font-mono uppercase tracking-widest transition-all duration-300 rounded-md border ${
              theme === "cyberpunk" 
                ? "border-[#1f2833] hover:border-cyber-pink/50 text-gray-500 hover:text-cyber-pink" 
                : "border-2 border-cute-brown bg-white text-cute-brown hover:bg-cute-pink hover:text-white shadow-cute"
            }`}
          >
            Reset to Default Deck
          </button>
        </div>
      </main>

      {/* Footer bar */}
      <footer className={activeStyles.footer}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div>
            <span>
              {theme === "cyberpunk" 
                ? "© 2026 Anime Echoes. Handcrafted with cyberpunk vibes."
                : "© 2026 Echo Cafe. Built with lots of love and pastel dreams. 🌸"}
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className={theme === "cyberpunk" ? "font-mono text-cyber-cyan" : "text-cute-pink"}>
              {theme === "cyberpunk" ? "#STAY_INSPIRED" : "♥ Spread Happiness ♥"}
            </span>
            <div className={activeStyles.divider} />
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white flex items-center space-x-1"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
