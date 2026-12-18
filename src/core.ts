// Holiday Feast Planner core: main sizing, oven schedule, leftovers safety.
export interface FeastInput {
  guests: number; main: string; weight_kg: number; sides: number; serve_hour: number;
}
export interface FeastResult {
  main: string; guests: number; recommended_kg: number; cook_min: number;
  rest_min: number; total_oven_min: number; oven_start: string;
  servings_from_main: number; leftover_servings: number; sides_total_g: number;
  safe_temp_c: number; warnings: string[];
}

interface MainSpec { kgPerGuest: number; minPerKg: number; restMin: number; safeTempC: number }

const MAINS: Record<string, MainSpec> = {
  turkey:     { kgPerGuest: 0.45, minPerKg: 40, restMin: 30, safeTempC: 74 },
  ham:        { kgPerGuest: 0.35, minPerKg: 35, restMin: 20, safeTempC: 63 },
  roast_beef: { kgPerGuest: 0.30, minPerKg: 45, restMin: 25, safeTempC: 63 },
  nut_roast:  { kgPerGuest: 0.25, minPerKg: 50, restMin: 15, safeTempC: 74 },
  salmon:     { kgPerGuest: 0.20, minPerKg: 25, restMin: 10, safeTempC: 63 },
};

export function demoInput(): FeastInput {
  return { guests: 10, main: "turkey", weight_kg: 5.5, sides: 4, serve_hour: 19 };
}

const round1 = (v: number): number => Math.round(v * 10) / 10;

export function planFeast(input: FeastInput): FeastResult {
  const spec = MAINS[input.main];
  if (!spec) throw new Error("unknown main: " + input.main);
  if (!Number.isInteger(input.guests) || input.guests < 1 || input.guests > 200)
    throw new Error("guests must be an integer in [1, 200]");
  if (!(input.weight_kg > 0) || input.weight_kg > 30)
    throw new Error("weight_kg must be in (0, 30]");
  if (!Number.isInteger(input.sides) || input.sides < 0 || input.sides > 20)
    throw new Error("sides must be an integer in [0, 20]");
  if (!(input.serve_hour >= 0) || input.serve_hour >= 24)
    throw new Error("serve_hour must be in [0, 24)");
  const recommended = round1(input.guests * spec.kgPerGuest);
  const cookMin = Math.max(30, Math.round(input.weight_kg * spec.minPerKg));
  const total = cookMin + spec.restMin;
  const startMin = ((Math.round(input.serve_hour * 60) - total) % 1440 + 1440) % 1440;
  const ovenStart =
    String(Math.floor(startMin / 60)).padStart(2, "0") + ":" +
    String(startMin % 60).padStart(2, "0");
  const servings = Math.floor(input.weight_kg / spec.kgPerGuest);
  const leftovers = Math.max(0, servings - input.guests);
  const warnings: string[] = ["leftover_safety", "reheat"];
  if (input.weight_kg < recommended) warnings.push("small_main");
  if (leftovers > input.guests) warnings.push("lots_leftovers");
  if (input.sides > 6) warnings.push("oven_crowd");
  return {
    main: input.main, guests: input.guests, recommended_kg: recommended,
    cook_min: cookMin, rest_min: spec.restMin, total_oven_min: total,
    oven_start: ovenStart, servings_from_main: servings,
    leftover_servings: leftovers,
    sides_total_g: input.guests * input.sides * 120,
    safe_temp_c: spec.safeTempC, warnings,
  };
}
