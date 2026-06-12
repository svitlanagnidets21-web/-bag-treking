import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const tickets = await prisma.ticket.findMany({
      where: { assignee: { not: null } },
      select: { assignee: true },
      distinct: ["assignee"],
    });

    const assignees = tickets
      .map((t) => t.assignee)
      .filter((name): name is string => Boolean(name))
      .sort((a, b) => a.localeCompare(b, "uk"));

    return NextResponse.json(assignees);
  } catch (error) {
    console.error("GET /api/assignees error:", error);
    return NextResponse.json(
      { error: "Не вдалося завантажити виконавців" },
      { status: 500 }
    );
  }
}
