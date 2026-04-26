"use client";

import { useState, useEffect } from "react";
import { Student, Subject } from "@/types/student";

interface StudentModalProps {
  student?: Student;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    rollNumber: string;
    className: string;
    subjects: Subject[];
  }) => void;
}

const DEFAULT_SUBJECTS: Subject[] = [
  { name: "Mathematics", marksObtained: 0, totalMarks: 100 },
  { name: "Science", marksObtained: 0, totalMarks: 100 },
  { name: "English", marksObtained: 0, totalMarks: 100 },
  { name: "Hindi", marksObtained: 0, totalMarks: 100 },
  { name: "Social Science", marksObtained: 0, totalMarks: 100 },
];

export default function StudentModal({ student, onClose, onSubmit }: StudentModalProps) {
  const isEditing = !!student;

  const [name, setName] = useState(student?.name || "");
  const [rollNumber, setRollNumber] = useState(student?.rollNumber || "");
  const [className, setClassName] = useState(student?.className || "");
  const [subjects, setSubjects] = useState<Subject[]>(
    student?.subjects || DEFAULT_SUBJECTS.map((s) => ({ ...s }))
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  // Trap focus and close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Student name is required.";
    if (!rollNumber.trim()) newErrors.rollNumber = "Roll number is required.";
    if (!className.trim()) newErrors.className = "Class is required.";

    subjects.forEach((s, i) => {
      if (!s.name.trim()) newErrors[`subject-${i}-name`] = "Subject name is required.";
      if (s.marksObtained < 0) newErrors[`subject-${i}-marks`] = "Cannot be negative.";
      if (s.marksObtained > s.totalMarks)
        newErrors[`subject-${i}-marks`] = `Cannot exceed ${s.totalMarks}.`;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    await onSubmit({ name: name.trim(), rollNumber: rollNumber.trim(), className: className.trim(), subjects });
    setSubmitting(false);
  };

  const updateSubject = (index: number, field: keyof Subject, value: string | number) => {
    const updated = [...subjects];
    if (field === "marksObtained" || field === "totalMarks") {
      updated[index] = { ...updated[index], [field]: Number(value) || 0 };
    } else {
      updated[index] = { ...updated[index], [field]: value };
    }
    setSubjects(updated);
  };

  const addSubject = () => {
    setSubjects([...subjects, { name: "", marksObtained: 0, totalMarks: 100 }]);
  };

  const removeSubject = (index: number) => {
    if (subjects.length <= 1) return;
    setSubjects(subjects.filter((_, i) => i !== index));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-overlay backdrop-blur-sm animate-fade-in" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl shadow-black/50 animate-slide-up max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border shrink-0">
          <div>
            <h2 className="text-lg font-bold text-foreground">
              {isEditing ? "Edit Student" : "Add New Student"}
            </h2>
            <p className="text-xs text-muted mt-0.5">
              {isEditing ? "Update student information and marks" : "Enter student details and subject marks"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-border/50 transition-all cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 overflow-y-auto flex-1">
          {/* Student Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Student Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className={`w-full bg-input-bg border ${errors.name ? "border-danger" : "border-border"} rounded-xl px-3 py-2.5 text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all`}
              />
              {errors.name && <p className="text-xs text-danger mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Roll Number</label>
              <input
                type="text"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="e.g. 001"
                className={`w-full bg-input-bg border ${errors.rollNumber ? "border-danger" : "border-border"} rounded-xl px-3 py-2.5 text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all`}
              />
              {errors.rollNumber && <p className="text-xs text-danger mt-1">{errors.rollNumber}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Class</label>
              <input
                type="text"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="e.g. 10th - A"
                className={`w-full bg-input-bg border ${errors.className ? "border-danger" : "border-border"} rounded-xl px-3 py-2.5 text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all`}
              />
              {errors.className && <p className="text-xs text-danger mt-1">{errors.className}</p>}
            </div>
          </div>

          {/* Subjects */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Subject Marks</h3>
                <p className="text-xs text-muted mt-0.5">Enter marks obtained in each subject</p>
              </div>
              <button
                type="button"
                onClick={addSubject}
                className="text-xs font-medium text-primary hover:text-primary-hover flex items-center gap-1 transition-colors cursor-pointer"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Subject
              </button>
            </div>

            <div className="space-y-3">
              {subjects.map((subject, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-input-bg/50 border border-border/50 rounded-xl p-3 group hover:border-border transition-all"
                >
                  <div className="flex-1 min-w-0">
                    <input
                      type="text"
                      value={subject.name}
                      onChange={(e) => updateSubject(index, "name", e.target.value)}
                      placeholder="Subject name"
                      className={`w-full bg-transparent text-sm text-foreground placeholder:text-muted/50 focus:outline-none ${
                        errors[`subject-${index}-name`] ? "text-danger" : ""
                      }`}
                    />
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <input
                      type="number"
                      value={subject.marksObtained}
                      onChange={(e) => updateSubject(index, "marksObtained", e.target.value)}
                      min={0}
                      max={subject.totalMarks}
                      className={`w-16 bg-input-bg border ${
                        errors[`subject-${index}-marks`] ? "border-danger" : "border-border"
                      } rounded-lg px-2 py-1.5 text-sm text-center text-foreground focus:outline-none focus:border-primary transition-all`}
                    />
                    <span className="text-muted text-sm">/</span>
                    <input
                      type="number"
                      value={subject.totalMarks}
                      onChange={(e) => updateSubject(index, "totalMarks", e.target.value)}
                      min={1}
                      className="w-16 bg-input-bg border border-border rounded-lg px-2 py-1.5 text-sm text-center text-foreground focus:outline-none focus:border-primary transition-all"
                    />
                    {subjects.length > 1 && (
                      <button
                        onClick={() => removeSubject(index)}
                        className="p-1.5 rounded-lg text-muted hover:text-danger hover:bg-danger-bg transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-muted hover:text-foreground hover:bg-border/50 transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-gradient-start to-gradient-end hover:shadow-lg hover:shadow-primary/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-95"
          >
            {submitting ? (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Saving...
              </span>
            ) : isEditing ? (
              "Update Student"
            ) : (
              "Add Student"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
