import { NextResponse } from "next/server";
import { LoyaltyError } from "@/lib/loyalty-store";

export function apiError(error: unknown) {
  if (error instanceof LoyaltyError) {
    return NextResponse.json({ success: false, error: error.message }, { status: error.status });
  }
  console.error(error);
  const message = error instanceof Error ? error.message : "Something went wrong.";
  const safe = /private key|service_account/i.test(message) ? "Server configuration error." : message.slice(0, 300);
  return NextResponse.json({ success: false, error: safe }, { status: 500 });
}
