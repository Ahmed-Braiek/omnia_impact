import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB, generateId } from "@/lib/db";

// Human-in-the-loop: override AI suggested priority
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { newPriority, reason, userId, userName } = body;

    if (!newPriority || !reason) {
      return NextResponse.json(
        { error: "newPriority and reason are required" },
        { status: 400 }
      );
    }

    const db = await readDB();
    const family = db.families.find((f) => f.id === id);
    if (!family) {
      return NextResponse.json({ error: "Family not found" }, { status: 404 });
    }

    const now = new Date().toISOString();
    const previousPriority = family.aiPriority?.priorityLevel || "Low";

    // Update family priority
    if (family.aiPriority) {
      family.aiPriority.priorityLevel = newPriority;
    }

    // Create AI decision record with override
    const decision = {
      id: generateId(),
      familyId: id,
      familyName: family.name,
      aiSuggestedPriority: previousPriority as any,
      humanFinalPriority: newPriority,
      overrideReason: reason,
      overriddenBy: userId || "unknown",
      overriddenAt: now,
      aiExplanation: family.aiPriority?.explanation || [],
      factorBreakdown: family.aiPriority?.factorBreakdown || [],
      confidence: family.aiPriority?.confidence || "medium",
      createdAt: now,
    };
    db.aiDecisions.push(decision);

    // Audit log
    db.auditLogs.push({
      id: generateId(),
      action: "override_priority",
      entityType: "ai_decision",
      entityId: decision.id,
      userId,
      userName,
      details: `Priorité de "${family.name}" changée de ${previousPriority} à ${newPriority}. Raison: ${reason}`,
      previousValue: previousPriority,
      newValue: newPriority,
      createdAt: now,
    });

    await writeDB(db);
    return NextResponse.json({ success: true, decision });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
