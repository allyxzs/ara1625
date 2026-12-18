// ARA 1625 — Human Body Systems Atlas: core analysis (zero dependencies).
export const AGENT = "ara1625";
export const PORT = 16250;
export const VERB = "atlas";
export const SCORE_UNIT = "%";
export const FIELD_KEYS: string[] = ["confidence", "structures", "hours"];

export interface Item { name: string; group: string; values: number[]; score: number; class_index: number }
export interface Summary { count: number; average: number; top: string; top_score: number; lowest: string; lowest_score: number; total_third: number; groups: number }
export interface Result { items: Item[]; summary: Summary; input?: unknown }

export function round2(x: number): number { return Math.round(x * 100) / 100; }

export function scoreOf(v: number[]): number {
  while (v.length < 4) v.push(1);
  return v[0];
}

export function classIndex(score: number): number {
  if (score >= 75) return 0;
  if (score >= 55) return 1;
  return 2;
}

export const CLASS_NAMES: Record<string, string[]> = {
  en: ["strong", "developing", "needs review"],
  pt: ["forte", "em desenvolvimento", "precisa revisar"],
  es: ["fuerte", "en desarrollo", "necesita repaso"],
};

export function analyze(input: unknown): Result {
  const doc = input as { items?: Record<string, unknown>[] };
  if (!doc || !Array.isArray(doc.items) || doc.items.length === 0) throw new Error("no items");
  const items: Item[] = doc.items.map((raw) => {
    const name = String(raw.name ?? "");
    if (!name) throw new Error("item without name");
    const group = String(raw.group ?? "general") || "general";
    const values = FIELD_KEYS.map((k) => {
      const v = Number(raw[k]);
      if (!Number.isFinite(v)) throw new Error("item " + name + ": missing numeric field " + k);
      return v;
    });
    if ((VERB === "cultures" || VERB === "growth") && values[values.length - 1] === 0)
      throw new Error("item " + name + ": days must be > 0");
    const score = round2(scoreOf([...values]));
    return { name, group, values, score, class_index: classIndex(score) };
  });
  const sorted = [...items].sort((x, y) => y.score - x.score);
  const summary: Summary = {
    count: items.length,
    average: round2(items.reduce((a, i) => a + i.score, 0) / items.length),
    top: sorted[0].name, top_score: sorted[0].score,
    lowest: sorted[sorted.length - 1].name, lowest_score: sorted[sorted.length - 1].score,
    total_third: round2(items.reduce((a, i) => a + i.values[2], 0)),
    groups: new Set(items.map((i) => i.group)).size,
  };
  return { items, summary, input };
}

export const DEMO_INPUT = {"items": [{"name": "Nervous", "group": "control", "confidence": 82, "structures": 3, "hours": 6}, {"name": "Cardiovascular", "group": "transport", "confidence": 76, "structures": 4, "hours": 5}, {"name": "Respiratory", "group": "exchange", "confidence": 68, "structures": 5, "hours": 4}, {"name": "Digestive", "group": "processing", "confidence": 59, "structures": 8, "hours": 3.5}, {"name": "Musculoskeletal", "group": "support", "confidence": 71, "structures": 6, "hours": 4.5}, {"name": "Immune", "group": "defense", "confidence": 44, "structures": 5, "hours": 2}]};

export function demo(): Result { return analyze(DEMO_INPUT); }

export function demoText(lang: string): string {
  const names: Record<string, string> = { en: "Human Body Systems Atlas", pt: "Atlas dos Sistemas do Corpo Humano", es: "Atlas de Sistemas del Cuerpo Humano" };
  if (!names[lang]) lang = "en";
  const res = demo();
  let out = "ARA 1625 — " + names[lang] + " (demo, 2026-12-18)\n";
  for (const it of res.items)
    out += "- " + it.name.padEnd(18) + it.score.toFixed(2).padStart(9) + " " + SCORE_UNIT.padEnd(5) + " " + CLASS_NAMES[lang][it.class_index] + "\n";
  out += res.summary.count + " entries · average " + res.summary.average.toFixed(2) + " · top " + res.summary.top + " · lowest " + res.summary.lowest + "\n";
  return out;
}
