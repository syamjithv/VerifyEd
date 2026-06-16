import React, { useState } from "react";
import { 
  AlertCircle, FileText, Send, Sparkles, BookOpen, AlertTriangle, 
  Flame, Award, Radio, Compass, ArrowRight, ShieldCheck, HeartPulse
} from "lucide-react";

interface AnalyzeInputProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
  error: string | null;
}

// Sample templates represent real-world media challenges
const SPECIMENS = [
  {
    label: "🚨 Misleading WhatsApp Forward",
    desc: "Viral home cure message",
    text: "URGENT! Fwd many times! A secret university report says drinking boiled ginger and freshly squeezed lime every 30 minutes completely destroys any respiratory infection in 4 hours! Big Pharma is hiding this simple cure from the public! Protect your family and share this immediately! Do not wait!"
  },
  {
    label: "🛸 Sensational Headline",
    desc: "Unvalidated tech rumor",
    text: "SHOCKING REPORT: Leaked internal documents reveal global technology companies are secretively developing microchips designed to merge directly with human neural pathways during standard tooth dental cleanings! Hundreds of students have already reported hearing high-pitched internet frequencies."
  },
  {
    label: "🌍 Credible Science News",
    desc: "Factual verified science",
    text: "According to the latest meteorological report by the National Oceanic and Atmospheric Administration (NOAA), global average levels of atmospheric carbon dioxide reached a historic high of 421 parts per million. The observations were cross-referenced between Mauna Loa Observatory and multiple sea surface sampling vessels."
  },
  {
    label: "⏳ Unverified Rumor",
    desc: "Lacks sufficient details",
    text: "Rumors are spreading across high school campuses that the regional school board is looking to replace standard grading rubrics with automated AI cameras that track class participation based on eye movements. No official board meetings have confirmed this plan yet, but parents are demanding answers."
  }
];

export function AnalyzeInput({ onAnalyze, isLoading, error }: AnalyzeInputProps) {
  const [text, setText] = useState("");
  const max_chars = 10000;

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (e.target.value.length <= max_chars) {
      setText(e.target.value);
    }
  };

  const handleSpecimenClick = (specimenText: string) => {
    setText(specimenText);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length > 0) {
      onAnalyze(text);
    }
  };

  return (
    <div className="grid grid-cols-12 gap-6" id="bento-workspace">
      
      {/* 1. Main Media Analyzer Card (Bento Area: col-span-12 lg:col-span-8) */}
      <div className="col-span-12 lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8 flex flex-col justify-between" id="analyze-input-panel">
        <div>
          {/* Header and Guidelines */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-200">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <FileText className="h-5 w-5 text-indigo-600" />
                Analyze Digital Material
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Paste raw snippets, social media posts, headlines, or forwards to check bias structures.
              </p>
            </div>
          </div>

          {/* Input Form */}
          <form id="analyze-form" onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <textarea
                id="analysis-textarea"
                className="w-full min-h-60 sm:min-h-64 p-5 rounded-2xl border border-slate-200 text-slate-705 bg-slate-50/50 hover:bg-slate-50 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all resize-y text-xs sm:text-sm sm:leading-relaxed placeholder:text-slate-400"
                placeholder="Paste the content you want to investigate... (e.g. viral tweets, news logs, Whatsapp claims...)"
                value={text}
                onChange={handleTextChange}
                disabled={isLoading}
              />
              
              {/* Floating Character & Quality indicator */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-white/95 px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs text-[10px] font-mono">
                <span className={`${text.length > max_chars - 500 ? "text-red-500 font-bold" : "text-slate-550"}`}>
                  {text.length.toLocaleString()}
                </span>
                <span className="text-slate-300">/</span>
                <span className="text-slate-400">{max_chars.toLocaleString()} CHARS</span>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-3 bg-rose-50 text-rose-800 p-4 rounded-xl border border-rose-100 text-xs sm:text-sm" id="analysis-err-card">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-rose-600" />
                <div>
                  <p className="font-bold text-slate-900">Verification Interrupted</p>
                  <p className="text-xs opacity-90 mt-1 leading-relaxed">{error}</p>
                </div>
              </div>
            )}

            {/* Submit button */}
            <div className="flex justify-between items-center flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => setText("")}
                className="text-xs font-bold text-slate-400 hover:text-slate-800 cursor-pointer hover:underline transition-all py-2"
                disabled={isLoading || !text}
              >
                Clear Text Area
              </button>

              <button
                id="analyze-submit-btn"
                type="submit"
                disabled={isLoading || !text.trim()}
                className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none transition-all cursor-pointer text-sm"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Evaluating Evidence...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-5 w-5" />
                    <span>Run AI Literacy Analysis</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Student Specimen Templates */}
        <div className="mt-8 pt-6 border-t border-slate-100" id="specimen-section">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono mb-4 flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5 text-indigo-500 animate-pulse" />
            Active classroom files (Click to draft)
          </h4>
          <div className="grid sm:grid-cols-2 gap-4">
            {SPECIMENS.map((specimen, idx) => (
              <div
                key={idx}
                id={`specimen-card-${idx}`}
                onClick={() => handleSpecimenClick(specimen.text)}
                className="group border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/10 p-4 rounded-xl cursor-pointer text-left transition-all hover:shadow-xs active:scale-98 bg-slate-50/40"
              >
                <div className="font-display font-bold text-xs text-slate-800 flex items-center justify-between">
                  <span>{specimen.label}</span>
                  <span className="text-[9px] font-mono text-indigo-500 select-none group-hover:underline">insert</span>
                </div>
                <p className="text-slate-400 text-[9px] uppercase font-mono mt-0.5">{specimen.desc}</p>
                <p className="text-slate-500 text-[11px] line-clamp-1 mt-2 font-light italic">
                  "{specimen.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Side Bento Cards Column (col-span-12 lg:col-span-4) */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-6" id="bento-right-column">
        
        {/* Literay Tip Card (Indigo gradient) */}
        <div className="bg-indigo-600 rounded-3xl p-6 text-white flex flex-col justify-between min-h-48 shadow-xs bento-card-lift" id="tip-bento">
          <div>
            <div className="text-indigo-200 text-[10px] font-mono uppercase tracking-widest mb-3">Daily Literacy Tip</div>
            <h4 className="text-base sm:text-lg font-bold leading-snug">
              Look for "Circular Reporting" — when multiple outlets cite each other as the primary source.
            </h4>
          </div>
          <div className="flex items-center gap-2 text-xs text-indigo-100 bg-white/10 w-fit px-3.5 py-1.5 rounded-xl font-semibold mt-4">
            <Compass className="h-4 w-4" />
            <span>Habit: Read Laterally</span>
          </div>
        </div>

        {/* Level Stats Bento Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col justify-center items-center text-center shadow-xs bento-card-lift" id="stats-bento">
          <div className="text-4xl font-black text-indigo-600 mb-1">142</div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Claims Analyzed</div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full mt-4 overflow-hidden">
            <div className="w-3/4 h-full bg-indigo-500"></div>
          </div>
          <div className="text-[10px] text-slate-505 font-medium mt-3 flex items-center gap-1 bg-indigo-50/50 px-3 py-1 rounded-full border border-indigo-100/40">
            <Award className="h-3.5 w-3.5 text-indigo-600" />
            <span>Level 4: Critical Thinker</span>
          </div>
        </div>

        {/* Live Community Feed ticker */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between" id="ticker-bento">
          <div>
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100">
              <h4 className="font-extrabold text-xs text-slate-800 tracking-tight">VerifyEd Community</h4>
              <span className="text-[9px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                Live
              </span>
            </div>
            
            <div className="space-y-3.5">
              <div className="flex gap-2.5 items-start">
                <span className="w-2 h-2 rounded-full bg-indigo-500 mt-1.5 shrink-0"></span>
                <div className="text-xs text-slate-600 font-light flex-1">
                  <strong>Deepfake detected</strong> in viral school athletic clip...
                </div>
                <span className="text-[9px] font-mono text-slate-400">2m ago</span>
              </div>
              <div className="flex gap-2.5 items-start">
                <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
                <div className="text-xs text-slate-600 font-light flex-1">
                  <strong>Source confirmed:</strong> Atmospheric NOAA metric logs verified...
                </div>
                <span className="text-[9px] font-mono text-slate-400">14m ago</span>
              </div>
              <div className="flex gap-2.5 items-start">
                <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0"></span>
                <div className="text-xs text-slate-600 font-light flex-1">
                  <strong>Spam flagged:</strong> Boiler herbal ginger warning message evaluated...
                </div>
                <span className="text-[9px] font-mono text-slate-400">22m ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Coach Mode Block */}
        <div className="bg-slate-900 rounded-3xl p-6 text-white relative overflow-hidden flex flex-col justify-between" id="coach-bento">
          <div className="relative z-10">
            <h4 className="text-amber-400 font-bold text-[10px] uppercase tracking-wider mb-2 font-mono">Coach Advice</h4>
            <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed font-light">
              "If a headline or message triggers intense anger or raw fear, it is designed to disable your critical faculties. Pause, breathe, analyze."
            </p>
          </div>
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-indigo-500/10 rounded-full blur-2xl"></div>
        </div>

        {/* Lesson Module card */}
        <div className="bg-emerald-50 rounded-3xl border border-emerald-100 p-5 flex items-center gap-4" id="lesson-bento">
          <div className="w-12 h-12 bg-emerald-600 text-white rounded-xl flex items-center justify-center shrink-0">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h5 className="font-bold text-xs text-emerald-950">Module: Lateral Reading</h5>
            <p className="text-[11px] text-emerald-800 leading-normal font-light">Don't just read the page. See what independent websites say about it.</p>
          </div>
        </div>

      </div>

    </div>
  );
}
