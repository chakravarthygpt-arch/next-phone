"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileSpreadsheet,
  LayoutDashboard,
  Megaphone,
  MessageSquareText,
  ScrollText,
} from "lucide-react";

const tabs = [
  { slug: "", label: "Overview", icon: LayoutDashboard },
  { slug: "upload", label: "Data Upload", icon: FileSpreadsheet },
  { slug: "templates", label: "Templates", icon: MessageSquareText },
  { slug: "campaigns", label: "Campaigns", icon: Megaphone },
  { slug: "reports", label: "Reports", icon: ScrollText },
];

export function ClientNav({
  clientId,
  clientName,
  industry,
}: {
  clientId: string;
  clientName: string;
  industry: string;
}) {
  const pathname = usePathname();
  const base = `/clients/${clientId}`;

  return (
    <div className="mb-8 animate-rise">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-ink-soft">
            <Link href="/clients" className="hover:text-teal">
              Clients
            </Link>
            <span className="mx-2 opacity-40">/</span>
            <span>{clientName}</span>
          </p>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-teal">
            {industry}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
            {clientName}
          </h1>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto scrollbar-thin rounded-2xl border border-line bg-white/80 p-1.5 backdrop-blur">
        {tabs.map((tab) => {
          const href = tab.slug ? `${base}/${tab.slug}` : base;
          const active =
            tab.slug === ""
              ? pathname === base
              : pathname.startsWith(`${base}/${tab.slug}`);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.slug || "overview"}
              href={href}
              className={`nav-link whitespace-nowrap ${active ? "active" : ""}`}
            >
              <Icon size={17} />
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
