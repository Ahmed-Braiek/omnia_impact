import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB, generateId } from "@/lib/db";
import type { Pack } from "@/lib/types";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const db = await readDB();
    const pack = db.packs.find((p) => p.id === params.id);
    if (!pack) {
      return NextResponse.json({ error: "Pack not found" }, { status: 404 });
    }
    return NextResponse.json({ data: pack });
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
    const packIndex = db.packs.findIndex((p) => p.id === params.id);

    if (packIndex === -1) {
      return NextResponse.json({ error: "Pack not found" }, { status: 404 });
    }

    const updatedPack: Pack = {
      ...db.packs[packIndex],
      ...body,
      id: db.packs[packIndex].id,
      createdAt: db.packs[packIndex].createdAt,
      updatedAt: new Date().toISOString(),
    };

    db.packs[packIndex] = updatedPack;

    // Create audit log
    db.auditLogs.push({
      id: generateId(),
      action: "update",
      entityType: "pack",
      entityId: params.id,
      details: `Pack "${updatedPack.name}" mis à jour`,
      createdAt: new Date().toISOString(),
    });

    await writeDB(db);

    return NextResponse.json(updatedPack);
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
    const packIndex = db.packs.findIndex((p) => p.id === params.id);

    if (packIndex === -1) {
      return NextResponse.json({ error: "Pack not found" }, { status: 404 });
    }

    const pack = db.packs[packIndex];
    db.packs.splice(packIndex, 1);

    // Create audit log
    db.auditLogs.push({
      id: generateId(),
      action: "delete",
      entityType: "pack",
      entityId: params.id,
      details: `Pack "${pack.name}" supprimé`,
      createdAt: new Date().toISOString(),
    });

    await writeDB(db);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
