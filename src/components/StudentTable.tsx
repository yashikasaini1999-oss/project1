"use client";

import { Student } from "@/types/student";

interface StudentTableProps {
  students: Student[];
  loading: boolean;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
  onSelect: (student: Student) => void;
}

function GradeBadge({ grade }: { grade: string }) {
  const colors: Record<string, string> = {
    "A+": "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",
    A: "bg-green-500/15 text-green-400 border border-green-500/20",
    "B+": "bg-blue-500/15 text-blue-400 border border-blue-500/20",
    B: "bg-sky-500/15 text-sky-400 border border-sky-500/20",
    C: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20",
    D: "bg-orange-500/15 text-orange-400 border border-orange-500/20",
    F: "bg-red-500/15 text-red-400 border border-red-500/20",
  };

  return (
    <span className={`grade-badge ${colors[grade] || "bg-gray-500/15 text-gray-400"}`}>
      {grade}
    </span>
  );
}

function ProgressBar({ percentage }: { percentage: number }) {
  const getColor = (pct: number) => {
    if (pct >= 80) return "bg-gradient-to-r from-emerald-500 to-emerald-400";
    if (pct >= 60) return "bg-gradient-to-r from-blue-500 to-blue-400";
    if (pct >= 40) return "bg-gradient-to-r from-yellow-500 to-yellow-400";
    return "bg-gradient-to-r from-red-500 to-red-400";
  };

  return (
    <div className="flex items-center gap-2.5">
      <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${getColor(percentage)} transition-all duration-700 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-xs font-mono font-medium text-foreground w-12 text-right">{percentage}%</span>
    </div>
  );
}

function SkeletonRow() {
  return (
    <tr className="border-b border-border/50">
      {[...Array(7)].map((_, i) => (
        <td key={i} className="px-4 py-4">
          <div className="h-4 bg-border rounded-md animate-pulse" style={{ width: `${60 + Math.random() * 30}%` }} />
        </td>
      ))}
    </tr>
  );
}

export default function StudentTable({ students, loading, onEdit, onDelete, onSelect }: StudentTableProps) {
  if (loading) {
    return (
      <div className="bg-card border border-border rounded-2xl overflow-hidden animate-fade-in">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-table-header border-b border-border">
                <th className="px-4 py-3 text-left text-[11px] font-semibold text-muted uppercase tracking-wider">Roll No</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold text-muted uppercase tracking-wider">Student Name</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold text-muted uppercase tracking-wider">Class</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold text-muted uppercase tracking-wider">Marks</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold text-muted uppercase tracking-wider">Progress</th>
                <th className="px-4 py-3 text-left text-[11px] font-semibold text-muted uppercase tracking-wider">Grade</th>
                <th className="px-4 py-3 text-right text-[11px] font-semibold text-muted uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[...Array(4)].map((_, i) => (
                <SkeletonRow key={i} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="bg-card border border-border rounded-2xl p-16 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-primary-glow flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1">No Students Found</h3>
        <p className="text-sm text-muted">Add your first student to get started with grade management.</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden animate-fade-in">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-table-header border-b border-border">
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-muted uppercase tracking-wider">Roll No</th>
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-muted uppercase tracking-wider">Student Name</th>
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-muted uppercase tracking-wider">Class</th>
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-muted uppercase tracking-wider">Marks</th>
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-muted uppercase tracking-wider min-w-[180px]">Progress</th>
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-muted uppercase tracking-wider">Grade</th>
              <th className="px-4 py-3 text-right text-[11px] font-semibold text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr
                key={student.id}
                onClick={() => onSelect(student)}
                className="border-b border-border/50 last:border-b-0 hover:bg-table-row-hover transition-colors duration-200 cursor-pointer group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <td className="px-4 py-3.5">
                  <span className="text-sm font-mono text-muted">{student.rollNumber}</span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/80 to-purple-500/80 flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {student.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-foreground group-hover:text-primary-hover transition-colors">
                      {student.name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <span className="text-sm text-muted">{student.className}</span>
                </td>
                <td className="px-4 py-3.5">
                  <span className="text-sm text-foreground font-medium">
                    {student.totalMarksObtained}
                  </span>
                  <span className="text-sm text-muted">/{student.totalMaxMarks}</span>
                </td>
                <td className="px-4 py-3.5">
                  <ProgressBar percentage={student.percentage} />
                </td>
                <td className="px-4 py-3.5">
                  <GradeBadge grade={student.grade} />
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(student);
                      }}
                      className="p-2 rounded-lg text-muted hover:text-primary-hover hover:bg-primary-glow transition-all cursor-pointer"
                      title="Edit student"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(student);
                      }}
                      className="p-2 rounded-lg text-muted hover:text-danger-hover hover:bg-danger-bg transition-all cursor-pointer"
                      title="Delete student"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
