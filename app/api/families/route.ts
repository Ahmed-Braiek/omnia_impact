import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB, generateId } from "@/lib/db";
import { computePriority, createAIDecisionRecord } from "@/lib/ai/prioritization";
import { getMapCoordinates } from "@/lib/utils/governorate-coordinates";
import type { Family } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "100");
    const search = searchParams.get("search") || "";
    const priority = searchParams.get("priority") || "";
    const gouvernorat = searchParams.get("gouvernorat") || "";
    const status = searchParams.get("status") || "";

    const db = await readDB();
    let families = db.families;

    // Apply filters
    if (search) {
      const q = search.toLowerCase();
      families = families.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.contactPerson.toLowerCase().includes(q) ||
          f.ville.toLowerCase().includes(q) ||
          f.gouvernorat.toLowerCase().includes(q) ||
          f.referenceNumber.toLowerCase().includes(q)
      );
    }

    if (priority) {
      families = families.filter((f) => {
        const level = f.aiPriority?.priorityLevel?.toLowerCase() || "low";
        return level === priority.toLowerCase();
      });
    }

    if (gouvernorat) {
      families = families.filter((f) => f.gouvernorat === gouvernorat);
    }

    if (status) {
      families = families.filter((f) => f.status === status);
    }

    const total = families.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const data = families.slice(start, start + limit);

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

    // Get coordinates with fallback to governorate center
    let coords = getMapCoordinates(body.latitude, body.longitude, body.gouvernorat);
    
    // If no coordinates at all, use Tunisia center as last fallback
    if (!coords) {
      coords = { latitude: 34.0, longitude: 9.0 };
    }
    
    console.log('[v0] Family saved with coordinates:', { 
      latitude: coords.latitude, 
      longitude: coords.longitude,
      gouvernorat: body.gouvernorat
    });
    
    const family: Family = {
      id,
      name: body.name || "",
      referenceNumber: body.referenceNumber || `FAM-${Date.now()}`,
      contactPerson: body.contactPerson || "",
      phoneNumber: body.phoneNumber || "",
      email: body.email,
      address: body.address || "",
      gouvernorat: body.gouvernorat || "",
      ville: body.ville || "",
      codePostal: body.codePostal,
      latitude: coords.latitude,
      longitude: coords.longitude,
      numberOfMembers: body.numberOfMembers || 1,
      childrenUnder6: body.childrenUnder6 || 0,
      elderlyMembers: body.elderlyMembers || 0,
      chronicDiseases: body.chronicDiseases || false,
      disabilities: body.disabilities || false,
      medicalNeeds: body.medicalNeeds || "Aucun",
      status: body.status || "active",
      lastVisit: body.lastVisit,
      nextVisit: body.nextVisit,
      notes: body.notes || "",
      createdAt: now,
      updatedAt: now,
      incomeLevel: body.incomeLevel,
      employmentStatus: body.employmentStatus,
      housingCondition: body.housingCondition,
      foodInsecurity: body.foodInsecurity,
      urgentNeeds: body.urgentNeeds || [],
      domesticInstability: body.domesticInstability || false,
      members: body.members || [],
      selectedPacks: body.selectedPacks || [],
    };

    // Compute AI priority
    const aiPriority = computePriority(family);
    family.aiPriority = aiPriority;

    const db = await readDB();
    db.families.push(family);

    // Create AI decision record
    const decision = createAIDecisionRecord(family, aiPriority);
    db.aiDecisions.push(decision);

    // Create audit log
    db.auditLogs.push({
      id: generateId(),
      action: "create",
      entityType: "family",
      entityId: family.id,
      details: `Famille "${family.name}" créée`,
      createdAt: now,
    });

    await writeDB(db);

    return NextResponse.json(family, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
