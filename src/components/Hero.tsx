import React from "react";
import { Shield, Sparkles, BookOpen, AlertTriangle, ArrowRight, CheckCircle2 } from "lucide-react";

interface HeroProps {
  onStartClick: () => void;
}

export function Hero({ onStartClick }: HeroProps) {
  const highlights = [
    {
      icon: <Sparkles className="h-5 w-5 text-indigo-600" />,
      title: "Educational Power",
      description: "Learn to spot digital persuasion. We demystify clickbait, scare tactics, and emotional claims so you see how content operates."
    },
    {
      icon: <BookOpen className="h-5 w-5 text-indigo-550" />,
      title: "Critical Inquiry Coaching",
      description: "Instead of just saying 'True' or 'False', we guide you with key critical questions to challenge statements like a real journalist."
    },
    {
      icon: <Shield className="h-5 w-5 text-emerald-500" />,
      title: "Responsible Citizenship",
      description: "Empower yourself to share credible sources. Build confidence and safe digital habits before hitting that forward button."
    }
  ];

  return (
    <div className="relative py-12 md:py-16 overflow-hidden bg-white/40" id="verifyed-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-4xl mx-auto">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs sm:text-sm font-bold mb-6 tracking-wide uppercase font-mono" id="hero-tagline-badge">
            <CheckCircle2 className="h-4 w-4" />
            Verify before you amplify
          </div>

          {/* Heading */}
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-none mb-6" id="hero-title">
            Verify before you <span className="text-indigo-600">amplify.</span>
          </h2>

          {/* Mission Explanation */}
          <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto mb-8 font-light leading-relaxed" id="hero-subtitle">
            VerifyEd is a classroom-ready media literacy assistant. Paste any news claim, social message, or viral post to analyze bias structures, understand manipulation tactics, and learn the right questions to investigate before you share.
          </p>

          {/* Action Button */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
            <button
              id="hero-cta-button"
              onClick={onStartClick}
              className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-indigo-200 hover:-translate-y-0.5 transition-all cursor-pointer text-sm sm:text-base"
            >
              <span>Get Started</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <div className="text-slate-400 text-xs font-mono">
              ★ Active student workspaces: <span className="text-slate-600 font-semibold font-sans">15,000+ globally</span>
            </div>
          </div>
        </div>

        {/* Feature Grid / Highlights */}
        <div className="grid md:grid-cols-3 gap-6 mt-4" id="hero-features">
          {highlights.map((h, i) => (
            <div 
              key={i} 
              className="bg-white/95 p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs bento-card-lift"
            >
              <div className="bg-slate-50 w-11 h-11 flex items-center justify-center rounded-xl mb-5">
                {h.icon}
              </div>
              <h3 className="font-display text-lg font-bold text-slate-800 mb-3 hover:text-indigo-600 transition-colors">
                {h.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">{h.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
