export type CallStatus =
  | "queued"
  | "ringing"
  | "answered"
  | "completed"
  | "no_answer"
  | "failed"
  | "busy";

export type CampaignStatus = "draft" | "running" | "completed" | "paused";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  dueAmount: number;
}

export interface Template {
  id: string;
  name: string;
  script: string;
  updatedAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  templateId: string;
  status: CampaignStatus;
  totalCalls: number;
  completedCalls: number;
  answeredCalls: number;
  createdAt: string;
  startedAt?: string;
}

export interface CallLog {
  id: string;
  campaignId: string;
  customerId: string;
  customerName: string;
  phone: string;
  status: CallStatus;
  durationSec: number;
  timestamp: string;
  notes?: string;
}

export interface Client {
  id: string;
  name: string;
  industry: string;
  contactEmail: string;
  customers: Customer[];
  templates: Template[];
  campaigns: Campaign[];
  callLogs: CallLog[];
  createdAt: string;
}

export interface AuthUser {
  name: string;
  email: string;
}
