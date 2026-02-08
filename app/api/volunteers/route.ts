import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB, generateId } from "@/lib/db";
import type { Volunteer } from "@/lib/types";

export async function GET() {
  try {
    const db = await readDB();
    return NextResponse.json({ data: db.volunteers, total: db.volunteers.length });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const now = new Date().toISOString();
    const volunteer: Volunteer = {
      id: generateId(),
      name: body.name,
      email: body.email,
      phone: body.phone,
      role: body.role || "volunteer",
      status: body.status || "active",
      visitsCompleted: body.visitsCompleted || 0,
      familiesAided: body.familiesAided || 0,
      campaignsParticipated: body.campaignsParticipated || 0,
      joinDate: body.joinDate || now,
      createdAt: now,
      updatedAt: now,
    };
    const db = await readDB();
    db.volunteers.push(volunteer);
    await writeDB(db);
    return NextResponse.json(volunteer, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
