import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB, generateId } from "@/lib/db";
import type { Route } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") || "";
    const search = searchParams.get("search") || "";
    const db = await readDB();
    let routes = db.routes;
    
    if (status) routes = routes.filter((r) => r.status === status);
    
    if (search) {
      const q = search.toLowerCase();
      routes = routes.filter((r) =>
        r.name.toLowerCase().includes(q) ||
        r.volunteerName?.toLowerCase().includes(q) ||
        r.description?.toLowerCase().includes(q)
      );
    }
    
    routes.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return NextResponse.json({ data: routes, total: routes.length });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const now = new Date().toISOString();
    const id = generateId();

    const route: Route = {
      id,
      name: body.name || `Tournée ${new Date().toLocaleDateString("fr-FR")}`,
      description: body.description,
      date: body.date || now,
      status: body.status || "planned",
      volunteerId: body.volunteerId,
      volunteerName: body.volunteerName,
      stops: body.stops || [],
      totalDistance: body.totalDistance,
      estimatedDuration: body.estimatedDuration,
      mode: body.mode || "manual",
      createdAt: now,
      updatedAt: now,
    };

    const db = await readDB();
    db.routes.push(route);
    db.auditLogs.push({
      id: generateId(),
      action: "create",
      entityType: "route",
      entityId: id,
      details: `Route "${route.name}" créée avec ${route.stops.length} arrêts`,
      createdAt: now,
    });
    await writeDB(db);
    return NextResponse.json(route, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
