"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  ChevronDown,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { BrandMark } from "@/components/BrandMark";
import { useApp } from "@/lib/store";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, clients, activeClientId, setActiveClient, logout } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);

  const activeClient = useMemo(
    () => clients.find((c) => c.id === activeClientId) ?? clients[0],
    [clients, activeClientId],
  );

  if (!user) return null;

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="btn btn-ghost rounded-xl p-2 md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
            <Link href="/clients">
              <BrandMark size="sm" />
            </Link>
          </div>

          <div className="relative hidden md:block">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-2 text-sm font-medium shadow-sm"
              onClick={() => setPickerOpen((v) => !v)}
            >
              <Building2 size={16} className="text-teal" />
              <span>{activeClient?.name ?? "Select client"}</span>
              <ChevronDown size={16} className="text-ink-soft" />
            </button>
            {pickerOpen && (
              <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-line bg-white shadow-xl animate-rise">
                <div className="border-b border-line px-3 py-2 text-xs font-semibold uppercase tracking-wide text-ink-soft">
                  Switch client
                </div>
                <div className="max-h-64 overflow-auto scrollbar-thin p-1">
                  {clients.map((client) => (
                    <button
                      key={client.id}
                      type="button"
                      className={`flex w-full flex-col rounded-xl px-3 py-2 text-left hover:bg-mist ${
                        client.id === activeClient?.id ? "bg-mist" : ""
                      }`}
                      onClick={() => {
                        setActiveClient(client.id);
                        setPickerOpen(false);
                        router.push(`/clients/${client.id}`);
                      }}
                    >
                      <span className="font-semibold">{client.name}</span>
                      <span className="text-xs text-ink-soft">
                        {client.industry} · {client.customers.length} customers
                      </span>
                    </button>
                  ))}
                </div>
                <Link
                  href="/clients"
                  className="block border-t border-line px-3 py-2.5 text-sm font-semibold text-teal hover:bg-mist"
                  onClick={() => setPickerOpen(false)}
                >
                  Manage all clients
                </Link>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold leading-tight">{user.name}</p>
              <p className="text-xs text-ink-soft">{user.email}</p>
            </div>
            <button
              type="button"
              className="btn btn-secondary px-3 py-2 text-sm"
              onClick={() => {
                logout();
                router.push("/login");
              }}
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="border-b border-line bg-white px-4 py-3 md:hidden animate-fade">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-soft">
            Quick links
          </p>
          <div className="space-y-1">
            <Link
              href="/clients"
              className={`nav-link ${pathname.startsWith("/clients") ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              <Building2 size={18} />
              Clients
            </Link>
            {activeClient && (
              <Link
                href={`/clients/${activeClient.id}`}
                className="nav-link"
                onClick={() => setOpen(false)}
              >
                <Building2 size={18} />
                {activeClient.name}
              </Link>
            )}
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">{children}</main>
    </div>
  );
}
