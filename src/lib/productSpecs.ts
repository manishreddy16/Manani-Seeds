import type { Product } from "@/data/products";

/**
 * Presentation-only view of the spec fields already stored on each product.
 * Nothing here supplies a value: it only classifies what `products.ts` holds so
 * the page can never present an unconfirmed field as verified.
 *
 *   "pending"   value starts with "Placeholder"      -> shown as "To be confirmed"
 *   "provided"  anything else                         -> shown exactly as written
 *
 * When the owner replaces a placeholder in `products.ts` with a confirmed value,
 * that row switches to "provided" automatically; no component change needed.
 */
export type SpecState = "pending" | "provided";

export interface ProductSpecRow {
  key: "duration" | "yield" | "conditions";
  label: string;
  value: string;
  state: SpecState;
}

export function specState(value: string): SpecState {
  const v = value.trim().toLowerCase();
  if (v.startsWith("placeholder")) return "pending";
  return "provided";
}

export function getProductSpecRows(product: Product): ProductSpecRow[] {
  const rows: Array<Omit<ProductSpecRow, "state">> = [
    { key: "duration", label: "Duration", value: product.duration },
    { key: "yield", label: "Yield", value: product.yieldInfo },
    { key: "conditions", label: "Suitable conditions", value: product.suitableConditions },
  ];
  return rows.map((r) => ({ ...r, state: specState(r.value) }));
}
