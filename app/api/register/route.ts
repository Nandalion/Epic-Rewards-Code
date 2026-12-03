import { NextResponse } from "next/server";
import { apiError } from "@/lib/api-error";
import { registerCustomer } from "@/lib/loyalty-store";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const name = body?.name;
    const phone = body?.phone;
    const dateOfBirth = body?.dateOfBirth;
    if (!body || body.consent !== true) {
      return NextResponse.json({ success: false, error: "Invalid registration details." }, { status: 400 });
    }
    const created = await registerCustomer({
      name: String(name || ""),
      phone: String(phone || ""),
      dateOfBirth: String(dateOfBirth || ""),
      fcmToken: String(body.fcmToken || ""),
    });
    return NextResponse.json({ success: true, ...created });
  } catch (error) {
    return apiError(error);
  }
}
