import { expect, test } from "@playwright/test";

const VALID_ROUTES = [
  "/",
  "/projects",
  "/projects/pokenexus",
  "/projects/portfolio",
  "/contact",
];

test.describe("Navigation, Theme Toggle, SkipLink, Images, Overflow, and 404", () => {
  test("valid routes load with HTTP 200, no horizontal overflow, real images, and zero console/network errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (error) => {
      pageErrors.push(error.message);
    });
    page.on("response", (response) => {
      if (response.status() >= 400) {
        failedResponses.push(`${response.status()} ${response.url()}`);
      }
    });

    for (const route of VALID_ROUTES) {
      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status(), `Expected 200 for ${route}`).toBe(200);
      await expect(page.locator("#main-content")).toBeVisible();

      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(hasOverflow, `Horizontal overflow detected on ${route}`).toBe(false);
    }

    // Verify real images load properly on / (avatar.jpg & pokenexus.png)
    await page.goto("/", { waitUntil: "networkidle" });
    const avatarImg = page.locator('img[alt="Nguyễn Quốc Khánh"]');
    await expect(avatarImg).toBeVisible();
    const avatarLoaded = await avatarImg.evaluate((el) => {
      const img = el as HTMLImageElement;
      return img.complete && img.naturalWidth > 0;
    });
    expect(avatarLoaded).toBe(true);

    const homePokeImg = page.locator('img[alt="PokeNexus"]');
    await homePokeImg.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        homePokeImg.evaluate((el) => {
          const img = el as HTMLImageElement;
          return img.complete && img.naturalWidth > 0;
        }),
      )
      .toBe(true);

    // Verify real image loads properly on /projects
    await page.goto("/projects", { waitUntil: "networkidle" });
    const projectsPokeImg = page.locator('img[alt="PokeNexus"]');
    await projectsPokeImg.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        projectsPokeImg.evaluate((el) => {
          const img = el as HTMLImageElement;
          return img.complete && img.naturalWidth > 0;
        }),
      )
      .toBe(true);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);
  });

  test("skip link receives focus on the FIRST Tab press and jumps to main content", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const skipLink = page.locator('a[href="#main-content"]');
    await page.keyboard.press("Tab");
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toContainText("Bỏ qua đến nội dung chính");

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main-content$/);
  });

  test("header and mobile navigation work across viewports", async ({
    page,
  }, testInfo) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const isMobile = testInfo.project.name.includes("mobile");

    if (isMobile) {
      const openMenuButton = page.getByRole("button", { name: "Mở menu" });
      await expect(openMenuButton).toBeVisible();
      await openMenuButton.click();

      const drawer = page.getByRole("dialog", { name: "Menu điều hướng" });
      await expect(drawer).toBeVisible();

      await page.keyboard.press("Escape");
      await expect(drawer).toBeHidden();

      await openMenuButton.click();
      await expect(drawer).toBeVisible();
      await drawer.getByRole("link", { name: "Dự án" }).click();
      await expect(page).toHaveURL(/\/projects$/);
      await expect(drawer).toBeHidden();
    } else {
      const nav = page.locator("header nav");
      await nav.getByRole("link", { name: "Dự án" }).click();
      await expect(page).toHaveURL(/\/projects$/);
      await expect(
        nav.getByRole("link", { name: "Dự án" }),
      ).toHaveAttribute("aria-current", "page");

      await nav.getByRole("link", { name: "Liên hệ" }).click();
      await expect(page).toHaveURL(/\/contact$/);
      await expect(
        nav.getByRole("link", { name: "Liên hệ" }),
      ).toHaveAttribute("aria-current", "page");

      await nav.getByRole("link", { name: "Trang chủ" }).click();
      await expect(page).toHaveURL(/\/$/);
    }
  });

  test("defaults to Light theme on fresh load, toggles to Dark, and persists across reload", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await page.evaluate(() => window.localStorage.clear());
    await page.reload({ waitUntil: "domcontentloaded" });

    const html = page.locator("html");
    const initialHasDark = await html.evaluate((el) =>
      el.classList.contains("dark"),
    );
    expect(initialHasDark).toBe(false);

    const toggleButton = page.locator(
      'button[aria-label*="Chuyển sang giao diện"]',
    );
    await toggleButton.click();

    const afterClickHasDark = await html.evaluate((el) =>
      el.classList.contains("dark"),
    );
    expect(afterClickHasDark).toBe(true);

    const storedTheme = await page.evaluate(() =>
      window.localStorage.getItem("theme"),
    );
    expect(storedTheme).toBe("dark");

    await page.reload({ waitUntil: "domcontentloaded" });
    const afterReloadHasDark = await html.evaluate((el) =>
      el.classList.contains("dark"),
    );
    expect(afterReloadHasDark).toBe(true);
  });

  test("unknown route renders interactive 404 with terminal, mini-game, no overflow, and 0 console errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (error) => {
      pageErrors.push(error.message);
    });

    const response = await page.goto("/khong-ton-tai-404", {
      waitUntil: "networkidle",
    });
    expect(response?.status()).toBe(404);
    await expect(page.getByText("404 / NOT FOUND")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Không tìm thấy trang" }),
    ).toBeVisible();

    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow).toBe(false);

    // Terminal command execution
    const terminalInput = page.locator("#terminal-command-input");
    await terminalInput.fill("whoami");
    await page.getByRole("button", { name: "Chạy", exact: true }).click();
    await expect(page.locator("#panel-terminal")).toContainText(
      "Nguyễn Quốc Khánh (NgKhnh)",
    );

    await page.getByRole("button", { name: "projects", exact: true }).click();
    await expect(page.locator("#panel-terminal")).toContainText("PokeNexus");

    // Toggle to Bug Dodge Mini-Game tab
    const gameTab = page.getByRole("tab", { name: /bug dodge/i });
    await gameTab.click();
    await expect(gameTab).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("#panel-game")).toBeVisible();
    await expect(page.locator("#panel-game canvas")).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);

    await page.getByRole("link", { name: "Về trang chủ" }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});
