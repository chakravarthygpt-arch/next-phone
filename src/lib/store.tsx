"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  createId,
  DEMO_USER,
  INITIAL_CLIENTS,
  MOCK_UPLOAD_ROWS,
} from "@/lib/mock-data";
import type {
  AuthUser,
  CallLog,
  CallStatus,
  Campaign,
  Client,
  Customer,
  Template,
} from "@/types";

const STORAGE_KEY = "echoline-demo-v2";

interface AppState {
  user: AuthUser | null;
  clients: Client[];
  activeClientId: string | null;
}

interface AppContextValue extends AppState {
  hydrated: boolean;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  setActiveClient: (id: string) => void;
  addClient: (input: {
    name: string;
    industry: string;
    contactEmail: string;
  }) => Client;
  getClient: (clientId: string) => Client | undefined;
  importCustomers: (clientId: string) => number;
  addTemplate: (
    clientId: string,
    input: { name: string; script: string },
  ) => Template;
  updateTemplate: (
    clientId: string,
    templateId: string,
    input: { name: string; script: string },
  ) => void;
  createCampaign: (
    clientId: string,
    input: { name: string; templateId: string },
  ) => Campaign;
  startCampaign: (clientId: string, campaignId: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const defaultState: AppState = {
  user: null,
  clients: INITIAL_CLIENTS,
  activeClientId: INITIAL_CLIENTS[0]?.id ?? null,
};

function updateClient(
  clients: Client[],
  clientId: string,
  updater: (client: Client) => Client,
): Client[] {
  return clients.map((client) =>
    client.id === clientId ? updater(client) : client,
  );
}

function randomStatus(): CallStatus {
  const pool: CallStatus[] = [
    "completed",
    "completed",
    "completed",
    "no_answer",
    "busy",
    "failed",
  ];
  return pool[Math.floor(Math.random() * pool.length)];
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AppState;
        setState({
          user: parsed.user ?? null,
          clients: parsed.clients?.length ? parsed.clients : INITIAL_CLIENTS,
          activeClientId:
            parsed.activeClientId ?? INITIAL_CLIENTS[0]?.id ?? null,
        });
      }
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state, hydrated]);

  const login = useCallback((email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    if (!normalized || !password) {
      return { ok: false, error: "Enter email and password." };
    }
    if (password.length < 4) {
      return { ok: false, error: "Password must be at least 4 characters." };
    }
    const name =
      normalized === DEMO_USER.email
        ? DEMO_USER.name
        : normalized.split("@")[0].replace(/[._]/g, " ") || "Operator";
    setState((prev) => ({
      ...prev,
      user: {
        name: name.replace(/\b\w/g, (c) => c.toUpperCase()),
        email: normalized,
      },
    }));
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, user: null }));
  }, []);

  const setActiveClient = useCallback((id: string) => {
    setState((prev) => ({ ...prev, activeClientId: id }));
  }, []);

  const addClient = useCallback(
    (input: { name: string; industry: string; contactEmail: string }) => {
      const client: Client = {
        id: createId("cli"),
        name: input.name.trim(),
        industry: input.industry.trim() || "General",
        contactEmail: input.contactEmail.trim(),
        createdAt: new Date().toISOString(),
        customers: [],
        templates: [],
        campaigns: [],
        callLogs: [],
      };
      setState((prev) => ({
        ...prev,
        clients: [client, ...prev.clients],
        activeClientId: client.id,
      }));
      return client;
    },
    [],
  );

  const getClient = useCallback(
    (clientId: string) => state.clients.find((c) => c.id === clientId),
    [state.clients],
  );

  const importCustomers = useCallback((clientId: string) => {
    const rows: Customer[] = MOCK_UPLOAD_ROWS.map((row) => ({
      id: createId("cus"),
      ...row,
    }));
    setState((prev) => ({
      ...prev,
      clients: updateClient(prev.clients, clientId, (client) => ({
        ...client,
        customers: [...rows, ...client.customers],
      })),
    }));
    return rows.length;
  }, []);

  const addTemplate = useCallback(
    (clientId: string, input: { name: string; script: string }) => {
      const template: Template = {
        id: createId("tpl"),
        name: input.name.trim(),
        script: input.script.trim(),
        updatedAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        clients: updateClient(prev.clients, clientId, (client) => ({
          ...client,
          templates: [template, ...client.templates],
        })),
      }));
      return template;
    },
    [],
  );

  const updateTemplate = useCallback(
    (
      clientId: string,
      templateId: string,
      input: { name: string; script: string },
    ) => {
      setState((prev) => ({
        ...prev,
        clients: updateClient(prev.clients, clientId, (client) => ({
          ...client,
          templates: client.templates.map((template) =>
            template.id === templateId
              ? {
                  ...template,
                  name: input.name.trim(),
                  script: input.script.trim(),
                  updatedAt: new Date().toISOString(),
                }
              : template,
          ),
        })),
      }));
    },
    [],
  );

  const createCampaign = useCallback(
    (clientId: string, input: { name: string; templateId: string }) => {
      let created: Campaign | null = null;
      setState((prev) => ({
        ...prev,
        clients: updateClient(prev.clients, clientId, (client) => {
          created = {
            id: createId("cmp"),
            name: input.name.trim(),
            templateId: input.templateId,
            status: "draft",
            totalCalls: client.customers.length,
            completedCalls: 0,
            answeredCalls: 0,
            createdAt: new Date().toISOString(),
          };
          return {
            ...client,
            campaigns: [created, ...client.campaigns],
          };
        }),
      }));
      return created!;
    },
    [],
  );

  const startCampaign = useCallback((clientId: string, campaignId: string) => {
    setState((prev) => ({
      ...prev,
      clients: updateClient(prev.clients, clientId, (client) => {
        const campaign = client.campaigns.find((c) => c.id === campaignId);
        if (!campaign || campaign.status === "running") return client;

        const startedAt = new Date().toISOString();
        const logs: CallLog[] = client.customers.map((customer, index) => {
          const status = randomStatus();
          return {
            id: createId("log"),
            campaignId,
            customerId: customer.id,
            customerName: customer.name,
            phone: customer.phone,
            status,
            durationSec:
              status === "completed" ? 25 + Math.floor(Math.random() * 40) : 0,
            timestamp: new Date(Date.now() + index * 1500).toISOString(),
            notes:
              status === "completed"
                ? "AI reminder delivered successfully."
                : undefined,
          };
        });

        const answeredCalls = logs.filter(
          (log) => log.status === "completed",
        ).length;

        return {
          ...client,
          campaigns: client.campaigns.map((item) =>
            item.id === campaignId
              ? {
                  ...item,
                  status: "completed" as const,
                  startedAt,
                  totalCalls: client.customers.length,
                  completedCalls: client.customers.length,
                  answeredCalls,
                }
              : item,
          ),
          callLogs: [...logs, ...client.callLogs],
        };
      }),
    }));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      hydrated,
      login,
      logout,
      setActiveClient,
      addClient,
      getClient,
      importCustomers,
      addTemplate,
      updateTemplate,
      createCampaign,
      startCampaign,
    }),
    [
      state,
      hydrated,
      login,
      logout,
      setActiveClient,
      addClient,
      getClient,
      importCustomers,
      addTemplate,
      updateTemplate,
      createCampaign,
      startCampaign,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
