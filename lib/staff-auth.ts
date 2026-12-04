import { adminProjectId } from "@/lib/firebase-admin";
import { verifyFirebaseIdToken } from "@/lib/firebase-id-token";
import { isStaffAccount } from "@/lib/loyalty-engine";
import { LoyaltyError } from "@/lib/loyalty-store";

export async function requireStaff(request: Request) {
  const header = request.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) throw new LoyaltyError(401, "Staff sign-in is required.");

  try {
    const decoded = await verifyFirebaseIdToken(token, adminProjectId);
    const adminEmail = process.env.ADMIN_EMAIL || process.env.NEXT_PUBLIC_ADMIN_EMAIL || "";
    if (!isStaffAccount({ email: decoded.email, role: decoded.role }, adminEmail)) {
      throw new LoyaltyError(403, "This account cannot verify visits or redeem rewards.");
    }
    return { ...decoded, uid: decoded.sub || "" };
  } catch (error) {
    if (error instanceof LoyaltyError) throw error;
    const detail = error instanceof Error ? error.message : "";
    throw new LoyaltyError(401, detail ? `Staff sign-in is required. ${detail}` : "Staff sign-in is required.");
  }
}
