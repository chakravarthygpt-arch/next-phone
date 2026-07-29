import type { CallStatus, CampaignStatus } from "@/types";
import { callStatusLabel, campaignStatusLabel } from "@/lib/format";

export function StatusChip({
  status,
  kind = "call",
}: {
  status: CallStatus | CampaignStatus;
  kind?: "call" | "campaign";
}) {
  const label =
    kind === "campaign"
      ? campaignStatusLabel(status as CampaignStatus)
      : callStatusLabel(status as CallStatus);

  return <span className={`chip status-${status}`}>{label}</span>;
}
