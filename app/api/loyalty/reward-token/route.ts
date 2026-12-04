import { NextResponse } from "next/server";
import { apiError } from "@/lib/api-error";
import { adminProjectId } from "@/lib/firebase-admin";
import { verifyFirebaseIdToken } from "@/lib/firebase-id-token";
import { issueRewardToken } from "@/lib/loyalty-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const header = request.headers.get("authorization") || "";
    const bearer = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
    let authUid: string | null = null;
    if (bearer) {
      const decoded = await verifyFirebaseIdToken(bearer, adminProjectId);
      authUid = decoded.sub || null;
    }
    const result = await issueRewardToken({
      customerCode: String(body.customerCode || ""),
      phone: String(body.phone || ""),
      authUid,
    });
    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    return apiError(error);
  }
}
