import { NextRequest, NextResponse } from "next/server";
import { readDB, writeDB } from "@/lib/db";
import { generateSeedData } from "@/lib/seed-data";

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const force = searchParams.get("force") === "true";

    const db = await readDB();
    if (db.families.length > 0 && !force) {
      return NextResponse.json({
        message: "Database already seeded",
        counts: db.metadata.recordCounts,
      });
    }

    const seeded = generateSeedData();
    await writeDB(seeded);

    return NextResponse.json({
      message: "Database seeded successfully",
      counts: {
        families: seeded.families.length,
        visits: seeded.visits.length,
        routes: seeded.routes.length,
        articles: seeded.articles.length,
        packs: seeded.packs.length,
        volunteers: seeded.volunteers.length,
        alerts: seeded.alerts.length,
        aiDecisions: seeded.aiDecisions.length,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// GET also works for easy browser testing
export async function GET() {
  const db = await readDB();
  if (db.families.length > 0) {
    return NextResponse.json({
      seeded: true,
      counts: db.metadata.recordCounts,
    });
  }

  const seeded = generateSeedData();
  await writeDB(seeded);

  return NextResponse.json({
    seeded: true,
    justSeeded: true,
    counts: {
      families: seeded.families.length,
      visits: seeded.visits.length,
      routes: seeded.routes.length,
      articles: seeded.articles.length,
      packs: seeded.packs.length,
      volunteers: seeded.volunteers.length,
      alerts: seeded.alerts.length,
    },
  });
}
