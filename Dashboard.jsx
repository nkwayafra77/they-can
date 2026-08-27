"use client";
import { FAMILIES } from "@/lib/families";
import { fmtMoney } from "@/lib/format";
import { Card, StatCard } from "./ui";

export default function Dashboard({
  settings,
  members,
  payments,
  period,
  onOpenFamily,
}) {
  const totalCollected = payments.reduce((s, p) => s + Number(p.amount || 0), 0);
  const periodPayments = payments.filter((p) => p.period === period);
  const periodCollected = periodPayments.reduce((s, p) => s + Number(p.amount || 0), 0);
  const periodExpected = members.length * Number(settings.contributionAmount || 0);
  const pct = periodExpected > 0 ? Math.round((periodCollected / periodExpected) * 100) : 0;
  const paidIds = new Set(periodPayments.map((p) => p.memberId));

  return (
    <div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
        <StatCard label="Members" value={members.length} />
        <StatCard label="Total collected" value={fmtMoney(totalCollected, settings.currency)} accent="var(--green)" />
        <StatCard
          label={`This ${settings.cycle === "weekly" ? "week" : "month"}`}
          value={fmtMoney(periodCollected, settings.currency)}
          sub={`of ${fmtMoney(periodExpected, settings.currency)} expected · ${pct}%`}
          accent="var(--clay)"
        />
      </div>

      <div
        style={{
          fontFamily: "'Fraunces', serif",
          fontSize: 16,
          fontWeight: 600,
          marginBottom: 10,
          color: "var(--ink)",
        }}
      >
        Families
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 10,
        }}
      >
        {FAMILIES.map((f) => {
          const famMembers = members.filter((m) => m.familyId === f.id);
          const famPaid = famMembers.filter((m) => paidIds.has(m.id)).length;
          const famCollected = payments
            .filter((p) => p.period === period && famMembers.some((m) => m.id === p.memberId))
            .reduce((s, p) => s + Number(p.amount || 0), 0);
          return (
            <Card key={f.id} onClick={() => onOpenFamily(f.id)}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{f.name}</div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>
                {famMembers.length} member{famMembers.length === 1 ? "" : "s"} · {famPaid} paid this{" "}
                {settings.cycle === "weekly" ? "week" : "month"}
              </div>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600, color: "var(--green)" }}>
                {fmtMoney(famCollected, settings.currency)}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
