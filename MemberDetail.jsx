"use client";
import { useState } from "react";
import { familyName } from "@/lib/families";
import { fmtMoney, fmtDate } from "@/lib/format";
import { Avatar, Button, Card, inputStyle } from "./ui";

export default function MemberDetail({
  member,
  payments,
  settings,
  onBack,
  onRemove,
  onRecordPayment,
  isAdmin,
}) {
  const [amount, setAmount] = useState(String(settings.contributionAmount || ""));
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!member) return null;
  const total = payments.reduce((s, p) => s + Number(p.amount || 0), 0);
  const sorted = [...payments].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div>
      <button
        onClick={onBack}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          background: "none",
          border: "none",
          color: "var(--muted)",
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
          marginBottom: 16,
          padding: 0,
        }}
      >
        ← Back
      </button>

      <Card style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          <Avatar name={member.name} />
          <div>
            <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 18 }}>{member.name}</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>
              {familyName(member.familyId)} · joined {fmtDate(member.joined)}
              {member.phone && ` · ${member.phone}`}
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid var(--line)", paddingTop: 12, display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 13, color: "var(--muted)" }}>Total contributed</span>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600 }}>
            {fmtMoney(total, settings.currency)}
          </span>
        </div>
      </Card>

      {isAdmin && (
        <Card style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10 }}>Record a payment</div>
          <div style={{ display: "flex", gap: 8 }}>
            <input style={inputStyle} type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
            <Button
              onClick={() => {
                if (Number(amount) > 0) onRecordPayment(member.id, amount);
              }}
              disabled={!(Number(amount) > 0)}
            >
              Record
            </Button>
          </div>
        </Card>
      )}

      <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10 }}>Payment history</div>
      {sorted.length === 0 ? (
        <Card style={{ color: "var(--muted)", textAlign: "center", padding: 20 }}>No payments recorded yet.</Card>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 20 }}>
          {sorted.map((p) => (
            <div
              key={p.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "8px 12px",
                background: "#fff",
                border: "1px solid var(--line)",
                borderRadius: 8,
                fontSize: 13,
              }}
            >
              <span>{fmtDate(p.date)}</span>
              <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600, color: "var(--green)" }}>
                +{fmtMoney(p.amount, settings.currency)}
              </span>
            </div>
          ))}
        </div>
      )}

      {isAdmin && (
        !confirmDelete ? (
          <Button variant="danger" onClick={() => setConfirmDelete(true)}>
            Remove member
          </Button>
        ) : (
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: 13, color: "var(--red)" }}>Remove {member.name} and their records?</span>
            <Button variant="danger" onClick={() => onRemove(member.id)}>
              Confirm
            </Button>
            <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
          </div>
        )
      )}
    </div>
  );
}
