import { test, expect } from "@playwright/test";
test("all pages render and deep links survive refresh", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const path of [
    "",
    "about",
    "programs",
    "programs/airport",
    "map",
    "passport",
    "quiz",
    "gallery",
    "reservation",
    "notice",
    "faq",
    "missing",
  ]) {
    await page.goto("/#/" + path);
    await expect(page.locator("main h1")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth + 1,
    );
    expect(overflow, path).toBe(false);
  }
  await page.reload();
  await expect(page.getByText("404", { exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});
test("filter programs, complete mission, persist passport, toggle language", async ({
  page,
}) => {
  await page.goto("/#/programs");
  await page.getByPlaceholder("프로그램 검색").fill("Airport");
  await expect(page.locator(".program-card")).toHaveCount(1);
  await page.locator(".program-card h3 a").click();
    await expect(page.getByRole("checkbox")).toHaveCount(3);
  for (const checkbox of await page.getByRole("checkbox").all())
    await checkbox.check();
  await page.getByRole("button", { name: "미션 완료 · 스탬프 받기" }).click();
  await expect(page.getByRole("status")).toContainText("축하합니다");
  await page.goto("/#/passport");
  await expect(page.locator(".passport-metrics")).toContainText("1/8");
  await page.reload();
  await expect(page.locator(".passport-metrics")).toContainText("1/8");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await expect(page.locator("main h1")).toContainText("Your English passport");
});
test("map, quiz and reservation flow", async ({ page }) => {
  await page.goto("/#/map");
  await page.getByRole("button", { name: "Space Center", exact: true }).click();
  await expect(page.locator(".map-detail h3")).toHaveText("Space Center");
  await page.goto("/#/quiz");
  await page.getByRole("button", { name: "퀴즈 시작" }).first().click();
  for (let i = 0; i < 5; i++) {
    await page.locator(".answers button").nth([1, 1, 1, 2, 1][i]).click();
    await page
      .getByRole("button", { name: i === 4 ? "결과 보기" : "다음 문제" })
      .click();
  }
  await expect(page.locator(".big-score")).toHaveText("5/5");
  await page.goto("/#/reservation?program=airport");
  await page.getByRole("button", { name: "다음" }).click();
  const date = new Date();
  date.setDate(date.getDate() + 1);
  await page.locator("input[type=date]").fill(date.toISOString().slice(0, 10));
  await page.locator(".quiz-panel select").selectOption("10:00");
  await page.getByRole("button", { name: "다음" }).click();
  await page.getByRole("button", { name: "인원 증가" }).click();
  await page.getByRole("button", { name: "다음" }).click();
  await page.getByRole("button", { name: "시뮬레이션 완료" }).click();
  await expect(
    page.getByRole("heading", { name: "예약 시뮬레이션 완료" }),
  ).toBeVisible();
});
