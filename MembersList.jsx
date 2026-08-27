"use client";
import { useState } from "react";
import { familyName } from "@/lib/families";
import { fmtMoney, fmtDate } from "@/lib/format";
import { Avatar, Card, inputStyle } from "./ui";

export default function MembersList({ members, payments, settings, onSelect }) {
  const [query, setQuery] = useState("");
  const filtered = members.filter(
    (m) =>
      m.name.toLowerCase().includes(query.toLowerCase()) ||
      familyName(m.familyId).toLowerCase().includes(query.toLowerCase())
  );

  function memberTotal(id) {
    return payments.filter((p) => p.memberId === id).reduce((s, p) => s + Number(p.amount || 0), 0);
  }

  return (
    <div>
      <input
        style={{ ...inputStyle, marginBottom: 16 }}
        placeholder="Search by name or family"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {filtered.length === 0 ? (
        <Card style={{ textAlign: "center", color: "var(--muted)", padding: 30 }}>
          {members.length === 0 ? "No one has registered yet." : "No members match that search."}
        </Card>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.map((m) => (
            <Card key={m.id} onClick={() => onSelect(m.id)} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Avatar name={m.name} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{m.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>
                  {familyName(m.familyId)} · joined {fmtDate(m.joined)}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600, fontSize: 14 }}>
                  {fmtMoney(memberTotal(m.id), settings.currency)}
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)" }}>total paid</div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
