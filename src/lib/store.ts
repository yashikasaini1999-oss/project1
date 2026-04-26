import { Student, Subject } from "@/types/student";

// In-memory store for students
let students: Student[] = [
  createStudent({
    name: "Aarav Sharma",
    rollNumber: "001",
    className: "10th - A",
    subjects: [
      { name: "Mathematics", marksObtained: 92, totalMarks: 100 },
      { name: "Science", marksObtained: 88, totalMarks: 100 },
      { name: "English", marksObtained: 76, totalMarks: 100 },
      { name: "Hindi", marksObtained: 85, totalMarks: 100 },
      { name: "Social Science", marksObtained: 90, totalMarks: 100 },
    ],
  }),
  createStudent({
    name: "Priya Patel",
    rollNumber: "002",
    className: "10th - A",
    subjects: [
      { name: "Mathematics", marksObtained: 78, totalMarks: 100 },
      { name: "Science", marksObtained: 82, totalMarks: 100 },
      { name: "English", marksObtained: 91, totalMarks: 100 },
      { name: "Hindi", marksObtained: 88, totalMarks: 100 },
      { name: "Social Science", marksObtained: 74, totalMarks: 100 },
    ],
  }),
  createStudent({
    name: "Rohan Gupta",
    rollNumber: "003",
    className: "10th - A",
    subjects: [
      { name: "Mathematics", marksObtained: 55, totalMarks: 100 },
      { name: "Science", marksObtained: 62, totalMarks: 100 },
      { name: "English", marksObtained: 70, totalMarks: 100 },
      { name: "Hindi", marksObtained: 58, totalMarks: 100 },
      { name: "Social Science", marksObtained: 65, totalMarks: 100 },
    ],
  }),
  createStudent({
    name: "Ananya Singh",
    rollNumber: "004",
    className: "10th - A",
    subjects: [
      { name: "Mathematics", marksObtained: 95, totalMarks: 100 },
      { name: "Science", marksObtained: 97, totalMarks: 100 },
      { name: "English", marksObtained: 93, totalMarks: 100 },
      { name: "Hindi", marksObtained: 91, totalMarks: 100 },
      { name: "Social Science", marksObtained: 96, totalMarks: 100 },
    ],
  }),
  createStudent({
    name: "Vikram Reddy",
    rollNumber: "005",
    className: "10th - A",
    subjects: [
      { name: "Mathematics", marksObtained: 42, totalMarks: 100 },
      { name: "Science", marksObtained: 38, totalMarks: 100 },
      { name: "English", marksObtained: 55, totalMarks: 100 },
      { name: "Hindi", marksObtained: 48, totalMarks: 100 },
      { name: "Social Science", marksObtained: 50, totalMarks: 100 },
    ],
  }),
  createStudent({
    name: "Meera Joshi",
    rollNumber: "006",
    className: "10th - A",
    subjects: [
      { name: "Mathematics", marksObtained: 85, totalMarks: 100 },
      { name: "Science", marksObtained: 79, totalMarks: 100 },
      { name: "English", marksObtained: 88, totalMarks: 100 },
      { name: "Hindi", marksObtained: 92, totalMarks: 100 },
      { name: "Social Science", marksObtained: 81, totalMarks: 100 },
    ],
  }),
];

function calculateGrade(percentage: number): string {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B+";
  if (percentage >= 60) return "B";
  if (percentage >= 50) return "C";
  if (percentage >= 40) return "D";
  return "F";
}

function calculateStudentStats(subjects: Subject[]) {
  const totalMarksObtained = subjects.reduce((sum, s) => sum + s.marksObtained, 0);
  const totalMaxMarks = subjects.reduce((sum, s) => sum + s.totalMarks, 0);
  const percentage = totalMaxMarks > 0 ? parseFloat(((totalMarksObtained / totalMaxMarks) * 100).toFixed(2)) : 0;
  const grade = calculateGrade(percentage);
  return { totalMarksObtained, totalMaxMarks, percentage, grade };
}

function createStudent(data: {
  name: string;
  rollNumber: string;
  className: string;
  subjects: Subject[];
}): Student {
  const stats = calculateStudentStats(data.subjects);
  return {
    id: crypto.randomUUID(),
    name: data.name,
    rollNumber: data.rollNumber,
    className: data.className,
    subjects: data.subjects,
    ...stats,
  };
}

export function getAllStudents(): Student[] {
  return [...students];
}

export function getStudentById(id: string): Student | undefined {
  return students.find((s) => s.id === id);
}

export function addStudent(data: {
  name: string;
  rollNumber: string;
  className: string;
  subjects: Subject[];
}): Student {
  const student = createStudent(data);
  students.push(student);
  return student;
}

export function updateStudent(
  id: string,
  data: {
    name: string;
    rollNumber: string;
    className: string;
    subjects: Subject[];
  }
): Student | null {
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) return null;

  const stats = calculateStudentStats(data.subjects);
  students[index] = {
    ...students[index],
    name: data.name,
    rollNumber: data.rollNumber,
    className: data.className,
    subjects: data.subjects,
    ...stats,
  };
  return students[index];
}

export function deleteStudent(id: string): boolean {
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) return false;
  students.splice(index, 1);
  return true;
}
