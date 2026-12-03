import { NextResponse } from "next/server";
import { apiError } from "@/lib/api-error";
import { ensureCampaign } from "@/lib/loyalty-store";

export async function GET() {
  try {
    const campaign = await ensureCampaign();
    return NextResponse.json({
      success: true,
      requiredVisits: campaign.requiredVisits,
      minimumBillAmount: campaign.minimumBillAmount,
      rewardName: campaign.rewardName,
    });
  } catch (error) {
    return apiError(error);
  }
}
