import { NextRequest, NextResponse } from "next/server";
import { getStudentById, updateStudent, deleteStudent } from "@/lib/store";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const student = getStudentById(id);
  if (!student) {
    return NextResponse.json({ error: "Student not found." }, { status: 404 });
  }
  return NextResponse.json({ student });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, rollNumber, className, subjects } = body;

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

    const updated = updateStudent(id, { name, rollNumber, className, subjects });
    if (!updated) {
      return NextResponse.json({ error: "Student not found." }, { status: 404 });
    }
    return NextResponse.json({ student: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const success = deleteStudent(id);
  if (!success) {
    return NextResponse.json({ error: "Student not found." }, { status: 404 });
  }
  return NextResponse.json({ message: "Student deleted successfully." });
}
