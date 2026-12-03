import { NextResponse } from "next/server";
import { apiError } from "@/lib/api-error";
import { saveCustomerFcmToken } from "@/lib/loyalty-store";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const saved = await saveCustomerFcmToken({
      customerCode: String(body?.customerCode || ""),
      phone: String(body?.phone || ""),
      fcmToken: String(body?.fcmToken || ""),
    });
    return NextResponse.json({ success: true, ...saved });
  } catch (error) {
    return apiError(error);
  }
}
