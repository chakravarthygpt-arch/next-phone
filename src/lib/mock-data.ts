import type { Client } from "@/types";

export const DEMO_USER = {
  name: "Alex Morgan",
  email: "demo@echoline.ai",
  password: "demo1234",
};

export const TEMPLATE_VARS = [
  { key: "name", label: "Customer Name", sample: "Priya Sharma" },
  { key: "phone", label: "Phone", sample: "+91 98765 43210" },
  { key: "address", label: "Address", sample: "12 MG Road, Bengaluru" },
  { key: "due_amount", label: "Due Amount", sample: "₹4,850" },
] as const;

export function createId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

export const INITIAL_CLIENTS: Client[] = [
  {
    id: "cli_nova",
    name: "Nova Finance",
    industry: "Consumer Lending",
    contactEmail: "ops@novafinance.com",
    createdAt: "2026-05-12T09:00:00.000Z",
    customers: [
      {
        id: "cus_1",
        name: "Priya Sharma",
        phone: "+91 98765 43210",
        address: "12 MG Road, Bengaluru",
        dueAmount: 4850,
      },
      {
        id: "cus_2",
        name: "Rahul Mehta",
        phone: "+91 91234 56780",
        address: "88 Park Street, Kolkata",
        dueAmount: 7200,
      },
      {
        id: "cus_3",
        name: "Ananya Iyer",
        phone: "+91 99887 66554",
        address: "5 Anna Salai, Chennai",
        dueAmount: 3100,
      },
      {
        id: "cus_4",
        name: "Vikram Singh",
        phone: "+91 90123 45678",
        address: "44 Civil Lines, Jaipur",
        dueAmount: 9600,
      },
      {
        id: "cus_5",
        name: "Sneha Patel",
        phone: "+91 97654 32109",
        address: "21 CG Road, Ahmedabad",
        dueAmount: 5400,
      },
    ],
    templates: [
      {
        id: "tpl_emi",
        name: "Friendly EMI Reminder",
        script:
          "Hello {{name}}, this is an automated reminder from Nova Finance. Your EMI of {{due_amount}} is due. Please arrange payment at your earliest convenience. For help, reply to this call or visit our support portal. Thank you.",
        updatedAt: "2026-07-20T14:30:00.000Z",
      },
      {
        id: "tpl_overdue",
        name: "Overdue Follow-up",
        script:
          "Hello {{name}}, we are calling regarding your overdue balance of {{due_amount}} linked to your account. Kindly clear the dues to avoid late fees. Our team is available if you need a payment plan.",
        updatedAt: "2026-07-22T11:00:00.000Z",
      },
    ],
    campaigns: [
      {
        id: "cmp_july",
        name: "July EMI Wave",
        templateId: "tpl_emi",
        status: "completed",
        totalCalls: 5,
        completedCalls: 5,
        answeredCalls: 4,
        createdAt: "2026-07-15T08:00:00.000Z",
        startedAt: "2026-07-15T08:05:00.000Z",
      },
      {
        id: "cmp_aug",
        name: "August Soft Reminder",
        templateId: "tpl_emi",
        status: "draft",
        totalCalls: 5,
        completedCalls: 0,
        answeredCalls: 0,
        createdAt: "2026-07-28T09:00:00.000Z",
      },
    ],
    callLogs: [
      {
        id: "log_1",
        campaignId: "cmp_july",
        customerId: "cus_1",
        customerName: "Priya Sharma",
        phone: "+91 98765 43210",
        status: "completed",
        durationSec: 42,
        timestamp: "2026-07-15T08:06:12.000Z",
        notes: "Customer confirmed payment today.",
      },
      {
        id: "log_2",
        campaignId: "cmp_july",
        customerId: "cus_2",
        customerName: "Rahul Mehta",
        phone: "+91 91234 56780",
        status: "no_answer",
        durationSec: 0,
        timestamp: "2026-07-15T08:07:40.000Z",
      },
      {
        id: "log_3",
        campaignId: "cmp_july",
        customerId: "cus_3",
        customerName: "Ananya Iyer",
        phone: "+91 99887 66554",
        status: "completed",
        durationSec: 38,
        timestamp: "2026-07-15T08:09:05.000Z",
        notes: "Requested SMS with payment link.",
      },
      {
        id: "log_4",
        campaignId: "cmp_july",
        customerId: "cus_4",
        customerName: "Vikram Singh",
        phone: "+91 90123 45678",
        status: "busy",
        durationSec: 0,
        timestamp: "2026-07-15T08:10:22.000Z",
      },
      {
        id: "log_5",
        campaignId: "cmp_july",
        customerId: "cus_5",
        customerName: "Sneha Patel",
        phone: "+91 97654 32109",
        status: "completed",
        durationSec: 51,
        timestamp: "2026-07-15T08:12:01.000Z",
        notes: "Agreed to pay within 48 hours.",
      },
    ],
  },
  {
    id: "cli_harbor",
    name: "Harbor Utilities",
    industry: "Energy & Utilities",
    contactEmail: "billing@harborutil.com",
    createdAt: "2026-04-03T09:00:00.000Z",
    customers: [
      {
        id: "cus_h1",
        name: "James Okoro",
        phone: "+1 415 555 0198",
        address: "90 Market St, San Francisco",
        dueAmount: 128.4,
      },
      {
        id: "cus_h2",
        name: "Elena Ruiz",
        phone: "+1 628 555 0142",
        address: "3 Mission Bay Blvd, San Francisco",
        dueAmount: 96.75,
      },
      {
        id: "cus_h3",
        name: "Tom Nguyen",
        phone: "+1 510 555 0177",
        address: "18 Lakeside Dr, Oakland",
        dueAmount: 210.0,
      },
    ],
    templates: [
      {
        id: "tpl_bill",
        name: "Bill Due Reminder",
        script:
          "Hi {{name}}, this is Harbor Utilities. Your upcoming bill of {{due_amount}} is due soon. Pay online or call us if you need assistance.",
        updatedAt: "2026-07-10T16:00:00.000Z",
      },
    ],
    campaigns: [
      {
        id: "cmp_harbor",
        name: "Week 30 Bill Nudge",
        templateId: "tpl_bill",
        status: "completed",
        totalCalls: 3,
        completedCalls: 3,
        answeredCalls: 2,
        createdAt: "2026-07-21T07:00:00.000Z",
        startedAt: "2026-07-21T07:10:00.000Z",
      },
    ],
    callLogs: [
      {
        id: "log_h1",
        campaignId: "cmp_harbor",
        customerId: "cus_h1",
        customerName: "James Okoro",
        phone: "+1 415 555 0198",
        status: "completed",
        durationSec: 29,
        timestamp: "2026-07-21T07:11:00.000Z",
      },
      {
        id: "log_h2",
        campaignId: "cmp_harbor",
        customerId: "cus_h2",
        customerName: "Elena Ruiz",
        phone: "+1 628 555 0142",
        status: "completed",
        durationSec: 33,
        timestamp: "2026-07-21T07:12:20.000Z",
      },
      {
        id: "log_h3",
        campaignId: "cmp_harbor",
        customerId: "cus_h3",
        customerName: "Tom Nguyen",
        phone: "+1 510 555 0177",
        status: "failed",
        durationSec: 0,
        timestamp: "2026-07-21T07:13:40.000Z",
        notes: "Invalid carrier response (mock).",
      },
    ],
  },
];

export const MOCK_UPLOAD_ROWS = [
  {
    name: "Kavya Reddy",
    phone: "+91 98450 11223",
    address: "7 Jubilee Hills, Hyderabad",
    dueAmount: 6750,
  },
  {
    name: "Arjun Nair",
    phone: "+91 98989 33445",
    address: "19 Marine Drive, Kochi",
    dueAmount: 4200,
  },
  {
    name: "Meera Joshi",
    phone: "+91 97111 55667",
    address: "60 FC Road, Pune",
    dueAmount: 8900,
  },
];
