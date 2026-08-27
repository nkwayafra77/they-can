export function currentPeriod(cycle) {
  const d = new Date();
  if (cycle === "weekly") {
    const jan1 = new Date(d.getFullYear(), 0, 1);
    const days = Math.floor((d - jan1) / 86400000);
    const week = Math.ceil((days + jan1.getDay() + 1) / 7);
    return `${d.getFullYear()}-W${String(week).padStart(2, "0")}`;
  }
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function periodLabel(period, cycle) {
  if (cycle === "weekly") {
    const [y, w] = period.split("-W");
    return `Week ${parseInt(w, 10)}, ${y}`;
  }
  const [y, m] = period.split("-");
  const d = new Date(parseInt(y, 10), parseInt(m, 10) - 1, 1);
  return d.toLocaleDateString(undefined, { month: "long", year: "numeric" });
}

export function fmtMoney(n, currency) {
  const num = Number(n) || 0;
  return `${currency} ${num.toLocaleString(undefined, {
    maximumFractionDigits: 0,
  })}`;
}

export function fmtDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
