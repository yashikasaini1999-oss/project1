export interface Subject {
  name: string;
  marksObtained: number;
  totalMarks: number;
}

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  className: string;
  subjects: Subject[];
  totalMarksObtained: number;
  totalMaxMarks: number;
  percentage: number;
  grade: string;
}

export interface CreateStudentPayload {
  name: string;
  rollNumber: string;
  className: string;
  subjects: Subject[];
}

export type UpdateStudentPayload = CreateStudentPayload;
