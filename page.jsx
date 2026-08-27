"use client";
import { useEffect, useState, useCallback } from "react";
import { Stamp } from "./components/ui";
import Dashboard from "./components/Dashboard";
import FamilyDetail from "./components/FamilyDetail";
import MembersList from "./components/MembersList";
import MemberDetail from "./components/MemberDetail";
import RegisterForm from "./components/RegisterForm";
import AdminPanel from "./components/AdminPanel";
import { currentPeriod, periodLabel } from "@/lib/format";

const NAV = [
  { id: "dashboard", label: "Dashboard" },
  { id: "members", label: "Members" },
  { id: "register", label: "Register" },
  { id: "admin", label: "Admin" },
];

const DEFAULT_SETTINGS = {
  appName: "We Can",
  contributionAmount: 5000,
  currency: "RWF",
  cycle: "monthly",
};

export default function Page() {
  const [state, setState] = useState({
    settings: DEFAULT_SETTINGS,
    members: [],
    payments: [],
    usingKV: false,
  });
  const [admin, setAdmin] = useState({ isAdmin: false, configured: false });
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState("dashboard");
  const [openFamily, setOpenFamily] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const refresh = useCallback(async () => {
    const res = await fetch("/api/state");
    const data = await res.json();
    setState(data);
    setLoaded(true);
  }, []);

  const refreshAdmin = useCallback(async () => {
    const res = await fetch("/api/admin/check");
    const data = await res.json();
    setAdmin(data);
  }, []);

  useEffect(() => {
    refresh();
    refreshAdmin();
  }, [refresh, refreshAdmin]);

  if (!loaded) {
    return (
      <div style={{ padding: 60, textAlign: "center", color: "var(--muted)" }}>
        Loading your ledger…
      </div>
    );
  }

  const { settings, members, payments, usingKV } = state;
  const { isAdmin, configured } = admin;
  const period = currentPeriod(settings.cycle);

  async function handle401(res) {
    if (res.status === 401) {
      showToast("Please log in as admin first");
      return true;
    }
    return false;
  }

  async function registerMember({ name, phone, familyId }) {
    const res = await fetch("/api/members", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, familyId }),
    });
    const data = await res.json();
    if (!res.ok) return { error: data.error || "Something went wrong" };
    await refresh();
    return data;
  }

  async function removeMember(id) {
    const res = await fetch(`/api/members?id=${id}`, { method: "DELETE" });
    if (await handle401(res)) return;
    setSelectedMember(null);
    await refresh();
  }

  async function togglePeriodPaid(memberId, isPaid) {
    const res = isPaid
      ? await fetch(`/api/payments?memberId=${memberId}&period=${period}`, { method: "DELETE" })
      : await fetch("/api/payments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ memberId, amount: settings.contributionAmount, period }),
        });
    if (await handle401(res)) return;
    await refresh();
  }

  async function recordCustomPayment(memberId, amount) {
    const res = await fetch("/api/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ memberId, amount, period }),
    });
    if (await handle401(res)) return;
    await refresh();
  }

  async function updateSettings(patch) {
    const res = await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (await handle401(res)) return false;
    await refresh();
    return true;
  }

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", minHeight: "100vh", position: "relative" }}>
      <div
        style={{
          background: "var(--ink)",
          padding: "18px 24px",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <Stamp label={settings.appName.slice(0, 2).toUpperCase()} size={44} color="var(--gold)" tilt={-6} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 600,
              fontSize: 22,
              color: "#fff",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {settings.appName}
          </div>
          <div style={{ fontSize: 12, color: "#B9C4CE" }}>
            Family savings ledger · {periodLabel(period, settings.cycle)}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          background: "#fff",
          borderBottom: "1px solid var(--line)",
          padding: "0 8px",
          overflowX: "auto",
        }}
      >
        {NAV.map((n) => {
          const active = tab === n.id;
          return (
            <button
              key={n.id}
              onClick={() => {
                setTab(n.id);
                setOpenFamily(null);
                setSelectedMember(null);
              }}
              style={{
                padding: "14px 16px",
                background: "none",
                border: "none",
                borderBottom: active ? "2px solid var(--clay)" : "2px solid transparent",
                color: active ? "var(--clay)" : "var(--muted)",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              {n.label}
            </button>
          );
        })}
      </div>

      <div style={{ padding: 20 }}>
        {tab === "dashboard" && !openFamily && (
          <Dashboard
            settings={settings}
            members={members}
            payments={payments}
            period={period}
            onOpenFamily={setOpenFamily}
          />
        )}

        {tab === "dashboard" && openFamily && !selectedMember && (
          <FamilyDetail
            familyId={openFamily}
            members={members}
            payments={payments}
            settings={settings}
            period={period}
            onBack={() => setOpenFamily(null)}
            onTogglePaid={togglePeriodPaid}
            onOpenMember={setSelectedMember}
            isAdmin={isAdmin}
          />
        )}

        {tab === "members" && !selectedMember && (
          <MembersList members={members} payments={payments} settings={settings} onSelect={setSelectedMember} />
        )}

        {selectedMember && (
          <MemberDetail
            member={members.find((m) => m.id === selectedMember)}
            payments={payments.filter((p) => p.memberId === selectedMember)}
            settings={settings}
            onBack={() => setSelectedMember(null)}
            onRemove={removeMember}
            onRecordPayment={recordCustomPayment}
            isAdmin={isAdmin}
          />
        )}

        {tab === "register" && (
          <RegisterForm onRegister={registerMember} appName={settings.appName} members={members} />
        )}

        {tab === "admin" && (
          <AdminPanel
            settings={settings}
            onUpdate={updateSettings}
            memberCount={members.length}
            usingKV={usingKV}
            isAdmin={isAdmin}
            adminConfigured={configured}
            onLoggedIn={refreshAdmin}
            onLoggedOut={refreshAdmin}
          />
        )}
      </div>

      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: 16,
            left: "50%",
            transform: "translateX(-50%)",
            background: "var(--ink)",
            color: "#fff",
            padding: "10px 18px",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 500,
            zIndex: 50,
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
