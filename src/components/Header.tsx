import React from "react";
import { GraduationCap, ShieldAlert, BookOpen, History, BarChart2, Flame } from "lucide-react";

interface HeaderProps {
  activeTab: "analyze" | "learn" | "history";
  setActiveTab: (tab: "analyze" | "learn" | "history") => void;
  savedCount: number;
}

export function Header({ activeTab, setActiveTab, savedCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-xs" id="verifyed-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Logo and Brand */}
        <div 
          onClick={() => setActiveTab("analyze")} 
          className="flex items-center space-x-3 cursor-pointer group"
          id="header-logo"
        >
          <div className="bg-indigo-600 text-white p-2.5 rounded-xl shadow-md group-hover:bg-indigo-700 transition-colors">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-black tracking-tight text-slate-900 flex items-center gap-1.5">
              Verify<span className="text-indigo-600">Ed</span>
              <span className="text-[10px] font-mono select-none px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100 font-bold">
                Student
              </span>
            </h1>
            <p className="text-xs text-slate-500 font-medium hidden sm:block">Building digital critical thinkers</p>
          </div>
        </div>

        {/* Global Navigation */}
        <nav className="flex space-x-1 sm:space-x-2 bg-slate-100 p-1 rounded-xl" id="header-nav">
          <button
            id="nav-btn-analyze"
            onClick={() => setActiveTab("analyze")}
            className={`flex items-center space-x-2 text-xs sm:text-sm font-bold px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === "analyze"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
            }`}
          >
            <BarChart2 className="h-4 w-4 text-indigo-600" />
            <span>Analyzer</span>
          </button>

          <button
            id="nav-btn-learn"
            onClick={() => setActiveTab("learn")}
            className={`flex items-center space-x-2 text-xs sm:text-sm font-bold px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === "learn"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
            }`}
          >
            <BookOpen className="h-4 w-4 text-indigo-500" />
            <span>Learning Hub</span>
          </button>

          <button
            id="nav-btn-history"
            onClick={() => setActiveTab("history")}
            className={`flex items-center space-x-2 text-xs sm:text-sm font-bold px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
              activeTab === "history"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
            }`}
          >
            <History className="h-4 w-4 text-emerald-500" />
            <span>Saved Logs</span>
            {savedCount > 0 ? (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white animate-pulse">
                {savedCount}
              </span>
            ) : null}
          </button>
        </nav>

        {/* User Stats & Profile Avatar Bento bits */}
        <div className="flex items-center gap-3" id="header-profile-bento">
          <div className="text-right hidden md:block">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">Classroom streak</div>
            <div className="text-sm font-extrabold text-orange-500 flex items-center justify-end gap-0.5">
              <Flame className="h-4 w-4 fill-orange-500" />
              <span>12 Days</span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-full bg-slate-200 border-2 border-white shadow-xs overflow-hidden flex items-center justify-center text-indigo-600 text-xs font-black bg-indigo-50/80">
            JD
          </div>
        </div>
      </div>
    </header>
  );
}
