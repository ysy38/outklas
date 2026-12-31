import { describe, expect, it } from "vitest";
import { countdownText, daysUntil, finishedFamilies, nextSittingByFamily, sittingsForFamilies, upcomingSittings } from "./exam-calendar";

const ref = new Date("2027-10-01T12:00:00+03:00");

describe("exam calendar", () => {
  it("counts Istanbul calendar days to the ÖSYM dates", () => {
    expect(daysUntil("2027-11-21", ref)).toBe(51);
    expect(daysUntil("2027-12-18", ref)).toBe(78);
    expect(daysUntil("2027-11-21", new Date("2027-10-01T22:00:00Z"))).toBe(50);
  });

  it("lists only sittings that have not passed", () => {
    const names = upcomingSittings(ref).map((sitting) => sitting.name);
    expect(names).toEqual(["YDS 2027/2", "e-YDS 2027/12"]);
    expect(finishedFamilies(ref).map((row) => row.family)).toEqual(["yokdil", "eyokdil"]);
    expect(countdownText(0)).toBe("bugün");
    expect(countdownText(12)).toBe("12 gün kaldı");
  });

  it("returns the next sitting per family and filters family tables chronologically", () => {
    const jan = new Date("2027-01-01T12:00:00+03:00");
    expect(nextSittingByFamily(jan).map((row) => row.sitting?.name)).toEqual([
      "YDS 2027/1",
      "e-YDS 2027/1",
      "YÖKDİL 2027/1",
      "e-YÖKDİL 2027/1",
    ]);
    expect(sittingsForFamilies(["eyds"], jan).map((row) => row.name)).toEqual([
      "e-YDS 2027/1",
      "e-YDS 2027/2",
      "e-YDS 2027/4",
      "e-YDS 2027/6",
      "e-YDS 2027/10",
      "e-YDS 2027/12",
    ]);
  });
});
