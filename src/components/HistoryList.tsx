import React from "react";
import { History, Trash2, Calendar, FileText, CheckCircle2, ChevronRight, BookOpen, AlertTriangle } from "lucide-react";
import { SavedAnalysis } from "../types";

interface HistoryListProps {
  history: SavedAnalysis[];
  onSelect: (item: SavedAnalysis) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export function HistoryList({ history, onSelect, onDelete, onClearAll }: HistoryListProps) {
  
  if (history.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-slate-150 p-12 text-center max-w-2xl mx-auto space-y-4" id="history-empty">
        <div className="mx-auto w-14 h-14 bg-slate-100/80 rounded-2xl flex items-center justify-center text-slate-400">
          <History className="h-7 w-7" />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-slate-800">Your Private History is Empty</h3>
          <p className="text-sm text-slate-500 mt-1 font-light max-w-sm mx-auto leading-relaxed">
            Whenever you verify and deconstruct a piece of digital media, your results and worksheets will be safely cached here.
          </p>
        </div>
      </div>
    );
  }

  // Get dynamic coloring of credibility classification badges
  const getBadgeStyles = (classification: string) => {
    switch (classification) {
      case "Likely True":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "Misleading":
        return "bg-amber-50 text-amber-800 border-amber-200";
      case "Likely False":
        return "bg-rose-50 text-rose-800 border-rose-200";
      default:
        return "bg-sky-50 text-sky-800 border-sky-100";
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto" id="history-list-container">
      
      {/* Title Bar */}
      <div className="flex justify-between items-center pb-5 border-b border-slate-200">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <History className="h-6 w-6 text-emerald-500" />
            Your Private Analysis Log
          </h2>
          <p className="text-xs text-slate-500 font-light mt-0.5">
            Logs are saved purely inside this browser's local sandbox
          </p>
        </div>

        <button
          id="clear-all-history-btn"
          onClick={onClearAll}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border border-rose-100 hover:border-rose-200 bg-rose-50 text-rose-700 text-xs font-semibold cursor-pointer transition-colors"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Clear All Log</span>
        </button>
      </div>

      {/* History Grid */}
      <div className="grid gap-4" id="history-rows">
        {history.map((item) => (
          <div
            key={item.id}
            id={`history-row-${item.id}`}
            className="group flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-xs transition-all text-left gap-4"
          >
            {/* Clickable section details */}
            <div 
              onClick={() => onSelect(item)}
              className="flex-1 cursor-pointer space-y-2.5 min-w-0"
              id={`history-detail-click-${item.id}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getBadgeStyles(item.result.credibility_assessment.classification)}`}>
                  {item.result.credibility_assessment.classification}
                </span>

                <span className="flex items-center gap-1 text-[10px] text-slate-450 font-mono">
                  <Calendar className="h-3 w-3" />
                  {new Date(item.timestamp).toLocaleString(undefined, { 
                    month: 'short', 
                    day: 'numeric', 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-light line-clamp-2 italic pr-4">
                  "{item.text}"
                </p>
                <div className="text-[10px] font-mono text-blue-600 flex items-center gap-1">
                  <BookOpen className="h-3 w-3" />
                  <span>Has workbook drafts • Click to load entire workbook</span>
                </div>
              </div>
            </div>

            {/* Trailing row controls */}
            <div className="flex items-center justify-between sm:justify-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
              <button
                onClick={() => onSelect(item)}
                className="flex items-center space-x-0.5 text-xs font-semibold text-blue-650 hover:text-blue-800 transition-colors cursor-pointer sm:border-0 bg-blue-50/50 sm:bg-transparent px-3 py-1.5 sm:p-0 rounded-lg"
              >
                <span>Deconstruct</span>
                <ChevronRight className="h-4 w-4" />
              </button>

              <button
                id={`delete-history-btn-${item.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(item.id);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                title="Remove item"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
