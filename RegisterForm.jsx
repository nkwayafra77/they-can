"use client";
import { useState } from "react";
import { FAMILIES } from "@/lib/families";
import { Avatar, Button, Card, Field, inputStyle } from "./ui";

export default function RegisterForm({ onRegister, appName, members }) {
  const [familyId, setFamilyId] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit() {
    setError("");
    setSuccess("");
    if (!name.trim()) {
      setError("Enter your name first");
      return;
    }
    if (!familyId) {
      setError("Choose a family to join");
      return;
    }
    setSubmitting(true);
    const result = await onRegister({ name, phone, familyId });
    setSubmitting(false);
    if (result?.error) {
      setError(result.error);
      return;
    }
    setSuccess(`Welcome, ${name.trim()}! You've joined the group.`);
    setName("");
    setPhone("");
  }

  const familyMembers = familyId ? members.filter((m) => m.familyId === familyId) : [];

  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
      <Card style={{ maxWidth: 460, flex: "1 1 320px" }}>
        <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 17, marginBottom: 4 }}>
          Join {appName}
        </div>
        <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 18 }}>
          Pick your family and register yourself in.
        </div>

        <Field label="Your family">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {FAMILIES.map((f) => {
              const active = familyId === f.id;
              const count = members.filter((m) => m.familyId === f.id).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFamilyId(f.id)}
                  style={{
                    padding: "10px 10px",
                    borderRadius: 8,
                    border: active ? "1.5px solid var(--clay)" : "1px solid var(--line)",
                    background: active ? "#FBEFE7" : "#fff",
                    color: active ? "var(--clay-dark)" : "var(--charcoal)",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  {f.name}
                  <div style={{ fontSize: 11, fontWeight: 500, color: "var(--muted)", marginTop: 2 }}>
                    {count} member{count === 1 ? "" : "s"}
                  </div>
                </button>
              );
            })}
          </div>
        </Field>

        <Field label="Full name">
          <input
            style={inputStyle}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jean-Paul Uwimana"
          />
        </Field>

        <Field label="Phone (optional)">
          <input
            style={inputStyle}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="078 000 0000"
          />
        </Field>

        {error && <div style={{ color: "var(--red)", fontSize: 13, marginBottom: 12 }}>{error}</div>}
        {success && <div style={{ color: "var(--green)", fontSize: 13, marginBottom: 12 }}>{success}</div>}

        <Button onClick={submit} disabled={submitting}>
          {submitting ? "Joining…" : "Register me"}
        </Button>
      </Card>

      <Card style={{ flex: "1 1 260px", minWidth: 240 }}>
        <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10 }}>
          {familyId
            ? `Already in this family (${familyMembers.length})`
            : "Select a family to see who's already in it"}
        </div>
        {familyId && familyMembers.length === 0 && (
          <div style={{ fontSize: 13, color: "var(--muted)" }}>
            No one has joined this family yet — be the first!
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {familyMembers.map((m) => (
            <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar name={m.name} />
              <span style={{ fontSize: 13, fontWeight: 500 }}>{m.name}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
