import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioState, savePortfolioState } from "@/lib/store";

const patchSchema = z.object({
  read: z.boolean(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid payload." }, { status: 400 });
  }

  const state = await getPortfolioState();
  const messages = state.messages.map((m) =>
    m.id === id ? { ...m, read: parsed.data.read } : m
  );
  await savePortfolioState({ ...state, messages });

  return NextResponse.json({ ok: true, messages });
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const state = await getPortfolioState();
  const messages = state.messages.filter((m) => m.id !== id);
  await savePortfolioState({ ...state, messages });

  return NextResponse.json({ ok: true, messages });
}
