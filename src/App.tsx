import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AnalyzeInput } from "./components/AnalyzeInput";
import { AnalysisResults } from "./components/AnalysisResults";
import { LearnGuide } from "./components/LearnGuide";
import { HistoryList } from "./components/HistoryList";
import { SavedAnalysis, AnalysisResponse } from "./types";
import { BookOpen, HelpCircle, ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"analyze" | "learn" | "history">("analyze");
  const [inputText, setInputText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load history from browser's standard private localStorage on startup
  const [history, setHistory] = useState<SavedAnalysis[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("verifyed_history_log");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Local storage lookup failed safely:", e);
    }
  }, []);

  const saveHistoryItem = (text: string, response: AnalysisResponse) => {
    const newItem: SavedAnalysis = {
      id: Math.random().toString(36).substring(2, 11),
      text,
      timestamp: new Date().toISOString(),
      result: response
    };

    const updated = [newItem, ...history];
    setHistory(updated);
    try {
      localStorage.setItem("verifyed_history_log", JSON.stringify(updated));
    } catch (e) {
      console.error("Local storage save failed:", e);
    }
  };

  const deleteHistoryItem = (id: string) => {
    const updated = history.filter(item => item.id !== id);
    setHistory(updated);
    try {
      localStorage.setItem("verifyed_history_log", JSON.stringify(updated));
    } catch (e) {
      console.error("Local storage delete failed:", e);
    }
  };

  const clearAllHistory = () => {
    if (window.confirm("Are you sure you want to permanently clear your private analysis history logs? This cannot be undone.")) {
      setHistory([]);
      try {
        localStorage.removeItem("verifyed_history_log");
      } catch (e) {
        console.error("Local storage clear failed:", e);
      }
    }
  };

  // Restore previous evaluation
  const handleSelectHistoryItem = (item: SavedAnalysis) => {
    setInputText(item.text);
    setAnalysisResult(item.result);
    setActiveTab("analyze");
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Submit content to fullstack Express proxy api route
  const handlePerformAnalysis = async (text: string) => {
    setInputText(text);
    setIsAnalyzing(true);
    setAnalysisResult(null);
    setError(null);

    // Smooth scroll down to result chamber
    setTimeout(() => {
      const resultsEl = document.getElementById("results-loading") || document.getElementById("ai-chamber-section");
      if (resultsEl) {
        resultsEl.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Server returned an error status ${response.status}.`);
      }

      if (!data.result) {
        throw new Error("Invalid response envelope structure from server.");
      }

      // Save complete entry inside local private history cache
      saveHistoryItem(text, data.result);
      setAnalysisResult(data.result);
    } catch (err: any) {
      console.error("Analysis execution error:", err);
      setError(err.message || "An unexpected network error occurred while querying the server endpoint.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900" id="verifyed-app">
      
      {/* Dynamic Navigation Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setError(null);
        }} 
        savedCount={history.length}
      />

      {/* Main Container */}
      <main className="flex-grow py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {activeTab === "analyze" ? (
          <div className="space-y-12" id="workspace-analyze">
            
            {/* Show landing page Hero only if there's no active analysis/loading to preserve minimalist clarity */}
            {!analysisResult && !isAnalyzing && (
              <Hero onStartClick={() => {
                const target = document.getElementById("analyze-input-panel");
                if (target) {
                  target.scrollIntoView({ behavior: "smooth" });
                }
              }} />
            )}

            {/* Input Form Column (Hide when showcasing final analyzed result to prevent clutter inside result screen) */}
            {!analysisResult && !isAnalyzing ? (
              <div className="max-w-4xl mx-auto" id="input-chamber-section">
                <AnalyzeInput 
                  onAnalyze={handlePerformAnalysis} 
                  isLoading={isAnalyzing} 
                  error={error} 
                />
              </div>
            ) : null}

            {/* AI Result Cards or Skeleton Loading indicators */}
            {(analysisResult || isAnalyzing) && (
              <div className="max-w-4xl mx-auto space-y-6" id="ai-chamber-section">
                <AnalysisResults 
                  result={analysisResult} 
                  isLoading={isAnalyzing} 
                  onReset={handleReset}
                  originalText={inputText}
                />
              </div>
            )}

          </div>
        ) : activeTab === "learn" ? (
          <div className="py-4" id="workspace-learn">
            <LearnGuide />
          </div>
        ) : (
          <div className="py-4" id="workspace-history">
            <HistoryList 
              history={history}
              onSelect={handleSelectHistoryItem}
              onDelete={deleteHistoryItem}
              onClearAll={clearAllHistory}
            />
          </div>
        )}
      </main>

      {/* Trust & Educational Footer */}
      <footer className="border-t border-slate-100 bg-white py-8 px-4 mt-16 text-center" id="verifyed-footer">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-400 text-xs font-light">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-5 w-5 text-blue-500" />
            <p className="font-light">
              © {new Date().getFullYear()} VerifyEd Platform. Empowering students with critical media reasoning.
            </p>
          </div>
          <div className="flex gap-4 font-medium text-slate-500">
            <span className="cursor-pointer hover:text-blue-600 transition-colors" onClick={() => setActiveTab("learn")}>
              Handbook
            </span>
            <span className="text-slate-200">|</span>
            <span className="cursor-pointer hover:text-blue-600 transition-colors" onClick={() => setActiveTab("analyze")}>
              Analyze Chamber
            </span>
            <span className="text-slate-200">|</span>
            <a href="https://ai.studio/build" target="_blank" rel="noreferrer" className="hover:text-blue-650 transition-colors">
              Built on AI Studio
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
