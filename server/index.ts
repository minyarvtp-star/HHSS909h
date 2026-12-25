import "dotenv/config";
import express from "express";
import { createServer as createViteServer } from "vite";
import { timingSafeEqual } from "node:crypto";
import path from "node:path";

const app = express();
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || "127.0.0.1";
const accessPassword = process.env.MUNYAR_ACCESS_PASSWORD || "";

if (!accessPassword || accessPassword.length < 16) {
  console.error("Set MUNYAR_ACCESS_PASSWORD to a random value of at least 16 characters in .env");
  process.exit(1);
}
if (!process.env.TG_API_ID || !process.env.TG_API_HASH) {
  console.warn("Telegram API credentials are not configured yet. Add them to .env locally.");
}

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

// Local-development gate. Do not expose this prototype through a public tunnel.
app.use("/api", (req, res, next) => {
  const header = req.headers.authorization || "";
  const supplied = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!safeEqual(supplied, accessPassword)) {
    res.setHeader("WWW-Authenticate", "Bearer");
    return res.status(401).json({ error: "يلزم إدخال كلمة مرور الوصول المحلية." });
  }
  next();
});

app.get("/api/status", (_req, res) => {
  res.json({
    app: "MUNYAR TELEGRAM",
    status: "local-development",
    telegramConfigured: Boolean(process.env.TG_API_ID && process.env.TG_API_HASH),
    telegramConnected: false,
    message: "الهيكل الأولي يعمل محلياً. ربط MTProto وتدفق تسجيل الدخول لم يُفعّلا بعد."
  });
});

const vite = await createViteServer({
  configFile: path.resolve("vite.config.ts"),
  server: { middlewareMode: true },
  appType: "spa"
});
app.use(vite.middlewares);

app.listen(port, host, () => {
  console.log(`MUNYAR TELEGRAM running at http://${host}:${port}`);
});
