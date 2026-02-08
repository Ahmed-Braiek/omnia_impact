import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB, generateId } from "@/lib/db";

export async function GET() {
  try {
    const db = await readDB();
    const alerts = db.alerts.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return NextResponse.json({ data: alerts, total: alerts.length });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const now = new Date().toISOString();
    const alert = {
      id: generateId(),
      familyId: body.familyId,
      familyName: body.familyName || "",
      type: body.type || "critical",
      priority: body.priority || "normal",
      message: body.message || "",
      suggestedAction: body.suggestedAction || "",
      read: false,
      resolved: false,
      createdAt: now,
      updatedAt: now,
    };
    const db = await readDB();
    db.alerts.push(alert);
    await writeDB(db);
    return NextResponse.json(alert, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
