"use client";

import Link from "next/link";
import { use } from "react";
import {
  FileSpreadsheet,
  Megaphone,
  MessageSquareText,
  PhoneCall,
  ScrollText,
} from "lucide-react";
import { StatusChip } from "@/components/StatusChip";
import { formatCurrency, formatDateTime } from "@/lib/format";
import { useApp } from "@/lib/store";

export default function ClientOverviewPage({
  params,
}: {
  params: Promise<{ clientId: string }>;
}) {
  const { clientId } = use(params);
  const { getClient } = useApp();
  const client = getClient(clientId);
  if (!client) return null;

  const answered = client.callLogs.filter((l) => l.status === "completed").length;
  const dueTotal = client.customers.reduce((sum, c) => sum + c.dueAmount, 0);
  const base = `/clients/${clientId}`;

  const steps = [
    {
      href: `${base}/upload`,
      title: "Upload customer data",
      detail: `${client.customers.length} records ready`,
      icon: FileSpreadsheet,
    },
    {
      href: `${base}/templates`,
      title: "Build call scripts",
      detail: `${client.templates.length} templates`,
      icon: MessageSquareText,
    },
    {
      href: `${base}/campaigns`,
      title: "Launch campaigns",
      detail: `${client.campaigns.length} campaigns`,
      icon: Megaphone,
    },
    {
      href: `${base}/reports`,
      title: "Review call logs",
      detail: `${client.callLogs.length} calls tracked`,
      icon: ScrollText,
    },
  ];

  return (
    <div className="space-y-6 animate-rise-delay-1">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Customers",
            value: String(client.customers.length),
            hint: "From Excel uploads",
          },
          {
            label: "Due volume",
            value: formatCurrency(dueTotal || 0),
            hint: "Across loaded records",
          },
          {
            label: "Campaigns",
            value: String(client.campaigns.length),
            hint: "Draft & completed",
          },
          {
            label: "Answered calls",
            value: String(answered),
            hint: "Completed successfully",
          },
        ].map((stat) => (
          <div key={stat.label} className="panel rounded-3xl p-5">
            <p className="text-sm text-ink-soft">{stat.label}</p>
            <p className="mt-2 font-display text-3xl font-bold tracking-tight">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-ink-soft">{stat.hint}</p>
          </div>
        ))}
      </div>

      <div className="panel rounded-3xl p-6">
        <div className="flex items-center gap-2">
          <PhoneCall size={18} className="text-teal" />
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Workflow
          </h2>
        </div>
        <p className="mt-1 text-sm text-ink-soft">
          One path from customer list to AI reminder calls.
        </p>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Link
                key={step.href}
                href={step.href}
                className="rounded-2xl border border-line bg-white p-4 transition hover:border-teal/40"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-teal">
                    0{index + 1}
                  </span>
                  <Icon size={18} className="text-ink-soft" />
                </div>
                <p className="mt-3 font-semibold">{step.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{step.detail}</p>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="panel rounded-3xl p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Recent call activity
        </h2>
        {client.callLogs.length === 0 ? (
          <p className="mt-3 text-ink-soft">
            No calls yet. Launch a campaign to generate mock call logs.
          </p>
        ) : (
          <div className="table-wrap mt-4">
            <table className="data">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>When</th>
                </tr>
              </thead>
              <tbody>
                {client.callLogs.slice(0, 5).map((log) => (
                  <tr key={log.id}>
                    <td className="font-medium">{log.customerName}</td>
                    <td>{log.phone}</td>
                    <td>
                      <StatusChip status={log.status} />
                    </td>
                    <td>{formatDateTime(log.timestamp)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
