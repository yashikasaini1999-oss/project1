"use client";

import { Student } from "@/types/student";

interface StatsCardsProps {
  students: Student[];
}

export default function StatsCards({ students }: StatsCardsProps) {
  const totalStudents = students.length;
  const averagePercentage =
    totalStudents > 0
      ? (students.reduce((sum, s) => sum + s.percentage, 0) / totalStudents).toFixed(1)
      : "0.0";
  const topPerformer = students.length > 0 ? students.reduce((a, b) => (a.percentage > b.percentage ? a : b)) : null;
  const passCount = students.filter((s) => s.percentage >= 40).length;
  const passRate = totalStudents > 0 ? ((passCount / totalStudents) * 100).toFixed(0) : "0";

  const stats = [
    {
      label: "Total Students",
      value: totalStudents,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: "text-primary",
      bgColor: "bg-primary-glow",
    },
    {
      label: "Class Average",
      value: `${averagePercentage}%`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      color: "text-warning",
      bgColor: "bg-warning-bg",
    },
    {
      label: "Top Performer",
      value: topPerformer ? topPerformer.name.split(" ")[0] : "—",
      subtitle: topPerformer ? `${topPerformer.percentage}%` : undefined,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
      color: "text-success",
      bgColor: "bg-success-bg",
    },
    {
      label: "Pass Rate",
      value: `${passRate}%`,
      subtitle: `${passCount}/${totalStudents} passed`,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: "text-primary-hover",
      bgColor: "bg-primary-glow",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-card border border-border rounded-2xl p-5 hover:border-border-hover transition-all duration-300 group"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-muted uppercase tracking-wider">{stat.label}</span>
            <div className={`w-9 h-9 rounded-xl ${stat.bgColor} ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
              {stat.icon}
            </div>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-2xl font-bold text-foreground">{stat.value}</span>
            {stat.subtitle && <span className="text-xs text-muted mb-1">{stat.subtitle}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}
