import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB, generateId } from "@/lib/db";
import { computePriority, createAIDecisionRecord } from "@/lib/ai/prioritization";
import { getMapCoordinates } from "@/lib/utils/governorate-coordinates";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const db = await readDB();
    const family = db.families.find((f) => f.id === id);
    if (!family) {
      return NextResponse.json({ error: "Family not found" }, { status: 404 });
    }
    return NextResponse.json(family);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const db = await readDB();
    const index = db.families.findIndex((f) => f.id === id);
    if (index === -1) {
      return NextResponse.json({ error: "Family not found" }, { status: 404 });
    }

    const now = new Date().toISOString();
    const previous = { ...db.families[index] };
    
    // Get coordinates with fallback to governorate center
    const existingFamily = db.families[index];
    let coords = getMapCoordinates(
      body.latitude !== undefined ? body.latitude : existingFamily.latitude,
      body.longitude !== undefined ? body.longitude : existingFamily.longitude,
      body.gouvernorat || existingFamily.gouvernorat
    );
    
    // If no coordinates at all, use Tunisia center as last fallback
    if (!coords) {
      coords = { latitude: 34.0, longitude: 9.0 };
    }
    
    const updatedBody = { ...body };
    updatedBody.latitude = coords.latitude;
    updatedBody.longitude = coords.longitude;
    
    db.families[index] = { ...db.families[index], ...updatedBody, id, updatedAt: now };

    // Recompute AI priority
    const aiPriority = computePriority(db.families[index]);
    db.families[index].aiPriority = aiPriority;

    // Create AI decision if priority changed
    const decision = createAIDecisionRecord(db.families[index], aiPriority);
    db.aiDecisions.push(decision);

    // Audit log
    db.auditLogs.push({
      id: generateId(),
      action: "update",
      entityType: "family",
      entityId: id,
      details: `Famille "${db.families[index].name}" mise à jour`,
      previousValue: JSON.stringify({ name: previous.name, status: previous.status }),
      newValue: JSON.stringify({ name: db.families[index].name, status: db.families[index].status }),
      createdAt: now,
    });

    await writeDB(db);
    return NextResponse.json(db.families[index]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const db = await readDB();
    const index = db.families.findIndex((f) => f.id === id);
    if (index === -1) {
      return NextResponse.json({ error: "Family not found" }, { status: 404 });
    }

    const familyName = db.families[index].name;
    db.families.splice(index, 1);

    // Cascade: clean up visits, routes, alerts, decisions
    db.visits = db.visits.filter((v) => v.familyId !== id);
    db.routes = db.routes.map((r) => ({
      ...r,
      stops: r.stops.filter((s) => s.familyId !== id),
    }));
    db.alerts = db.alerts.filter((a) => a.familyId !== id);

    db.auditLogs.push({
      id: generateId(),
      action: "delete",
      entityType: "family",
      entityId: id,
      details: `Famille "${familyName}" supprimée (cascade: visites, arrêts de route, alertes nettoyés)`,
      createdAt: new Date().toISOString(),
    });

    await writeDB(db);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
