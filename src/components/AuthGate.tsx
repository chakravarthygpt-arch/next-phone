"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/lib/store";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, hydrated } = useApp();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!hydrated) return;
    if (!user && pathname !== "/login") {
      router.replace("/login");
    }
    if (user && pathname === "/login") {
      router.replace("/clients");
    }
  }, [hydrated, user, pathname, router]);

  if (!hydrated) {
    return (
      <div className="grid min-h-screen place-items-center">
        <div className="flex flex-col items-center gap-3 animate-fade">
          <div className="h-10 w-10 rounded-full border-2 border-teal/30 border-t-teal animate-spin" />
          <p className="text-sm text-ink-soft">Loading EchoLine…</p>
        </div>
      </div>
    );
  }

  if (!user && pathname !== "/login") return null;
  if (user && pathname === "/login") return null;

  return <>{children}</>;
}
