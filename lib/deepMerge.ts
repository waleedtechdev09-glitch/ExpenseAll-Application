const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v) &&
  Object.getPrototypeOf(v) === Object.prototype;

/**
 * Overlay saved (JSON) content on top of the code defaults.
 * - Objects merge key by key, so new fields added in code still show up.
 * - Arrays take the saved length; each item merges with the default at the
 *   same index, so non-JSON fields (e.g. Lucide icons) are kept.
 */
export function deepMerge<T>(defaults: T, saved: unknown): T {
  if (saved === undefined || saved === null) return defaults;

  if (Array.isArray(defaults)) {
    if (!Array.isArray(saved)) return defaults;
    return saved.map((item, i) => deepMerge(defaults[i] ?? item, item)) as T;
  }

  if (isPlainObject(defaults)) {
    if (!isPlainObject(saved)) return defaults;
    const out: Record<string, unknown> = { ...defaults };
    for (const [k, v] of Object.entries(saved)) {
      out[k] = k in defaults ? deepMerge((defaults as Record<string, unknown>)[k], v) : v;
    }
    return out as T;
  }

  if (defaults === undefined) return saved as T;
  return typeof saved === typeof defaults ? (saved as T) : defaults;
}

/** Strip values that can't be stored as JSON (functions, React components). */
export function toJsonSafe(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(toJsonSafe);
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (typeof v === "function") continue;
      if (typeof v === "object" && v !== null && !Array.isArray(v) && !isPlainObject(v)) continue;
      out[k] = toJsonSafe(v);
    }
    return out;
  }
  return value;
}
