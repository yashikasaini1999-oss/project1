"use client";

import { useEffect } from "react";
import { Student } from "@/types/student";

interface StudentDetailPanelProps {
  student: Student;
  onClose: () => void;
}

function SubjectRow({ name, obtained, total }: { name: string; obtained: number; total: number }) {
  const pct = total > 0 ? (obtained / total) * 100 : 0;
  const getBarColor = (p: number) => {
    if (p >= 80) return "from-emerald-500 to-emerald-400";
    if (p >= 60) return "from-blue-500 to-blue-400";
    if (p >= 40) return "from-yellow-500 to-yellow-400";
    return "from-red-500 to-red-400";
  };

  return (
    <div className="flex items-center gap-4 py-2.5">
      <span className="text-sm text-foreground w-32 shrink-0 truncate">{name}</span>
      <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${getBarColor(pct)} transition-all duration-700`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-sm font-mono text-muted w-20 text-right shrink-0">
        {obtained}/{total}
      </span>
      <span className="text-sm font-mono font-medium text-foreground w-14 text-right shrink-0">
        {pct.toFixed(0)}%
      </span>
    </div>
  );
}

export default function StudentDetailPanel({ student, onClose }: StudentDetailPanelProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const gradeColor: Record<string, string> = {
    "A+": "from-emerald-500 to-emerald-400",
    A: "from-green-500 to-green-400",
    "B+": "from-blue-500 to-blue-400",
    B: "from-sky-500 to-sky-400",
    C: "from-yellow-500 to-yellow-400",
    D: "from-orange-500 to-orange-400",
    F: "from-red-500 to-red-400",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      <div className="absolute inset-0 bg-overlay backdrop-blur-sm animate-fade-in" onClick={onClose} />

      <div className="relative w-full max-w-md h-full bg-card border-l border-border shadow-2xl shadow-black/50 animate-slide-down overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-card/90 backdrop-blur-xl border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Student Details</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-border/50 transition-all cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="px-6 py-6 space-y-6">
          {/* Profile */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-primary/20">
              {student.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">{student.name}</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-muted">Roll #{student.rollNumber}</span>
                <span className="text-xs text-muted">•</span>
                <span className="text-xs text-muted">{student.className}</span>
              </div>
            </div>
          </div>

          {/* Grade card */}
          <div className={`bg-gradient-to-br ${gradeColor[student.grade] || "from-gray-500 to-gray-400"} rounded-2xl p-5 text-white`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/70 font-medium">Overall Percentage</p>
                <p className="text-3xl font-bold mt-1">{student.percentage}%</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-white/70 font-medium">Grade</p>
                <p className="text-4xl font-black mt-1">{student.grade}</p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-white/20 flex justify-between text-sm">
              <span className="text-white/80">
                Total: <span className="font-bold text-white">{student.totalMarksObtained}</span>/{student.totalMaxMarks}
              </span>
              <span className="text-white/80">
                Subjects: <span className="font-bold text-white">{student.subjects.length}</span>
              </span>
            </div>
          </div>

          {/* Subject breakdown */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">Subject-wise Breakdown</h4>
            <div className="bg-input-bg/50 border border-border/50 rounded-xl p-4 divide-y divide-border/30">
              {student.subjects.map((subject) => (
                <SubjectRow
                  key={subject.name}
                  name={subject.name}
                  obtained={subject.marksObtained}
                  total={subject.totalMarks}
                />
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-input-bg/50 border border-border/50 rounded-xl p-3 text-center">
              <p className="text-xs text-muted">Highest</p>
              <p className="text-lg font-bold text-success mt-0.5">
                {Math.max(...student.subjects.map((s) => s.marksObtained))}
              </p>
              <p className="text-[10px] text-muted">
                {student.subjects.reduce((a, b) => (a.marksObtained > b.marksObtained ? a : b)).name}
              </p>
            </div>
            <div className="bg-input-bg/50 border border-border/50 rounded-xl p-3 text-center">
              <p className="text-xs text-muted">Lowest</p>
              <p className="text-lg font-bold text-danger mt-0.5">
                {Math.min(...student.subjects.map((s) => s.marksObtained))}
              </p>
              <p className="text-[10px] text-muted">
                {student.subjects.reduce((a, b) => (a.marksObtained < b.marksObtained ? a : b)).name}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
