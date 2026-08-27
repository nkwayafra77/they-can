"use client";

export function Stamp({ label, size = 64, tilt = -8, color = "var(--clay)" }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        border: `2px dashed ${color}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `rotate(${tilt}deg)`,
        flexShrink: 0,
        color,
        fontFamily: "'IBM Plex Mono', monospace",
        fontWeight: 600,
        fontSize: size * 0.22,
        letterSpacing: "0.03em",
        textAlign: "center",
        lineHeight: 1.1,
        padding: 4,
      }}
    >
      {label}
    </div>
  );
}

export function Card({ children, style, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "#fff",
        border: "1px solid var(--line)",
        borderRadius: 10,
        padding: "16px 18px",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function StatCard({ label, value, sub, accent }) {
  return (
    <Card style={{ flex: "1 1 140px", minWidth: 140 }}>
      <div
        style={{
          fontSize: 12,
          color: "var(--muted)",
          fontWeight: 500,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 24,
          fontWeight: 600,
          color: accent || "var(--charcoal)",
        }}
      >
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>
          {sub}
        </div>
      )}
    </Card>
  );
}

export function Avatar({ name }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div
      style={{
        width: 38,
        height: 38,
        borderRadius: "50%",
        background: "var(--parchment-dark)",
        color: "var(--ink)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 600,
        fontSize: 13,
        flexShrink: 0,
      }}
    >
      {initials || "?"}
    </div>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  style,
  type = "button",
  disabled,
}) {
  const base = {
    fontWeight: 600,
    fontSize: 14,
    padding: "10px 16px",
    borderRadius: 8,
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
  };
  const variants = {
    primary: { background: "var(--clay)", color: "#fff" },
    ghost: {
      background: "transparent",
      color: "var(--ink)",
      border: "1px solid var(--line)",
    },
    danger: {
      background: "transparent",
      color: "var(--red)",
      border: "1px solid #e3c6be",
    },
  };
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      style={{ ...base, ...variants[variant], ...style }}
    >
      {children}
    </button>
  );
}

export function Field({ label, children }) {
  return (
    <label style={{ display: "block", marginBottom: 14 }}>
      <div
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: "var(--muted)",
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      {children}
    </label>
  );
}

export const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid var(--line)",
  fontSize: 14,
  color: "var(--charcoal)",
  background: "#fff",
  outline: "none",
};
