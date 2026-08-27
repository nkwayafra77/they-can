export const FAMILIES = [
  { id: "tigers", name: "Tigers Family" },
  { id: "gentle-giants", name: "Gentle Giants Family" },
  { id: "kind-souls", name: "Kind Souls Family" },
  { id: "little-lights", name: "Little Lights Family" },
  { id: "golden-hearts", name: "Golden Hearts Family" },
  { id: "faith-walkers", name: "Faith Walkers Family" },
  { id: "warriors", name: "Warriors Family" },
  { id: "victorious", name: "Victorious Family" },
  { id: "anointed", name: "Anointed Family" },
  { id: "solidarity", name: "Solidarity Family" },
];

export function familyName(id) {
  const f = FAMILIES.find((f) => f.id === id);
  return f ? f.name : "Unknown family";
}
