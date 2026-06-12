import { NextRequest, NextResponse } from "next/server";
import type { Priority, Prisma, Status } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { createTicketSchema } from "@/lib/validations";

const VALID_STATUSES: Status[] = ["TODO", "IN_PROGRESS", "DONE"];
const VALID_PRIORITIES: Priority[] = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];

function parseListParam<T extends string>(
  value: string | null,
  allowed: readonly T[]
): T[] | undefined {
  if (!value) return undefined;
  const items = value.split(",").filter((item): item is T =>
    allowed.includes(item as T)
  );
  return items.length > 0 ? items : undefined;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const status = parseListParam(searchParams.get("status"), VALID_STATUSES);
    const priority = parseListParam(
      searchParams.get("priority"),
      VALID_PRIORITIES
    );
    const assignee = searchParams.get("assignee") || undefined;
    const search = searchParams.get("search")?.trim() || undefined;

    const where: Prisma.TicketWhereInput = {};

    if (status) {
      where.status = { in: status };
    }

    if (priority) {
      where.priority = { in: priority };
    }

    if (assignee) {
      where.assignee = assignee;
    }

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const tickets = await prisma.ticket.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(tickets);
  } catch (error) {
    console.error("GET /api/tickets error:", error);
    return NextResponse.json(
      { error: "Не вдалося завантажити тікети" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createTicketSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const ticket = await prisma.ticket.create({
      data: {
        title: parsed.data.title,
        description: parsed.data.description ?? null,
        priority: parsed.data.priority ?? "MEDIUM",
        assignee: parsed.data.assignee ?? null,
      },
    });

    return NextResponse.json(ticket, { status: 201 });
  } catch (error) {
    console.error("POST /api/tickets error:", error);
    return NextResponse.json(
      { error: "Не вдалося створити тікет" },
      { status: 500 }
    );
  }
}
