import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  CheckCircle, AlertTriangle, XCircle, Info, BrainCircuit, Lightbulb, 
  Sparkles, CheckSquare, HelpCircle, MessageSquare, RotateCcw, 
  Award, Copy, BookOpen, Layers, ClipboardCheck, PencilLine
} from "lucide-react";
import { AnalysisResponse } from "../types";

interface AnalysisResultsProps {
  result: AnalysisResponse | null;
  isLoading: boolean;
  onReset: () => void;
  originalText: string;
}

export function AnalysisResults({ result, isLoading, onReset, originalText }: AnalysisResultsProps) {
  const [copied, setCopied] = useState(false);
  
  // Interactive workbook states for students to draft their responses to critical questions
  const [studentAnswers, setStudentAnswers] = useState<Record<string, string>>({});
  const [savedWorksheet, setSavedWorksheet] = useState(false);

  // Loading animation messages to keep the student engaged
  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const lessons = [
    "Searching corroborating reports from independent global outlets...",
    "Inspecting rhetorical structures for hidden fear appeals...",
    "Parsing claims to separate objective data from emotional modifiers...",
    "Crafting deep evaluation questions to guide your investigative journey..."
  ];

  React.useEffect(() => {
    let interval: any;
    if (isLoading) {
      interval = setInterval(() => {
        setActiveLessonIdx((prev) => (prev + 1) % lessons.length);
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const copyResults = () => {
    if (!result) return;
    const formattedText = `
VerifyEd Media Literacy Analysis Report:
Credibility Classification: ${result.credibility_assessment.classification} (${result.credibility_assessment.confidence})
Reasoning: ${result.credibility_assessment.reasoning}

Claims Detected:
${result.claims.map((c, i) => `${i + 1}. Claim: "${c.claim}"\n   Check: ${c.explanation}`).join("\n")}

Bias Analysis:
Detected: ${result.bias_analysis.detected ? "Yes" : "No"}
Biases found: ${result.bias_analysis.bias_types.join(", ")}
Explanation: ${result.bias_analysis.explanation}

Tactics parsed: ${result.manipulation_tactics.join(", ")}

Explain like I'm 15:
${result.eli15_explanation}

Actionable Media Literacy Tip:
${result.media_literacy_tip}
    `.trim();

    navigator.clipboard.writeText(formattedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAnswerChange = (question: string, val: string) => {
    setStudentAnswers(prev => ({
      ...prev,
      [question]: val
    }));
  };

  const handleSaveWorksheet = () => {
    setSavedWorksheet(true);
    setTimeout(() => setSavedWorksheet(false), 3000);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 text-center py-16 space-y-6" id="results-loading">
        <div className="relative w-20 h-20 mx-auto">
          {/* Pulsing ring animation */}
          <div className="absolute inset-0 rounded-full bg-indigo-100 animate-ping opacity-60"></div>
          <div className="relative bg-indigo-600 text-white rounded-full p-5 shadow-lg flex items-center justify-center">
            <BrainCircuit className="h-10 w-10 animate-spin" style={{ animationDuration: '3s' }} />
          </div>
        </div>
        
        <div className="max-w-md mx-auto space-y-2">
          <h3 className="font-display text-xl font-bold text-slate-800">VerifyEd AI Engine is Deconstructing</h3>
          <p className="text-slate-400 text-xs uppercase tracking-wider font-mono font-medium animate-pulse">
            {lessons[activeLessonIdx]}
          </p>
        </div>

        {/* Modular skeleton blocks */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 text-left opacity-30">
          <div className="border border-slate-100 p-5 rounded-2xl bg-slate-50 space-y-3">
            <div className="h-4 bg-slate-300 rounded w-2/3"></div>
            <div className="h-8 bg-slate-200 rounded w-full"></div>
            <div className="h-3 bg-slate-300 rounded w-1/2"></div>
          </div>
          <div className="border border-slate-100 p-5 rounded-2xl bg-slate-50 space-y-3">
            <div className="h-4 bg-slate-300 rounded w-1/3"></div>
            <div className="h-4 bg-slate-200 rounded w-full"></div>
            <div className="h-4 bg-slate-250 rounded w-5/6"></div>
          </div>
          <div className="border border-slate-100 p-5 rounded-2xl bg-slate-50 space-y-3">
            <div className="h-5 bg-blue-200 rounded w-full animate-pulse"></div>
            <div className="h-3 bg-slate-200 rounded w-3/4"></div>
            <div className="h-3 bg-slate-300 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;

  // Credibility Colors helper
  const getCredibilityConfig = (level: string) => {
    switch (level) {
      case "Likely True":
        return {
          icon: <CheckCircle className="h-8 w-8 text-emerald-600" />,
          bgColor: "bg-emerald-50",
          textColor: "text-emerald-900",
          borderColor: "border-emerald-200/80",
          badgeColor: "bg-emerald-500 text-white",
          summary: "Highly reliable claims. Evidence aligns with verified statistics and reliable reports."
        };
      case "Misleading":
        return {
          icon: <AlertTriangle className="h-8 w-8 text-amber-500" />,
          bgColor: "bg-amber-50/70",
          textColor: "text-amber-900",
          borderColor: "border-amber-200/60",
          badgeColor: "bg-amber-500 text-white",
          summary: "Factual slivers presented out of context or combined with high-pitch emotional phrasing."
        };
      case "Likely False":
        return {
          icon: <XCircle className="h-8 w-8 text-rose-600" />,
          bgColor: "bg-rose-50",
          textColor: "text-rose-900",
          borderColor: "border-rose-200/80",
          badgeColor: "bg-rose-500 text-white",
          summary: "Highly unlikely. Claims contradict official science consensus, verifiable facts, or empirical reality."
        };
      default: // Needs More Evidence
        return {
          icon: <Info className="h-8 w-8 text-sky-600" />,
          bgColor: "bg-sky-50",
          textColor: "text-sky-900",
          borderColor: "border-sky-200/80",
          badgeColor: "bg-sky-500 text-white",
          summary: "The story lacks secondary sourcing or is spread by unverified primary claimants. Proceed with caution."
        };
    }
  };

  const cred = getCredibilityConfig(result.credibility_assessment.classification);

  return (
    <div className="space-y-8" id="analysis-results-container">
      
      {/* Top Banner Control Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 text-white p-5 rounded-3xl shadow-md">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl text-white">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-sm sm:text-base font-bold">Analysis Diagnostics Generated</h3>
            <p className="text-xs text-slate-400">Education Report • Powered by Gemini AI</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={copyResults}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer border border-slate-700/60 transition-all"
            title="Copy education briefing to clipboard"
          >
            {copied ? <CheckCircle className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-slate-300" />}
            <span>{copied ? "Copied Report!" : "Copy Report"}</span>
          </button>
          
          <button
            onClick={onReset}
            className="flex items-center space-x-1 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 hover:shadow-md text-xs font-semibold cursor-pointer transition-all"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Analyze Another</span>
          </button>
        </div>
      </div>

      {/* Grid: Credibility and Education Tip */}
      <div className="grid md:grid-cols-5 gap-8">
        
        {/* Credibility Assessment (3 Cols) */}
        <div className={`md:col-span-3 rounded-3xl border ${cred.borderColor} ${cred.bgColor} p-6 sm:p-8 flex flex-col justify-between`} id="credibility-assessment-card">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-slate-400 block mb-1">
                  Education Rating Card
                </span>
                <h4 className="font-display text-2xl font-extrabold text-slate-950">
                  Credibility Assessment
                </h4>
              </div>
              {cred.icon}
            </div>

            {/* Badge Indicator */}
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-display text-sm sm:text-base font-extrabold shadow-xs border ${cred.badgeColor}`}>
                {result.credibility_assessment.classification}
              </span>
              
              <span className="text-xs font-mono font-bold bg-white/70 px-3 py-1 text-slate-600 rounded-lg border border-slate-200">
                Confidence Rate: <span className="text-indigo-600 font-extrabold">{result.credibility_assessment.confidence || "Medium"}</span>
              </span>
            </div>

            {/* Description Warning Box */}
            <p className="text-xs sm:text-sm text-slate-500 italic mt-3 font-medium bg-white/45 p-3 rounded-xl border border-white/80">
              ℹ️ {cred.summary}
            </p>

            <div className="pt-4 border-t border-slate-200/50 space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wide text-slate-650 font-mono">
                Verdict Reasoning
              </h5>
              <p className="text-sm text-slate-700 leading-relaxed font-light">
                {result.credibility_assessment.reasoning}
              </p>
            </div>
          </div>
        </div>

        {/* Media Literacy Tip Card (2 Cols) */}
        <div className="md:col-span-2 rounded-3xl border border-violet-100 bg-linear-to-b from-indigo-50/50 to-purple-50/50 p-6 sm:p-8 flex flex-col justify-between shadow-xs" id="media-literacy-tip-card">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="bg-indigo-600/15 p-1.5 rounded-lg text-indigo-700">
                <BookOpen className="h-5 w-5" />
              </span>
              <div>
                <span className="text-[10px] font-mono tracking-widest font-bold uppercase text-slate-400 block">
                  Media Literacy Habit
                </span>
                <h4 className="font-display text-lg font-bold text-indigo-950">
                  Tactical Verification Tip
                </h4>
              </div>
            </div>

            <p className="text-sm text-indigo-900 leading-relaxed italic bg-white/60 p-4 rounded-xl border border-indigo-100/60 font-light">
              "{result.media_literacy_tip}"
            </p>

            <div className="bg-indigo-600 text-white p-4 rounded-2xl flex items-center gap-3 shadow-xs">
              <Award className="h-5 w-5 text-indigo-100 shrink-0" />
              <div className="text-xs">
                <p className="font-bold">Fact-Check Rule</p>
                <p className="opacity-90 leading-relaxed mt-0.5">Identify claim locations, use lateral tabs, find independent corroboration.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Claims Detected Section */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8" id="claims-detected-card">
        <div className="flex items-center gap-2 pb-5 border-b border-slate-100 mb-6">
          <span className="bg-indigo-50 p-2 rounded-xl text-indigo-600">
            <Layers className="h-5 w-5" />
          </span>
          <div>
            <h4 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              Major Claims Extracted ({result.claims.length})
            </h4>
            <p className="text-xs text-slate-400">Individual statements requiring independent cross-checks</p>
          </div>
        </div>

        <div className="space-y-4">
          {result.claims.map((item, i) => (
            <div 
              key={i} 
              className="border border-slate-150 p-5 rounded-2xl bg-slate-50/50 hover:bg-slate-50 hover:border-slate-200 transition-all flex flex-col md:flex-row items-start gap-4"
              id={`claim-row-${i}`}
            >
              <div className="bg-indigo-600 text-white font-mono text-xs font-extrabold w-7 h-7 rounded-full flex items-center justify-center shrink-0 shadow-xs">
                {i + 1}
              </div>
              <div className="space-y-2">
                <p className="font-display font-bold text-slate-800 text-sm sm:text-base leading-relaxed">
                  "{item.claim}"
                </p>
                <div className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light pl-1 border-l-2 border-slate-200">
                  <p className="font-mono text-[10px] uppercase font-bold text-slate-400 mb-1">Diagnostic Counter-Evidence</p>
                  {item.explanation}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Rhetorical Bias & Manipulation Tactics */}
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Bias Card */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xs p-6 sm:p-8" id="bias-analysis-card">
          <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-slate-105">
            <span className="bg-amber-50 p-2 rounded-xl text-amber-500">
              <MessageSquare className="h-5 w-5" />
            </span>
            <div>
              <h4 className="font-display text-lg font-bold text-slate-950">Bias Diagnostic Matrix</h4>
              <p className="text-xs text-slate-400">Rhetoric & emotional framing checks</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 text-xs font-mono font-bold rounded-lg ${result.bias_analysis.detected ? "bg-amber-100 text-amber-800 border border-amber-200" : "bg-emerald-100 text-emerald-800 border border-emerald-200"}`}>
                {result.bias_analysis.detected ? "Bias Detected ⚠️" : "Neutral Tone Verified ✅"}
              </span>

              {result.bias_analysis.detected && (
                <span className="text-xs text-slate-400 font-mono">
                  Flags count: {result.bias_analysis.bias_types.length}
                </span>
              )}
            </div>

            {result.bias_analysis.detected && result.bias_analysis.bias_types.length > 0 && (
              <div className="space-y-2">
                <h5 className="text-[10px] font-mono font-bold uppercase text-slate-400">Detected Forms</h5>
                <div className="flex flex-wrap gap-2">
                  {result.bias_analysis.bias_types.map((bias, idx) => (
                    <span 
                      key={idx} 
                      className="bg-slate-150 text-slate-700 text-xs font-semibold px-3 py-1 rounded-lg border border-slate-200 shadow-2xs"
                    >
                      {bias}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1.5 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <h5 className="text-[10px] font-mono font-bold uppercase text-slate-400">Tone Breakdown</h5>
              <p className="text-sm text-slate-500 leading-relaxed font-light">
                {result.bias_analysis.explanation || "No heavy structural or emotional biases detected inside the material."}
              </p>
            </div>
          </div>
        </div>

        {/* Manipulation Tactics Card */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xs p-6 sm:p-8" id="tactics-analysis-card">
          <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-slate-105">
            <span className="bg-rose-50 p-2 rounded-xl text-rose-500">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div>
              <h4 className="font-display text-lg font-bold text-slate-900">Influence & Manipulation Tactics</h4>
              <p className="text-xs text-slate-400">Techniques designed to persuade without evidence</p>
            </div>
          </div>

          <div className="space-y-4">
            {result.manipulation_tactics && result.manipulation_tactics.length > 0 ? (
              <div className="space-y-2">
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light mb-4">
                  These rhetoric techniques attempt to bypass standard rational validation:
                </p>
                <div className="grid gap-2">
                  {result.manipulation_tactics.map((tactic, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-center gap-3 bg-red-50/40 text-red-950 p-3.5 rounded-xl border border-red-100/50 hover:bg-red-50 transition-colors"
                    >
                      <span className="w-2 h-2 rounded-full bg-red-500 shrink-0"></span>
                      <span className="text-xs sm:text-sm font-semibold tracking-wide capitalize">{tactic}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-6 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <CheckCircle className="h-8 w-8 text-emerald-500 mx-auto mb-2 opacity-60" />
                <p className="text-xs font-semibold text-slate-700">No Common Rhetorical Tactics Detected</p>
                <p className="text-[10px] text-slate-400 mt-0.5">The copy presents statements with a relatively calm, plain flow.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ELI15 Explain Like I'm Teen Section */}
      <div className="bg-slate-900 text-slate-100 rounded-3xl p-6 sm:p-8 shadow-xs border border-slate-800" id="eli15-card">
        <div className="flex items-center gap-3 pb-4 border-b border-slate-800 mb-5">
          <span className="bg-indigo-600 p-2 rounded-xl text-white">
            <Lightbulb className="h-5 w-5" />
          </span>
          <div>
            <h4 className="font-display text-base sm:text-lg font-bold text-white flex items-center gap-1.5">
              Explain Like I'm 15 (ELi15) Summary
              <span className="text-[9px] font-mono px-2 py-0.5 roundedbg-slate-800 text-indigo-400 uppercase font-bold border border-indigo-900/60">
                simplified summary
              </span>
            </h4>
            <p className="text-xs text-slate-400">Jargon-free translation designed for teenagers and student debaters</p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light italic">
          "{result.eli15_explanation}"
        </p>
      </div>

      {/* Critical Thinking Educational Workbook */}
      <div className="bg-linear-to-b from-indigo-50/60 to-purple-50/40 rounded-3xl border border-indigo-100/80 p-6 sm:p-8 shadow-xs relative overflow-hidden" id="workbook-card">
        <div className="absolute right-0 top-0 opacity-10 font-black text-indigo-600 text-[180px] pointer-events-none select-none -translate-y-16 translate-x-12">
          ?
        </div>

        <div className="flex items-center justify-between gap-4 pb-5 border-b border-indigo-100 mb-6 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="bg-indigo-600 text-white p-2.5 rounded-xl">
              <BrainCircuit className="h-5.5 w-5.5" />
            </span>
            <div>
              <h4 className="font-display text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                Critical Thinking Workbook
                <span className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-indigo-100/90 text-indigo-700 border border-indigo-200">
                  Interactive Activity
                </span>
              </h4>
              <p className="text-xs text-slate-600">Answer these analytical questions to complete your verification worksheet</p>
            </div>
          </div>
          
          <button 
            id="worksheet-save-btn"
            onClick={handleSaveWorksheet}
            disabled={Object.values(studentAnswers).filter((v: unknown) => typeof v === "string" && v.trim()).length === 0}
            className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 text-white disabled:text-slate-400 font-bold text-xs px-4 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
          >
            <PencilLine className="h-3 w-3" />
            <span>{savedWorksheet ? "Worksheet Draft Auto-Saved!" : "Save Draft"}</span>
          </button>
        </div>

        <div className="space-y-6 relative z-10">
          {result.critical_thinking_questions && result.critical_thinking_questions.length > 0 ? (
            result.critical_thinking_questions.map((question, idx) => (
              <div key={idx} className="bg-white/80 backdrop-blur-xs p-5 rounded-2xl border border-indigo-100/40 text-left space-y-3">
                <div className="flex items-start gap-2">
                  <HelpCircle className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                  <p className="font-semibold text-slate-800 text-sm sm:text-base leading-relaxed">
                    {question}
                  </p>
                </div>
                
                <div>
                  <textarea
                    id={`workbook-input-${idx}`}
                    value={studentAnswers[question] || ""}
                    onChange={(e) => handleAnswerChange(question, e.target.value)}
                    className="w-full text-xs sm:text-sm text-slate-700 mt-1 p-3 bg-slate-50 border border-slate-200 focus:outline-none focus:border-indigo-400 focus:bg-white rounded-xl resize-y"
                    placeholder="Reflect and type your notes here... (e.g., Let's think: what is their primary motive?)"
                    rows={2}
                  />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-4 bg-white/60 rounded-2xl">
              <p className="text-sm text-slate-500">No tailored inquiries came back. Think: Who published this, and why?</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
