import { NextRequest, NextResponse } from "next/server";
import { getAllStudents, addStudent } from "@/lib/store";

export async function GET() {
  const students = getAllStudents();
  return NextResponse.json({ students });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, rollNumber, className, subjects } = body;

    // Validation
    if (!name || !rollNumber || !className || !subjects || !Array.isArray(subjects) || subjects.length === 0) {
      return NextResponse.json(
        { error: "All fields are required: name, rollNumber, className, and at least one subject." },
        { status: 400 }
      );
    }

    for (const subject of subjects) {
      if (!subject.name || subject.marksObtained === undefined || subject.totalMarks === undefined) {
        return NextResponse.json(
          { error: "Each subject must have name, marksObtained, and totalMarks." },
          { status: 400 }
        );
      }
      if (subject.marksObtained < 0 || subject.marksObtained > subject.totalMarks) {
        return NextResponse.json(
          { error: `Marks obtained for ${subject.name} must be between 0 and ${subject.totalMarks}.` },
          { status: 400 }
        );
      }
    }

    const student = addStudent({ name, rollNumber, className, subjects });
    return NextResponse.json({ student }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
}
