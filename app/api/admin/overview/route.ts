import { NextResponse } from "next/server";
import { apiError } from "@/lib/api-error";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { requireStaff } = await import("@/lib/staff-auth");
    const { adminOverview } = await import("@/lib/loyalty-store");
    await requireStaff(request);
    const search = new URL(request.url).searchParams.get("search") || "";
    const result = await adminOverview(search);
    return NextResponse.json({ success: true, ...JSON.parse(JSON.stringify(result)) });
  } catch (error) {
    return apiError(error);
  }
}
