import type { CompareItem, ItemSpec } from "./types";
import { normalize } from "./format";

/** Nomes de especificação com valor, na ordem em que aparecem no comparativo. */
export function specLabels(items: CompareItem[]): string[] {
  const map = new Map<string, string>();
  for (const it of items)
    for (const s of it.specs || []) {
      const k = normalize(s.label);
      if (k && s.value && !map.has(k)) map.set(k, s.label);
    }
  return [...map.values()];
}

/** Mesma ordem em todos os itens, para comparar linha a linha. */
export function sortSpecs(specs: ItemSpec[], labels: string[]): ItemSpec[] {
  const order = labels.map(normalize);
  const pos = (s: ItemSpec) => {
    const i = order.indexOf(normalize(s.label));
    return i < 0 ? order.length : i;
  };
  return [...specs].sort((a, b) => pos(a) - pos(b));
}

export const specText = (s: ItemSpec) => [s.label, s.value].filter(Boolean).join(": ");
