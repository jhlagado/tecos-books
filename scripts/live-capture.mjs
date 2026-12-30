// Replay the book on a fresh Workbench LIVE test card.
import { createRequire } from 'node:module';
import { readFileSync } from "node:fs";
import { resolve } from 'node:path';
const { chromium } = createRequire(resolve(process.env.TECOS ?? '../tecos', 'package.json'))('playwright');
import assert from "node:assert/strict";
const launch = () => chromium.launch({
  channel: "chrome",
  headless: true,
  args: [
    "--disable-extensions", "--disable-component-update", "--disable-sync", "--disable-features=Translate,OptimizationHints,MediaRouter", "--no-first-run", "--disk-cache-size=1",
    "--single-process", "--no-zygote", "--disable-dev-shm-usage", "--disable-background-networking",
    "--disable-gpu",
    "--renderer-process-limit=1",
    "--js-flags=--max-old-space-size=64",
  ],
});
let browser = await launch(), p;
const url=process.argv[2] ?? "https://workbench.tec-os.org/live/";
const sleep = (n) => p.waitForTimeout(n);
const log = console.log;
const lcd = () => p.getByTestId("lcd").textContent({ timeout: 1200 });
const screen = () =>
  p.evaluate(() =>
    globalThis.tecos?.screen().map((s) => s.trimEnd()).filter((l) => l.trim())
  );
const prompt = () =>
  p.waitForFunction(
    () =>
      /A:SYSTEM>$/.test(
        globalThis.tecos?.screen().filter((l) => l.trim()).at(-1)?.trim() ?? "",
      ),
    null,
    { timeout: 45000 },
  );
async function page() {
  p = await browser.newPage({ viewport: { width: 1152, height: 740 } });
  p.setDefaultTimeout(12000);
  p.on("pageerror", (e) => console.log("page error", e.message));
}
const key = async (k, d = 230) => {
  await p.keyboard.press(k, { delay: 80 });
  await sleep(d);
};
const type = async (s) => {
  for (const c of s) await key(c === '"' ? "Shift+Quote" : c === "!" ? "Shift+Digit1" : c, 125);
};
const wait = async (s, d = 290) => {
  const timer = setTimeout(async () => log("waiting for", s, JSON.stringify(await lcd())), 6500);
  await p.waitForFunction(
    (s) => document.querySelector("[data-testid=lcd]")?.textContent.includes(s),
    s,
    { timeout: 23000 },
  );
  clearTimeout(timer);
  await sleep(d);
};
const command = async (s) => {
  await p.keyboard.type(s + "\n", { delay: 108 });
  await sleep(650);
};
try {
  await page();
  await p.goto(url);
  await p.getByText("LIVE user test",{exact:true}).waitFor();
  await prompt();
  await p.getByTestId("lcd").click();
  await sleep(650);
  await command("live greet.env");
  await wait("ORG 0100", 950);
  const capture = async name => log(name, JSON.stringify(await lcd()));
  await capture("empty");
  await key("Enter");
  const chapter = readFileSync(new URL("../content/live/a-greeting-for-mark.md", import.meta.url), "utf8");
  const listing = chapter.split("```asm\n")[1].split("\n```")[0].split("\n").map(line => line.trim());
  await type("LD A,100");
  await step("Enter", "Error out of range");
  await capture("range");
  for (let i = 0; i < 3; i++) await key("Backspace");
  assert.equal(listing[0], "LD A,03");
  await type("03");
  await key("Enter", 750);
  for (const line of listing.slice(1)) {
    await type(line);
    await key("Enter", 750);
    await capture(line);
    assert.doesNotMatch(await lcd(), /Error /);
  }
  await key("Enter");
  await key("Control+s");
  await wait("Saved. Errors 0");
  await capture("saved");
  async function step(k, expected, delay = 600) {
    await key(k);
    await wait(expected, delay);
  }
  async function run(count) {
    await step("F5", "Program ended");
    const actual = (await screen()).filter(line => line.trim() === "Hello, Mark!").length;
    log("Total greetings", actual);
    assert.equal(actual, count);
  }
  await step("F5", "0100>LD A,03");
  await run(3);
  await step("F2", "EDIT", 850);
  await key("Control+f");
  await type("LEFT");
  await capture("find");
  await key("Enter", 950);
  await capture("definition");
  await key("F4", 850);
  await capture("address");
  await step("Control+n", ">LD (LEFT),A");
  await step("Control+n", ">LD A,(LEFT)");
  await step("Control+n", ">LD HL,LEFT");
  await step("Control+p", ">LD A,(LEFT)");
  await key("F4", 800);
  await key("Control+f");
  await type("0109");
  await step("Enter", ">JR Z,DONE");
  await key("Enter");
  await key("Backspace");
  await key("ArrowUp", 700);
  await step("Control+s", "Saved. Errors 1");
  await step("F5", "Error undefined name");
  await capture("undefined");
  await key("Enter");
  await key("E");
  await key("ArrowUp", 700);
  await step("Control+s", "Saved. Errors 0");
  await key("Control+Enter", 700);
  await key("D");
  await step("Tab", ">DAA");
  await step("Backspace", ">D ");
  await key("Escape", 800);
  await key("F5");
  await wait("0100>LD A,03", 1800);
  await capture("entry");
  await key("F8", 850);
  await capture("load");
  await key("r", 950);
  await capture("registers");
  await key("c", 800);
  await key("F8", 850);
  await capture("store");
  for (const pc of ["0108", "0109", "010B", "010E", "0110"]) {
    await step("F8", pc + ">");
  }
  await key("r", 850);
  await key("ArrowDown");
  await key("ArrowDown");
  await capture("pointer");
  await key("a", 900);
  await capture("bytes");
  await key("t", 900);
  await capture("text");
  await key("c", 900);
  await key("p");
  await key("s", 950);
  await capture("stack");
  await key("F7", 1200);
  await capture("stackAfter");
  await key("c", 900);
  await step("p", "0113>");
  await capture("return");
  await key("p");
  await run(6);
  await step("F10", "Restart program?");
  await step("y", "0100>LD A,03");
  await step("l", "0105>AGAIN", 1500);
  await capture("labels");
  await step("Space", "BP SET", 100);
  await capture("breakpoint");
  await key("c", 950);
  await step("p", "0100>LD A,03");
  await step("F5", "0105>LD A,(LEFT)");
  await capture("stopped");
  await key("l", 950);
  await key("f");
  await type("LE");
  await step("Enter", "011A>LEFT");
  await step("Enter", ">03 48");
  await capture("memory");
  await key("v", 900);
  await key("c");
  await key("p");
  await capture("code");
  await key("Space", 750);
  await capture("clear");
  await step("F2", "Keep RAM data");
  await step("y", ">LD A,(LEFT)");
  await key("ArrowUp", 650);
  await step("ArrowUp", ">LD A,03");
  await key("Enter");
  await key("Backspace");
  await key("2");
  await step("ArrowUp", "Patched", 250);
  await capture("patch");
  await step("Control+s", "F6 resume");
  await step("F6", "0105>LD A,(LEFT)");
  await run(9);
  await step("F10", "Restart program?");
  await step("y", "0100>LD A,02");
  await run(11);
  await step("F2", "Keep RAM data");
  await step("y", "EDIT");
  await key("Control+s", 1600);
  await step("F9", "Exported");
  await key("Control+q");
  await prompt();
  await command("greet");
  await prompt();
  const exported = await screen();
  log("Export run", exported);
  assert.equal(exported.filter(line => line.trim() === "Hello, Mark!").length, 13);
  await command("live greet.env");
  await wait("0100>LD A,02");
  await capture("reopened");
  await step("F2", "EDIT F6 resume", 1300);
  await wait("ORG 0100");
  await key("Control+Enter", 850);
  await capture("insert");
  await type("COUNT EQU 04");
  await step("ArrowDown", "End run?");
  await step("y", "COUNT EQU");
  await capture("equate");
  await key("Control+f");
  await type("0100");
  await key("Enter", 800);
  await capture("origin");
  if (!(await lcd()).includes(">LD A,02")) await key("ArrowDown", 700);
  await wait(">LD A,02");
  await key("Enter");
  await key("Backspace");
  await key("Backspace");
  await type("COUNT");
  await key("ArrowUp", 800);
  await capture("constant");
  await step("Control+s", "Saved. Errors 0");
  await step("F5", "0100>LD A,");
  await capture("count");
  await run(17);
} catch (error) {
  log("Last LCD", JSON.stringify(await lcd().catch(() => "")));
  throw error;
} finally {
  await browser.close();
}
