import { expect, open, test } from "nsh/test";

test("catalog navigates to the Button demo and counts presses", async () => {
  const app = await open("./App.tsx");
  expect(app.texts()).toContain("Interfaces that\nmove with intent.");
  await app.press("Components");
  await app.press("Button");
  expect(app.texts()).toContain("Pressed 0");
  await app.press("Pressed 0");
  await app.press("Pressed 1");
  expect(app.texts()).toContain("Pressed 2");
});

test("search filters the catalog", async () => {
  const app = await open("./App.tsx");
  await app.type("Search components", "switch");
  expect(app.texts()).toContain("Switch");
});

test("micro-interactions: LikeButton toggles and rolls the count", async () => {
  const app = await open("./App.tsx");
  await app.press("Micro Interactions");
  await app.press("Like Button");
  // The count rolls up from 0 through AnimatedNumber; wait for it to land.
  await app.waitFor("128", { timeout: 4000 });
  expect(app.texts()).toContain("128");
  await app.press("Like");
  await app.waitFor("129", { timeout: 4000 });
  expect(app.texts()).toContain("129");
});

test("share popover opens and reports the picked action", async () => {
  const app = await open("./App.tsx");
  await app.press("Micro Interactions");
  await app.press("Share Button");
  await app.press("Share");
  await app.press("Copy link");
  expect(app.texts()).toContain("Last action: copy");
});

test("toast stack shows a pushed toast", async () => {
  const app = await open("./App.tsx");
  await app.press("Components");
  await app.press("Animated Toast Stack");
  await app.press("Success");
  await app.waitFor("Saved", { timeout: 4000 });
  expect(app.texts()).toContain("Saved");
});

test("command palette opens and picks a command", async () => {
  const app = await open("./App.tsx");
  await app.press("Blocks");
  await app.press("Command Palette");
  await app.press("Search…");
  await app.press("Settings");
  expect(app.texts()).toContain("Picked: settings");
});

test("prompt input sends the typed message", async () => {
  const app = await open("./App.tsx");
  await app.press("AI Agents");
  await app.press("Prompt Input");
  await app.type("Message", "hello nsh");
  await app.press("Send message");
  expect(app.texts()).toContain("hello nsh");
});

test("charts category opens the line chart demo", async () => {
  const app = await open("./App.tsx");
  await app.press("Charts");
  await app.press("Line Chart");
  expect(app.texts()).toContain("Weekly revenue");
});

test("mines reveals a gem on a safe tile", async () => {
  const app = await open("./App.tsx");
  await app.press("Casino");
  await app.press("Mines");
  await app.press("Start round");
  await app.press("Tile 1");
  expect(app.texts()).toContain("💎");
});

test("swipe deck advances on Like", async () => {
  const app = await open("./App.tsx");
  await app.press("Blocks");
  await app.press("Swipe Deck");
  expect(app.texts()).toContain("Design in Figma");
  await app.press("Like");
  expect(app.texts()).toContain("Ship the port");
});

test("theme toggle flips appearance in a single press", async () => {
  const app = await open("./App.tsx");
  const themeName = () => {
    const walk = (node: { name: string; children: { name: string; children: never[] }[] }): string | null => {
      if (node.name.startsWith("Theme:")) return node.name;
      for (const child of node.children) {
        const found = walk(child);
        if (found) return found;
      }
      return null;
    };
    return walk(app.accessibility() as never);
  };
  const before = themeName();
  expect(before === "Theme: Light theme" || before === "Theme: Dark theme").toBe(true);
  await app.press(before as string);
  const after = themeName();
  expect(after).toBe(before === "Theme: Light theme" ? "Theme: Dark theme" : "Theme: Light theme");
  await app.press(after as string);
  expect(themeName()).toBe(before);
});

test("date range picker opens and picks a range", async () => {
  const app = await open("./App.tsx");
  await app.press("Components");
  await app.press("Date Range Picker");
  await app.press("Date range");
  await app.press("2026-12-20");
  await app.press("2026-12-25");
  expect(app.texts()).toContain("2026-12-20 → 2026-12-25");
});

test("a synthesized sound loads and plays through native Sound", async () => {
  const app = await open("./App.tsx");
  await app.press("Sounds");
  await app.press("Tap Sound");
  await app.press("Play Tap sound");
  const commands = app.audio().map((call) => call.command);
  expect(commands).toContain("play");
});
