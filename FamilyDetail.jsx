"use client";
import { familyName } from "@/lib/families";
import { fmtMoney } from "@/lib/format";
import { Avatar, Card } from "./ui";

export default function FamilyDetail({
  familyId,
  members,
  payments,
  settings,
  period,
  onBack,
  onTogglePaid,
  onOpenMember,
  isAdmin,
}) {
  const famMembers = members.filter((m) => m.familyId === familyId);
  const paidIds = new Set(
    payments.filter((p) => p.period === period).map((p) => p.memberId)
  );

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
        ← Back to dashboard
      </button>

      <div
        style={{
          fontFamily: "'Fraunces', serif",
          fontSize: 18,
          fontWeight: 600,
          marginBottom: 14,
        }}
      >
        {familyName(familyId)}
      </div>

      {famMembers.length === 0 ? (
        <Card style={{ textAlign: "center", color: "var(--muted)", padding: 30 }}>
          No one has registered into this family yet.
        </Card>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {famMembers.map((m) => {
            const paid = paidIds.has(m.id);
            return (
              <Card key={m.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px" }}>
                <div
                  style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0, cursor: "pointer" }}
                  onClick={() => onOpenMember(m.id)}
                >
                  <Avatar name={m.name} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{m.name}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>
                      {fmtMoney(settings.contributionAmount, settings.currency)} due
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => isAdmin && onTogglePaid(m.id, paid)}
                  disabled={!isAdmin}
                  title={isAdmin ? undefined : "Log in as admin to record payments"}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "7px 12px",
                    borderRadius: 20,
                    border: paid ? "1px solid var(--green)" : "1px solid var(--line)",
                    background: paid ? "var(--green-light)" : "#fff",
                    color: paid ? "var(--green)" : "var(--muted)",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: isAdmin ? "pointer" : "default",
                    opacity: isAdmin ? 1 : 0.7,
                  }}
                >
                  {paid ? "✓ Paid" : "✕ Unpaid"}
                </button>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
