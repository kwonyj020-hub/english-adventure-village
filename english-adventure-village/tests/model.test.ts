import { describe, it, expect } from "vitest";
import { programs, questions, places } from "../src/data";
import {
  safePassport,
  addStamp,
  stats,
  validBooking,
  localDate,
  emptyPassport,
} from "../src/model";
describe("village data", () => {
  it("includes the requested eight programs and twelve locations", () => {
    expect(programs).toHaveLength(8);
    expect(places).toHaveLength(12);
    expect(questions).toHaveLength(15);
    expect(new Set(programs.map((p) => p.id)).size).toBe(8);
  });
  it("maps all program references to valid programs", () => {
    expect(
      places.every(
        (p) => !p.program || programs.some((v) => v.id === p.program),
      ),
    ).toBe(true);
  });
});
describe("passport persistence", () => {
  it("handles corrupt data", () =>
    expect(safePassport("{invalid")).toEqual(emptyPassport));
  it("sanitizes duplicates and invalid stamps", () =>
    expect(
      safePassport(
        JSON.stringify({
          nickname: "demo",
          stamps: ["airport", "airport", "unknown"],
          scores: { Beginner: 5, Advanced: 9 },
        }),
      ),
    ).toEqual({
      nickname: "demo",
      stamps: ["airport"],
      scores: { Beginner: 5 },
    }));
  it("awards a stamp only once", () => {
    const first = addStamp(emptyPassport, "airport");
    expect(addStamp(first, "airport")).toEqual(first);
    expect(stats(first)).toEqual({ xp: 100, level: 1, progress: 13 });
  });
  it("awards full progress at eight stamps", () =>
    expect(
      stats({ ...emptyPassport, stamps: programs.map((p) => p.id) }).progress,
    ).toBe(100));
});
describe("reservation", () => {
  it("accepts valid selections", () =>
    expect(validBooking("airport", localDate(), "10:00", 2)).toBe(true));
  it("rejects invalid date, time, count or program", () => {
    expect(validBooking("airport", "2000-01-01", "10:00", 2)).toBe(false);
    expect(validBooking("airport", localDate(), "invalid", 2)).toBe(false);
    expect(validBooking("airport", localDate(), "10:00", 13)).toBe(false);
    expect(validBooking("unknown", localDate(), "10:00", 2)).toBe(false);
  });
});
