import type { CallStatus, CampaignStatus } from "@/types";

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function formatDuration(sec: number) {
  if (!sec) return "—";
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m ? `${m}m ${s}s` : `${s}s`;
}

export function callStatusLabel(status: CallStatus) {
  const map: Record<CallStatus, string> = {
    queued: "Queued",
    ringing: "Ringing",
    answered: "Answered",
    completed: "Completed",
    no_answer: "No answer",
    failed: "Failed",
    busy: "Busy",
  };
  return map[status];
}

export function campaignStatusLabel(status: CampaignStatus) {
  const map: Record<CampaignStatus, string> = {
    draft: "Draft",
    running: "Running",
    completed: "Completed",
    paused: "Paused",
  };
  return map[status];
}

export function renderPreview(
  script: string,
  sample: Record<string, string>,
) {
  return script.replace(/\{\{(\w+)\}\}/g, (_, key: string) => sample[key] ?? `{{${key}}}`);
}
