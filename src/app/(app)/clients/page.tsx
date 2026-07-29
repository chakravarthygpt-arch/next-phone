"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Building2, Plus, ArrowUpRight, Users, Megaphone } from "lucide-react";
import { Modal } from "@/components/Modal";
import { formatDate } from "@/lib/format";
import { useApp } from "@/lib/store";

export default function ClientsPage() {
  const { clients, addClient, setActiveClient } = useApp();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [industry, setIndustry] = useState("");
  const [contactEmail, setContactEmail] = useState("");

  function onCreate(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const client = addClient({ name, industry, contactEmail });
    setActiveClient(client.id);
    setOpen(false);
    setName("");
    setIndustry("");
    setContactEmail("");
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 animate-rise">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal">
            Workspace
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">
            Clients
          </h1>
          <p className="mt-2 max-w-xl text-ink-soft">
            Pick a client to upload customers, build scripts, and run reminder
            campaigns.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setOpen(true)}
        >
          <Plus size={18} />
          Add client
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 animate-rise-delay-1">
        {clients.map((client) => (
          <Link
            key={client.id}
            href={`/clients/${client.id}`}
            onClick={() => setActiveClient(client.id)}
            className="group panel rounded-3xl p-5 transition hover:-translate-y-0.5 hover:border-teal/30"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-teal/10 text-teal">
                <Building2 size={22} />
              </div>
              <ArrowUpRight
                size={18}
                className="text-ink-soft opacity-0 transition group-hover:opacity-100"
              />
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight">
              {client.name}
            </h2>
            <p className="mt-1 text-sm text-ink-soft">{client.industry}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <Users size={16} className="text-teal" />
                {client.customers.length} customers
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Megaphone size={16} className="text-teal" />
                {client.campaigns.length} campaigns
              </span>
              <span>Added {formatDate(client.createdAt)}</span>
            </div>
          </Link>
        ))}
      </div>

      <Modal open={open} title="Add client" onClose={() => setOpen(false)}>
        <form className="space-y-4" onSubmit={onCreate}>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-ink-soft">
              Client name
            </span>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Acme Collections"
              required
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-ink-soft">Industry</span>
            <input
              className="input"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="Lending, Utilities…"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-ink-soft">
              Contact email
            </span>
            <input
              className="input"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="ops@client.com"
            />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Create client
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
