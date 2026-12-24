import { programs, type Level } from "./data";
export interface Passport {
  nickname: string;
  stamps: string[];
  scores: Partial<Record<Level, number>>;
}
export const emptyPassport: Passport = { nickname: "", stamps: [], scores: {} };
export function safePassport(raw: string | null): Passport {
  try {
    const p = JSON.parse(raw || "null");
    if (!p || typeof p !== "object") return emptyPassport;
    return {
      nickname: typeof p.nickname === "string" ? p.nickname.slice(0, 24) : "",
      stamps: Array.isArray(p.stamps)
        ? [
            ...new Set<string>(
              p.stamps.filter(
                (id: unknown) =>
                  typeof id === "string" && programs.some((x) => x.id === id),
              ),
            ),
          ]
        : [],
      scores: Object.fromEntries(
        Object.entries(p.scores || {}).filter(
          ([key, v]) =>
            ["Beginner", "Intermediate", "Advanced"].includes(key) &&
            typeof v === "number" &&
            v >= 0 &&
            v <= 5,
        ),
      ),
    };
  } catch {
    return emptyPassport;
  }
}
export function addStamp(p: Passport, id: string): Passport {
  return !programs.some((x) => x.id === id) || p.stamps.includes(id)
    ? p
    : { ...p, stamps: [...p.stamps, id] };
}
export function stats(p: Passport) {
  const xp =
    p.stamps.length * 100 +
    Object.values(p.scores).reduce((a, b) => a + (b || 0) * 20, 0);
  return {
    xp,
    level: Math.floor(xp / 250) + 1,
    progress: Math.round((p.stamps.length / programs.length) * 100),
  };
}
export function localDate() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export function validBooking(
  program: string,
  date: string,
  time: string,
  people: number,
) {
  return (
    programs.some((p) => p.id === program) &&
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    date >= localDate() &&
    ["10:00", "11:30", "14:00", "15:30"].includes(time) &&
    Number.isInteger(people) &&
    people >= 1 &&
    people <= 12
  );
}
