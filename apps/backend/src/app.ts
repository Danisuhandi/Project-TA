import { Hono } from "hono";
import { cors } from "hono/cors";
import { adminRegistrationRoutes } from "./routes/admin-registrations";
import { adminUserRoutes } from "./routes/admin-users";
import { authRoutes } from "./routes/auth";
import { healthRoutes } from "./routes/health";
import { registrationRoutes } from "./routes/registrations";
import { uploadRoutes } from "./routes/uploads";

const app = new Hono();

const allowedOrigins = (process.env.CORS_ORIGIN ?? "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  "/api/*",
  cors({
    origin: (origin) => {
      if (!origin) return allowedOrigins[0] ?? "*";
      if (allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
        return origin;
      }
      return allowedOrigins[0] ?? "";
    },
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.get("/", (c) =>
  c.json({
    service: "spmb-my-dolphin-api",
    status: "ok",
    endpoints: [
      "GET /api/health",
      "POST /api/auth/verify",
      "POST /api/uploads",
      "DELETE /api/uploads",
      "GET /api/registrations?q=...",
      "GET /api/registrations/stats",
      "POST /api/registrations",
    ],
  })
);

app.route("/api/health", healthRoutes);
app.route("/api/auth", authRoutes);
app.route("/api/uploads", uploadRoutes);
app.route("/api/registrations", registrationRoutes);
app.route("/api/admin", adminRegistrationRoutes);
app.route("/api/admin/users", adminUserRoutes);

export default app;
