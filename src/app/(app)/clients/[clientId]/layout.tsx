"use client";

import Link from "next/link";
import { use, useEffect } from "react";
import { ClientNav } from "@/components/ClientNav";
import { useApp } from "@/lib/store";

export default function ClientLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ clientId: string }>;
}) {
  const { clientId } = use(params);
  const { getClient, setActiveClient } = useApp();
  const client = getClient(clientId);

  useEffect(() => {
    if (client) setActiveClient(clientId);
  }, [client, clientId, setActiveClient]);

  if (!client) {
    return (
      <div className="panel rounded-3xl p-8 text-center">
        <p className="font-display text-2xl font-bold">Client not found</p>
        <Link href="/clients" className="btn btn-secondary mt-4 inline-flex">
          Back to clients
        </Link>
      </div>
    );
  }

  return (
    <div>
      <ClientNav
        clientId={clientId}
        clientName={client.name}
        industry={client.industry}
      />
      {children}
    </div>
  );
}
