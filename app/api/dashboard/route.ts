import { NextResponse } from "next/server";
import { readDB } from "@/lib/db";

export async function GET() {
  try {
    const db = await readDB();

    const totalFamilies = db.families.length;
    const activeFamilies = db.families.filter((f) => f.status === "active").length;
    const totalVisits = db.visits.length;
    const completedVisits = db.visits.filter((v) => v.status === "completed").length;
    const plannedVisits = db.visits.filter((v) => v.status === "planned").length;
    const totalVolunteers = db.volunteers.length;
    const activeVolunteers = db.volunteers.filter((v) => v.status === "active").length;
    const totalAlerts = db.alerts.length;
    const unresolvedAlerts = db.alerts.filter((a) => !a.resolved).length;
    const criticalAlerts = db.alerts.filter((a) => a.priority === "critical" && !a.resolved).length;

    // Priority breakdown
    const priorityBreakdown = {
      critical: db.families.filter((f) => f.aiPriority?.priorityLevel === "Critical").length,
      high: db.families.filter((f) => f.aiPriority?.priorityLevel === "High").length,
      medium: db.families.filter((f) => f.aiPriority?.priorityLevel === "Medium").length,
      low: db.families.filter((f) => f.aiPriority?.priorityLevel === "Low").length,
    };

    // Recent visits (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentVisits = db.visits.filter(
      (v) => new Date(v.date) >= sevenDaysAgo && v.status === "completed"
    ).length;

    // Families needing visit (no visit in 30+ days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const familiesNeedingVisit = db.families.filter((f) => {
      if (!f.lastVisit) return true;
      return new Date(f.lastVisit) < thirtyDaysAgo;
    }).length;

    // Gouvernorat distribution
    const gouvernoratCounts: Record<string, number> = {};
    for (const f of db.families) {
      gouvernoratCounts[f.gouvernorat] = (gouvernoratCounts[f.gouvernorat] || 0) + 1;
    }

    // Article stock alerts
    const lowStockArticles = db.articles.filter((a) => a.stock <= a.minStock).length;

    // Active routes
    const activeRoutes = db.routes.filter((r) => r.status === "active" || r.status === "planned").length;

    // AI decisions stats
    const totalAIDecisions = db.aiDecisions.length;
    const overriddenDecisions = db.aiDecisions.filter((d) => d.humanFinalPriority).length;

    return NextResponse.json({
      families: {
        total: totalFamilies,
        active: activeFamilies,
        needingVisit: familiesNeedingVisit,
        priorityBreakdown,
      },
      visits: {
        total: totalVisits,
        completed: completedVisits,
        planned: plannedVisits,
        recentWeek: recentVisits,
      },
      volunteers: {
        total: totalVolunteers,
        active: activeVolunteers,
      },
      alerts: {
        total: totalAlerts,
        unresolved: unresolvedAlerts,
        critical: criticalAlerts,
      },
      articles: {
        total: db.articles.length,
        lowStock: lowStockArticles,
      },
      routes: {
        total: db.routes.length,
        active: activeRoutes,
      },
      ai: {
        totalDecisions: totalAIDecisions,
        overridden: overriddenDecisions,
        overrideRate: totalAIDecisions > 0 ? Math.round((overriddenDecisions / totalAIDecisions) * 100) : 0,
      },
      gouvernoratDistribution: gouvernoratCounts,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
