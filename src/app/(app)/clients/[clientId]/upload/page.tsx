"use client";

import { use, useState } from "react";
import { CheckCircle2, FileSpreadsheet, Upload } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import { MOCK_UPLOAD_ROWS } from "@/lib/mock-data";
import { useApp } from "@/lib/store";

export default function UploadPage({
  params,
}: {
  params: Promise<{ clientId: string }>;
}) {
  const { clientId } = use(params);
  const { getClient, importCustomers } = useApp();
  const client = getClient(clientId);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  if (!client) return null;

  async function handleMockUpload() {
    setUploading(true);
    setMessage("");
    await new Promise((r) => setTimeout(r, 900));
    const count = importCustomers(clientId);
    setUploading(false);
    setMessage(`Imported ${count} customers from customers_demo.xlsx (mock).`);
  }

  return (
    <div className="space-y-6 animate-rise-delay-1">
      <div className="panel rounded-3xl p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Excel data upload
        </h2>
        <p className="mt-1 max-w-2xl text-ink-soft">
          Drop a spreadsheet with <strong>name</strong>, <strong>phone</strong>,{" "}
          <strong>address</strong>, and <strong>due amount</strong>. This demo
          simulates parsing—no cloud upload required.
        </p>

        <div
          className={`mt-6 rounded-[1.6rem] border-2 border-dashed p-8 text-center transition ${
            dragging
              ? "border-teal bg-teal/5"
              : "border-line bg-mist/60 hover:border-teal/40"
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            void handleMockUpload();
          }}
        >
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-teal shadow-sm">
            <Upload size={24} />
          </div>
          <p className="mt-4 font-semibold">
            Drag & drop Excel file, or use the demo import
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            Accepted for demo: .xlsx · .csv (mock)
          </p>
          <button
            type="button"
            className="btn btn-primary mt-5"
            onClick={() => void handleMockUpload()}
            disabled={uploading}
          >
            <FileSpreadsheet size={18} />
            {uploading ? "Parsing sheet…" : "Import demo Excel"}
          </button>
          {uploading && (
            <div className="mx-auto mt-5 h-2 w-56 overflow-hidden rounded-full bg-line">
              <div className="h-full w-2/3 rounded-full progress-shimmer" />
            </div>
          )}
          {message && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-ok/10 px-3 py-1.5 text-sm font-medium text-ok">
              <CheckCircle2 size={16} />
              {message}
            </p>
          )}
        </div>

        <div className="mt-6">
          <p className="text-sm font-semibold text-ink-soft">
            Preview of demo sheet rows
          </p>
          <div className="table-wrap mt-3">
            <table className="data">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Due amount</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_UPLOAD_ROWS.map((row) => (
                  <tr key={row.phone}>
                    <td>{row.name}</td>
                    <td>{row.phone}</td>
                    <td>{row.address}</td>
                    <td>{formatCurrency(row.dueAmount)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="panel rounded-3xl p-6">
        <h2 className="font-display text-2xl font-bold tracking-tight">
          Loaded customers
        </h2>
        <p className="mt-1 text-sm text-ink-soft">
          {client.customers.length} records for this client
        </p>
        {client.customers.length === 0 ? (
          <p className="mt-4 text-ink-soft">
            No customers yet. Import the demo Excel to populate this list.
          </p>
        ) : (
          <div className="table-wrap mt-4">
            <table className="data">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Due amount</th>
                </tr>
              </thead>
              <tbody>
                {client.customers.map((customer) => (
                  <tr key={customer.id}>
                    <td className="font-medium">{customer.name}</td>
                    <td>{customer.phone}</td>
                    <td>{customer.address}</td>
                    <td>{formatCurrency(customer.dueAmount)}</td>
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
