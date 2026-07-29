"use client";

import { FormEvent, use, useMemo, useRef, useState } from "react";
import { Plus, Variable } from "lucide-react";
import { formatDateTime, renderPreview } from "@/lib/format";
import { TEMPLATE_VARS } from "@/lib/mock-data";
import { useApp } from "@/lib/store";

export default function TemplatesPage({
  params,
}: {
  params: Promise<{ clientId: string }>;
}) {
  const { clientId } = use(params);
  const { getClient, addTemplate, updateTemplate } = useApp();
  const client = getClient(clientId);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [selectedId, setSelectedId] = useState<string | "new">("new");
  const [name, setName] = useState("");
  const [script, setScript] = useState(
    "Hello {{name}}, your balance of {{due_amount}} is due. Please arrange payment soon. Thank you.",
  );
  const [saved, setSaved] = useState("");

  const selected = useMemo(
    () => client?.templates.find((t) => t.id === selectedId),
    [client, selectedId],
  );

  if (!client) return null;

  const sampleMap = Object.fromEntries(
    TEMPLATE_VARS.map((v) => [v.key, v.sample]),
  );

  function loadTemplate(id: string) {
    const template = client!.templates.find((t) => t.id === id);
    if (!template) return;
    setSelectedId(id);
    setName(template.name);
    setScript(template.script);
    setSaved("");
  }

  function startNew() {
    setSelectedId("new");
    setName("");
    setScript(
      "Hello {{name}}, your balance of {{due_amount}} is due. Please arrange payment soon. Thank you.",
    );
    setSaved("");
  }

  function insertVar(key: string) {
    const token = `{{${key}}}`;
    const el = textareaRef.current;
    if (!el) {
      setScript((prev) => `${prev}${token}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = script.slice(0, start) + token + script.slice(end);
    setScript(next);
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + token.length;
      el.setSelectionRange(pos, pos);
    });
  }

  function onSave(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !script.trim()) return;
    if (selectedId === "new") {
      const created = addTemplate(clientId, { name, script });
      setSelectedId(created.id);
      setSaved("Template created.");
    } else {
      updateTemplate(clientId, selectedId, { name, script });
      setSaved("Template updated.");
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[280px_1fr] animate-rise-delay-1">
      <aside className="panel rounded-3xl p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">Scripts</h2>
          <button
            type="button"
            className="btn btn-secondary px-3 py-2 text-sm"
            onClick={startNew}
          >
            <Plus size={16} />
            New
          </button>
        </div>
        <div className="space-y-1">
          {client.templates.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => loadTemplate(template.id)}
              className={`w-full rounded-2xl px-3 py-3 text-left transition ${
                selectedId === template.id
                  ? "bg-teal/10 text-teal-deep"
                  : "hover:bg-mist"
              }`}
            >
              <p className="font-semibold">{template.name}</p>
              <p className="mt-1 line-clamp-2 text-xs text-ink-soft">
                {template.script}
              </p>
            </button>
          ))}
          {client.templates.length === 0 && (
            <p className="px-2 py-4 text-sm text-ink-soft">
              No templates yet. Create your first script.
            </p>
          )}
        </div>
      </aside>

      <section className="panel rounded-3xl p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Template builder
        </h2>
        <p className="mt-1 text-ink-soft">
          Insert dynamic variables from uploaded customer data.
          {selected
            ? ` Editing · updated ${formatDateTime(selected.updatedAt)}`
            : ""}
        </p>

        <form className="mt-6 space-y-4" onSubmit={onSave}>
          <label className="block space-y-1.5">
            <span className="text-sm font-medium text-ink-soft">
              Template name
            </span>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Friendly EMI Reminder"
              required
            />
          </label>

          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Variable size={16} className="text-teal" />
              <span className="text-sm font-medium text-ink-soft">
                Insert variable
              </span>
              {TEMPLATE_VARS.map((v) => (
                <button
                  key={v.key}
                  type="button"
                  className="chip hover:border-teal/40"
                  onClick={() => insertVar(v.key)}
                >
                  {`{{${v.key}}}`}
                </button>
              ))}
            </div>
            <textarea
              ref={textareaRef}
              className="input min-h-44 resize-y font-medium leading-relaxed"
              value={script}
              onChange={(e) => setScript(e.target.value)}
              required
            />
          </div>

          <div className="rounded-2xl border border-line bg-mist/70 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Live preview
            </p>
            <p className="mt-2 leading-relaxed text-ink">
              {renderPreview(script, sampleMap)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn btn-primary">
              Save template
            </button>
            {saved && (
              <span className="text-sm font-medium text-ok">{saved}</span>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
