"use client";

import { use, useMemo, useState } from "react";
import { StatusChip } from "@/components/StatusChip";
import {
  callStatusLabel,
  formatDateTime,
  formatDuration,
} from "@/lib/format";
import type { CallStatus } from "@/types";
import { useApp } from "@/lib/store";

const FILTERS: Array<"all" | CallStatus> = [
  "all",
  "completed",
  "no_answer",
  "busy",
  "failed",
];

export default function ReportsPage({
  params,
}: {
  params: Promise<{ clientId: string }>;
}) {
  const { clientId } = use(params);
  const { getClient } = useApp();
  const client = getClient(clientId);
  const [filter, setFilter] = useState<"all" | CallStatus>("all");

  const logs = useMemo(() => {
    const list = [...(client?.callLogs ?? [])].sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    );
    if (filter === "all") return list;
    return list.filter((log) => log.status === filter);
  }, [client, filter]);

  const stats = useMemo(() => {
    const all = client?.callLogs ?? [];
    const completed = all.filter((l) => l.status === "completed").length;
    const noAnswer = all.filter((l) => l.status === "no_answer").length;
    const failed = all.filter(
      (l) => l.status === "failed" || l.status === "busy",
    ).length;
    const avgDuration =
      completed === 0
        ? 0
        : Math.round(
            all
              .filter((l) => l.status === "completed")
              .reduce((sum, l) => sum + l.durationSec, 0) / completed,
          );
    return {
      total: all.length,
      completed,
      noAnswer,
      failed,
      avgDuration,
      answerRate: all.length ? Math.round((completed / all.length) * 100) : 0,
    };
  }, [client]);

  if (!client) return null;

  return (
    <div className="space-y-6 animate-rise-delay-1">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total calls", value: String(stats.total) },
          { label: "Answer rate", value: `${stats.answerRate}%` },
          { label: "Completed", value: String(stats.completed) },
          {
            label: "Avg talk time",
            value: formatDuration(stats.avgDuration),
          },
        ].map((item) => (
          <div key={item.label} className="panel rounded-3xl p-5">
            <p className="text-sm text-ink-soft">{item.label}</p>
            <p className="mt-2 font-display text-3xl font-bold tracking-tight">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="panel rounded-3xl p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Call logs
            </h2>
            <p className="mt-1 text-ink-soft">
              Every dial attempt across campaigns for this client.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                className={`chip ${filter === item ? "border-teal text-teal-deep bg-teal/10" : ""}`}
                onClick={() => setFilter(item)}
              >
                {item === "all" ? "All" : callStatusLabel(item)}
              </button>
            ))}
          </div>
        </div>

        {logs.length === 0 ? (
          <p className="mt-6 text-ink-soft">
            No call logs for this filter. Start a campaign to generate activity.
          </p>
        ) : (
          <div className="table-wrap mt-5">
            <table className="data">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Duration</th>
                  <th>Timestamp</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id}>
                    <td className="font-medium">{log.customerName}</td>
                    <td>{log.phone}</td>
                    <td>
                      <StatusChip status={log.status} />
                    </td>
                    <td>{formatDuration(log.durationSec)}</td>
                    <td>{formatDateTime(log.timestamp)}</td>
                    <td className="text-ink-soft">{log.notes ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-mist px-4 py-3 text-sm">
            <span className="text-ink-soft">No answer</span>
            <p className="mt-1 text-lg font-bold">{stats.noAnswer}</p>
          </div>
          <div className="rounded-2xl bg-mist px-4 py-3 text-sm">
            <span className="text-ink-soft">Busy / failed</span>
            <p className="mt-1 text-lg font-bold">{stats.failed}</p>
          </div>
          <div className="rounded-2xl bg-mist px-4 py-3 text-sm">
            <span className="text-ink-soft">Completed</span>
            <p className="mt-1 text-lg font-bold">{stats.completed}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
