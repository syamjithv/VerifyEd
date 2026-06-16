import React from "react";
import { 
  Compass, BookOpen, Scale, Radio, Newspaper, MessageCircleWarning
} from "lucide-react";

export function LearnGuide() {
  const SIFT_STEPS = [
    {
      letter: "S",
      title: "STOP",
      color: "bg-rose-500 text-white",
      desc: "Before you click share, retweet, or forward: pause. Notice your feelings—if a message makes you incredibly angry, anxious, or overjoyed, it was likely designed to trigger that exact response to bypass your rational defenses."
    },
    {
      letter: "I",
      title: "Investigate the Source",
      color: "bg-amber-500 text-white",
      desc: "Check who published the claim. Is it a peer-reviewed research body, a popular satire channel, or a brand-new account with zero biography? Apply 'lateral reading'—open a separate tab and search for the publisher's history before trusting them."
    },
    {
      letter: "F",
      title: "Find Better Coverage",
      color: "bg-blue-500 text-white",
      desc: "Has anyone else confirmed this story? Search for the headline keywords on reputable journalism outlets or independent fact-checking databases. If a claim is only published by a single random forum, it's highly suspect."
    },
    {
      letter: "T",
      title: "Trace Claims & Media Back",
      color: "bg-emerald-500 text-white",
      desc: "Trace claims, quotes, and visuals to their actual source. Often, viral posts will lift true quotes from 8 years ago and present them as happening today, or crop images to remove key context. Check the original transcript."
    }
  ];

  const BIAS_TYPES = [
    {
      name: "Clickbait & Headline Sensationalism",
      desc: "Exaggerated titles built with massive exclamation points or leading hooks ('You won't believe what happened next!') to grab your clicks, or earn ad revenue, regardless of real factual accuracy."
    },
    {
      name: "Fear Appeals & Alarmism",
      desc: "Using alarming scenarios, catastrophe warnings, or aggressive threats to trigger your fear center. It pushes readers to act impulsively and share content rapidly without double-checking statements."
    },
    {
      name: "One-Sided Narratives & Selection Bias",
      desc: "Providing only one perspective while completely omitting obvious, necessary counterweights. It makes complex controversial debates look simple, single-issue, and uniform."
    },
    {
      name: "Emotional Language & Buzzword Loading",
      desc: "Peppering plain reports with highly charged adjective modifiers ('disastrous decision', 'heroic savior', 'shameful cover-up') to paint a moral judgment on facts."
    }
  ];

  return (
    <div className="space-y-12 max-w-4xl mx-auto" id="learn-guide-container">
      
      {/* Editorial Title banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-mono font-bold uppercase tracking-wider">
          <BookOpen className="h-3.5 w-3.5" />
          The Student Fact-Checking Handbook
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          How to Think, Not What to Think
        </h2>
        <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto font-light">
          We don't need blacklists. We need smarter students. Learn the habits used by world-class journalists to navigate an era of endless feeds.
        </p>
      </div>

      {/* SIFT Framework Cards */}
      <div className="bg-white rounded-3xl border border-slate-150 p-6 sm:p-8" id="sift-matrix shadow-xs">
        <h3 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2 mb-6">
          <Compass className="h-5.5 w-5.5 text-blue-600" />
          The SIFT Framework
        </h3>
        
        <div className="grid gap-6">
          {SIFT_STEPS.map((step, idx) => (
            <div key={idx} className="flex gap-4 sm:gap-6 items-start" id={`sift-step-${idx}`}>
              <div className={`${step.color} w-10 sm:w-12 h-10 sm:h-12 shrink-0 rounded-xl flex items-center justify-center font-display text-xl sm:text-2xl font-black shadow-md`}>
                {step.letter}
              </div>
              <div className="space-y-1.5 pt-1">
                <h4 className="font-display font-black text-slate-800 text-base sm:text-lg">
                  {step.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bias Catalogue */}
      <div className="grid sm:grid-cols-2 gap-8">
        
        {/* Left Grid Panel: Bias Taxonomy */}
        <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xs" id="bias-dictionary-panel">
          <h3 className="font-display text-lg font-bold text-slate-900 mb-5 flex items-center gap-2 pb-3 border-b border-slate-100">
            <Scale className="h-5 w-5 text-indigo-500" />
            Spotting Common Bias Spin
          </h3>
          <div className="space-y-5">
            {BIAS_TYPES.map((bias, idx) => (
              <div key={idx} className="space-y-1" id={`bias-lexicon-${idx}`}>
                <h4 className="text-xs sm:text-sm font-bold text-slate-850 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  {bias.name}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-light ml-3">
                  {bias.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Grid Panel: Safe Habits checklist */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden" id="habits-panel">
          <div className="absolute top-0 right-0 opacity-5 pointer-events-none translate-x-12 -translate-y-12">
            <Radio className="h-64 w-64" />
          </div>

          <div className="space-y-4 relative z-10">
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Newspaper className="h-5 w-5 text-emerald-400" />
              Three Gold Habits for Feeds
            </h3>
            
            <ul className="space-y-4 text-xs font-light tracking-wide text-slate-300">
              <li className="flex gap-2 items-start leading-relaxed">
                <span className="text-emerald-400 font-bold font-mono">01.</span>
                <span>
                  <strong>Read laterally first:</strong> When you see a shocking story, don't read the article, read *about* the outlet that published the article.
                </span>
              </li>
              <li className="flex gap-2 items-start leading-relaxed">
                <span className="text-emerald-400 font-bold font-mono">02.</span>
                <span>
                  <strong>Reverse image search:</strong> Right-click shocking photos. Often, viral claims utilize stock photos or completely unrelated conflicts.
                </span>
              </li>
              <li className="flex gap-2 items-start leading-relaxed">
                <span className="text-emerald-400 font-bold font-mono">03.</span>
                <span>
                  <strong>Verify before sharing:</strong> Forwarding a message takes 1 second, but cleansing false alarm takes weeks. Protect your online identity.
                </span>
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-slate-800 text-slate-400 text-[10px] mt-6 flex gap-2 items-center">
            <MessageCircleWarning className="h-4 w-4 text-amber-500 shrink-0" />
            <span>"The goal is not to prove you are always right, but to question our immediate emotional reactions."</span>
          </div>
        </div>

      </div>

    </div>
  );
}
