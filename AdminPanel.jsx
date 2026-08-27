"use client";
import { useEffect, useState } from "react";
import { Button, Card, Field, inputStyle } from "./ui";

export default function AdminPanel({
  settings,
  onUpdate,
  memberCount,
  usingKV,
  isAdmin,
  adminConfigured,
  onLoggedIn,
  onLoggedOut,
}) {
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);

  useEffect(() => setForm(settings), [settings]);

  async function save() {
    const ok = await onUpdate({
      appName: form.appName,
      contributionAmount: Number(form.contributionAmount) || 0,
      currency: form.currency,
      cycle: form.cycle,
    });
    if (ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  }

  async function login() {
    setLoginError("");
    setLoggingIn(true);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    setLoggingIn(false);
    if (!res.ok) {
      setLoginError(data.error || "Incorrect password");
      return;
    }
    setPassword("");
    onLoggedIn();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    onLoggedOut();
  }

  async function resetAll() {
    setResetting(true);
    const res = await fetch("/api/admin/reset", { method: "POST" });
    setResetting(false);
    setConfirmReset(false);
    if (res.ok) window.location.reload();
  }

  async function exportData() {
    const res = await fetch("/api/admin/export");
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wecan-data-export.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!isAdmin) {
    return (
      <Card style={{ maxWidth: 380 }}>
        <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 17, marginBottom: 4 }}>
          Admin login
        </div>
        <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 18 }}>
          Enter the admin password to manage settings, payments, and members.
        </div>

        {!adminConfigured && (
          <div
            style={{
              background: "#FBEFE7",
              border: "1px solid #E3C6BE",
              color: "var(--clay-dark)",
              fontSize: 13,
              borderRadius: 8,
              padding: "10px 12px",
              marginBottom: 14,
            }}
          >
            No admin password is configured yet. Add an <code>ADMIN_PASSWORD</code> environment
            variable in your Vercel project settings, then redeploy.
          </div>
        )}

        <Field label="Password">
          <input
            style={inputStyle}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && login()}
            placeholder="••••••••"
          />
        </Field>

        {loginError && <div style={{ color: "var(--red)", fontSize: 13, marginBottom: 12 }}>{loginError}</div>}

        <Button onClick={login} disabled={loggingIn || !password}>
          {loggingIn ? "Checking…" : "Log in"}
        </Button>
      </Card>
    );
  }

  return (
    <div>
      {!usingKV && (
        <Card
          style={{
            marginBottom: 16,
            background: "#FBEFE7",
            border: "1px solid #E3C6BE",
            color: "var(--clay-dark)",
            fontSize: 13,
          }}
        >
          Storage isn't connected yet — data is only kept in memory on this server and will
          reset on redeploy. Add Vercel KV / Redis from your project's Storage tab, then redeploy.
        </Card>
      )}

      <Card style={{ maxWidth: 460, marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 17, marginBottom: 4 }}>
              Group settings
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 18 }}>
              {memberCount} member{memberCount === 1 ? "" : "s"} registered across all families.
            </div>
          </div>
          <Button variant="ghost" onClick={logout} style={{ fontSize: 12, padding: "6px 10px" }}>
            Log out
          </Button>
        </div>

        <Field label="App name">
          <input style={inputStyle} value={form.appName} onChange={(e) => setForm({ ...form, appName: e.target.value })} />
        </Field>

        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ flex: 1 }}>
            <Field label="Contribution amount">
              <input
                style={inputStyle}
                type="number"
                min="0"
                value={form.contributionAmount}
                onChange={(e) => setForm({ ...form, contributionAmount: e.target.value })}
              />
            </Field>
          </div>
          <div style={{ flex: 1 }}>
            <Field label="Currency">
              <input style={inputStyle} value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} />
            </Field>
          </div>
        </div>

        <Field label="Collection cycle">
          <select style={inputStyle} value={form.cycle} onChange={(e) => setForm({ ...form, cycle: e.target.value })}>
            <option value="monthly">Monthly</option>
            <option value="weekly">Weekly</option>
          </select>
        </Field>

        <Button onClick={save}>{saved ? "Saved ✓" : "Save settings"}</Button>
      </Card>

      <Card style={{ maxWidth: 460 }}>
        <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 17, marginBottom: 4 }}>
          Manage data
        </div>
        <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 16 }}>
          Download a full backup, or wipe all members and payments.
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Button variant="ghost" onClick={exportData}>
            Export data (.json)
          </Button>
          {!confirmReset ? (
            <Button variant="danger" onClick={() => setConfirmReset(true)}>
              Reset all data
            </Button>
          ) : (
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: 13, color: "var(--red)" }}>
                This deletes every member and payment. Are you sure?
              </span>
              <Button variant="danger" onClick={resetAll} disabled={resetting}>
                {resetting ? "Resetting…" : "Yes, reset"}
              </Button>
              <Button variant="ghost" onClick={() => setConfirmReset(false)}>
                Cancel
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
