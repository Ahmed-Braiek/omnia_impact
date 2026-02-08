import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB, generateId } from "@/lib/db";
import type { Visit } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const familyId = searchParams.get("familyId") || "";
    const routeId = searchParams.get("routeId") || "";
    const status = searchParams.get("status") || "";
    const limit = parseInt(searchParams.get("limit") || "100");
    const page = parseInt(searchParams.get("page") || "1");

    const db = await readDB();
    let visits = db.visits;

    if (familyId) visits = visits.filter((v) => v.familyId === familyId);
    if (routeId) visits = visits.filter((v) => v.routeId === routeId);
    if (status) visits = visits.filter((v) => v.status === status);

    // Sort by date descending
    visits.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const total = visits.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const data = visits.slice(start, start + limit);

    return NextResponse.json({ data, total, page, totalPages });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const now = new Date().toISOString();
    const id = generateId();

    const visit: Visit = {
      id,
      familyId: body.familyId,
      familyName: body.familyName || "",
      volunteerId: body.volunteerId,
      volunteerName: body.volunteerName,
      routeId: body.routeId,
      date: body.date || now,
      type: body.type || "regular",
      status: body.status || "completed",
      aidType: body.aidType || "",
      packsDelivered: body.packsDelivered || [],
      notes: body.notes || "",
      duration: body.duration,
      createdAt: now,
      updatedAt: now,
    };

    const db = await readDB();
    db.visits.push(visit);

    // Update family's lastVisit
    const familyIdx = db.families.findIndex((f) => f.id === body.familyId);
    if (familyIdx !== -1) {
      db.families[familyIdx].lastVisit = visit.date;
      db.families[familyIdx].updatedAt = now;
    }

    db.auditLogs.push({
      id: generateId(),
      action: "create",
      entityType: "visit",
      entityId: id,
      details: `Visite enregistrée pour "${visit.familyName}"`,
      createdAt: now,
    });

    await writeDB(db);
    return NextResponse.json(visit, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
