import path from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";
import { serve } from "@hono/node-server";
import app from "./app";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");

loadEnv({ path: path.join(repoRoot, ".env.local") });
loadEnv({ path: path.join(repoRoot, ".env") });

const port = Number(process.env.API_PORT ?? process.env.PORT ?? 4000);
const hostname = process.env.API_HOST ?? "127.0.0.1";

console.log(`SPMB API server listening on http://${hostname}:${port}`);
serve({
  fetch: app.fetch,
  port,
  hostname,
});
