import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const work = path.join(root, ".build");
const upstream = path.join(work, "telegram-web-k");
const apiId = process.env.VITE_API_ID;
const apiHash = process.env.VITE_API_HASH;

if (!apiId || !/^[0-9]+$/.test(apiId)) throw new Error("Missing or invalid VITE_API_ID build secret.");
if (!apiHash || apiHash.length < 20) throw new Error("Missing VITE_API_HASH build secret.");
mkdirSync(work, { recursive: true });

if (!existsSync(path.join(upstream, ".git"))) {
  execFileSync("git", ["clone", "--depth", "1", "https://github.com/TelegramOrg/Telegram-web-k.git", upstream], { stdio: "inherit" });
} else {
  execFileSync("git", ["-C", upstream, "pull", "--ff-only"], { stdio: "inherit" });
}

function replace(file, from, to) {
  const full = path.join(upstream, file);
  const source = readFileSync(full, "utf8");
  if (!source.includes(from)) throw new Error(`Branding/deployment patch target not found in ${file}; upstream may have changed.`);
  writeFileSync(full, source.replace(from, to));
}

replace("vite.config.ts",
  "title: 'Telegram Web',",
  "title: 'MUNYAR TELEGRAM',");
replace("vite.config.ts",
  "description: 'Telegram is a cloud-based mobile and desktop messaging app with a focus on security and speed.',",
  "description: 'MUNYAR TELEGRAM — تجربة مراسلة مستقلة تعمل عبر Telegram API.',");
replace("vite.config.ts",
  "  base: '',",
  "  base: '/HHSS909h/',");
replace("src/config/app.ts",
  "return `Telegram Web${App.suffix} ${App.version} (${App.build})`;",
  "return `MUNYAR TELEGRAM ${App.version} (${App.build})`;");

execFileSync("pnpm", ["install", "--frozen-lockfile"], { cwd: upstream, stdio: "inherit" });
execFileSync("pnpm", ["build"], {
  cwd: upstream,
  stdio: "inherit",
  env: {
    ...process.env,
    VITE_API_ID: apiId,
    VITE_API_HASH: apiHash,
    VITE_VERSION: "1.0",
    VITE_VERSION_FULL: "1.0.0",
    VITE_BUILD: "1",
    VITE_LANG_PACK_VERSION: "1"
  }
});

const dist = path.join(upstream, "dist");
if (!existsSync(path.join(dist, "index.html"))) throw new Error("Telegram Web K build did not produce dist/index.html.");
copyFileSync(path.join(upstream, "LICENSE"), path.join(dist, "LICENSE-TELEGRAM-WEB-K"));
writeFileSync(path.join(dist, "MUNYAR-THIRD-PARTY-NOTICES.txt"),
  "MUNYAR TELEGRAM uses Telegram Web K (TelegramOrg/Telegram-web-k), licensed under GNU GPL v3." + String.fromCharCode(10) +
  "Upstream source: https://github.com/TelegramOrg/Telegram-web-k" + String.fromCharCode(10) +
  "This deployment includes branding modifications made by MUNYAR TELEGRAM." + String.fromCharCode(10) +
  "The Telegram API is provided by Telegram. MUNYAR TELEGRAM is an independent third-party client and is not an official Telegram product." + String.fromCharCode(10));
console.log("MUNYAR TELEGRAM static client built successfully.");
