import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { db } from "@/lib/prisma";

interface Params {
  params: Promise<{ id: string }>;
}

const UpdateGenerationSchema = z.object({
  result: z.string().min(1, "Code cannot be empty"),
});

export async function PATCH(req: NextRequest, { params }: Params) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await db.user.findUnique({
      where: {
         email: session.user.email 
        },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    const { id } = await params;
    const generationId = Number(id);

    if (!Number.isInteger(generationId) || generationId <= 0) {
      return NextResponse.json(
        { success: false, error: "Invalid generation ID" },
        { status: 400 }
      );
    }

    const body: unknown = await req.json();
    const parsed = UpdateGenerationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Code cannot be empty" },
        { status: 400 }
      );
    }

    const existing = await db.generation.findFirst({
      where: {
        id: generationId,
        userId: user.id,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Generation not found" },
        { status: 404 }
      );
    }

    const updated = await db.generation.update({
      where: { id: generationId },
      data: { result: parsed.data.result },
    });

    return NextResponse.json(
      { success: true, data: updated },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update generation error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save changes" },
      { status: 500 }
    );
  }
}
