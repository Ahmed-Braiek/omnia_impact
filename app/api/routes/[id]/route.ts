import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB, generateId } from "@/lib/db";
import type { Route } from "@/lib/types";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = await readDB();
    const route = db.routes.find((r) => r.id === params.id);
    if (!route) {
      return NextResponse.json({ error: "Route not found" }, { status: 404 });
    }
    return NextResponse.json({ data: route });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const db = await readDB();
    const routeIndex = db.routes.findIndex((r) => r.id === params.id);

    if (routeIndex === -1) {
      return NextResponse.json({ error: "Route not found" }, { status: 404 });
    }

    const updatedRoute: Route = {
      ...db.routes[routeIndex],
      ...body,
      id: db.routes[routeIndex].id,
      createdAt: db.routes[routeIndex].createdAt,
      updatedAt: new Date().toISOString(),
    };

    db.routes[routeIndex] = updatedRoute;

    // Create audit log
    db.auditLogs.push({
      id: generateId(),
      action: "update",
      entityType: "route",
      entityId: params.id,
      details: `Route "${updatedRoute.name}" mise à jour`,
      createdAt: new Date().toISOString(),
    });

    await writeDB(db);

    return NextResponse.json(updatedRoute);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = await readDB();
    const routeIndex = db.routes.findIndex((r) => r.id === params.id);

    if (routeIndex === -1) {
      return NextResponse.json({ error: "Route not found" }, { status: 404 });
    }

    const route = db.routes[routeIndex];
    db.routes.splice(routeIndex, 1);

    // Create audit log
    db.auditLogs.push({
      id: generateId(),
      action: "delete",
      entityType: "route",
      entityId: params.id,
      details: `Route "${route.name}" supprimée`,
      createdAt: new Date().toISOString(),
    });

    await writeDB(db);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
