"use client";

import { FormEvent, use, useMemo, useState } from "react";
import { Megaphone, Play, Plus, Radio } from "lucide-react";
import { Modal } from "@/components/Modal";
import { StatusChip } from "@/components/StatusChip";
import { formatDateTime } from "@/lib/format";
import { useApp } from "@/lib/store";

export default function CampaignsPage({
  params,
}: {
  params: Promise<{ clientId: string }>;
}) {
  const { clientId } = use(params);
  const { getClient, createCampaign, startCampaign } = useApp();
  const client = getClient(clientId);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [templateId, setTemplateId] = useState("");
  const [runningId, setRunningId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [toast, setToast] = useState("");

  const defaultTemplateId = client?.templates[0]?.id ?? "";

  const sorted = useMemo(
    () =>
      [...(client?.campaigns ?? [])].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [client],
  );

  if (!client) return null;

  function onCreate(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !(templateId || defaultTemplateId)) return;
    createCampaign(clientId, {
      name,
      templateId: templateId || defaultTemplateId,
    });
    setOpen(false);
    setName("");
    setTemplateId("");
    setToast("Campaign created as draft.");
  }

  async function onStart(campaignId: string) {
    if (!client) return;
    if (!client.customers.length) {
      setToast("Upload customers before starting a campaign.");
      return;
    }
    if (!client.templates.length) {
      setToast("Create a template before starting a campaign.");
      return;
    }
    setRunningId(campaignId);
    setProgress(8);
    setToast("Dialing via AI + Twilio (simulated)…");
    for (const step of [28, 52, 76, 100]) {
      await new Promise((r) => setTimeout(r, 450));
      setProgress(step);
    }
    startCampaign(clientId, campaignId);
    setRunningId(null);
    setProgress(0);
    setToast("Campaign finished. Check Reports for call logs.");
  }

  return (
    <div className="space-y-6 animate-rise-delay-1">
      <div className="panel rounded-3xl p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Campaigns
            </h2>
            <p className="mt-1 max-w-2xl text-ink-soft">
              Trigger AI reminder calls powered by Twilio. This demo runs a
              simulated dialer and writes mock call logs.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setTemplateId(defaultTemplateId);
              setOpen(true);
            }}
            disabled={!client.templates.length}
          >
            <Plus size={18} />
            New campaign
          </button>
        </div>

        {toast && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal/10 px-3 py-1.5 text-sm font-medium text-teal-deep">
            <Radio size={15} />
            {toast}
          </p>
        )}

        {runningId && (
          <div className="mt-5 rounded-2xl border border-teal/20 bg-teal/5 p-4">
            <div className="flex items-center justify-between gap-3 text-sm font-semibold text-teal-deep">
              <span className="inline-flex items-center gap-2">
                <Megaphone size={16} />
                Campaign in progress
              </span>
              <span>{progress}%</span>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white">
              <div
                className="h-full rounded-full bg-teal transition-all duration-300 progress-shimmer"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {sorted.length === 0 ? (
        <div className="panel rounded-3xl p-10 text-center">
          <Megaphone className="mx-auto text-teal" size={34} />
          <h3 className="mt-4 font-display text-2xl font-bold">
            No campaigns yet
          </h3>
          <p className="mt-2 text-ink-soft">
            Create a campaign, pick a template, then start calling.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {sorted.map((campaign) => {
            const template = client.templates.find(
              (t) => t.id === campaign.templateId,
            );
            const rate =
              campaign.completedCalls > 0
                ? Math.round(
                    (campaign.answeredCalls / campaign.completedCalls) * 100,
                  )
                : 0;
            return (
              <div key={campaign.id} className="panel rounded-3xl p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-bold">
                        {campaign.name}
                      </h3>
                      <StatusChip status={campaign.status} kind="campaign" />
                    </div>
                    <p className="mt-2 text-sm text-ink-soft">
                      Template: {template?.name ?? "Missing"} · Created{" "}
                      {formatDateTime(campaign.createdAt)}
                      {campaign.startedAt
                        ? ` · Started ${formatDateTime(campaign.startedAt)}`
                        : ""}
                    </p>
                  </div>
                  {campaign.status === "draft" && (
                    <button
                      type="button"
                      className="btn btn-primary"
                      disabled={!!runningId}
                      onClick={() => void onStart(campaign.id)}
                    >
                      <Play size={16} />
                      Start campaign
                    </button>
                  )}
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl bg-mist px-4 py-3">
                    <p className="text-xs text-ink-soft">Total dials</p>
                    <p className="mt-1 text-xl font-bold">{campaign.totalCalls}</p>
                  </div>
                  <div className="rounded-2xl bg-mist px-4 py-3">
                    <p className="text-xs text-ink-soft">Completed</p>
                    <p className="mt-1 text-xl font-bold">
                      {campaign.completedCalls}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-mist px-4 py-3">
                    <p className="text-xs text-ink-soft">Answer rate</p>
                    <p className="mt-1 text-xl font-bold">{rate}%</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={open} title="New campaign" onClose={() => setOpen(false)}>
        <form className="space-y-4" onSubmit={onCreate}>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-ink-soft">
              Campaign name
            </span>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="August Soft Reminder"
              required
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-ink-soft">Template</span>
            <select
              className="input"
              value={templateId || defaultTemplateId}
              onChange={(e) => setTemplateId(e.target.value)}
              required
            >
              {client.templates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          </label>
          <p className="text-sm text-ink-soft">
            Will dial {client.customers.length} loaded customers.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create draft
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
