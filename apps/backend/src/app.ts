import { Hono } from "hono";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";
import { academicDocumentRoutes } from "./routes/academic-documents";
import { adminAcademicDocumentRoutes } from "./routes/admin-academic-documents";
import { adminRegistrationRoutes } from "./routes/admin-registrations";
import { adminSettingsRoutes } from "./routes/admin-settings";
import { adminUserRoutes } from "./routes/admin-users";
import { authRoutes } from "./routes/auth";
import { healthRoutes } from "./routes/health";
import { registrationRoutes } from "./routes/registrations";
import { settingsRoutes } from "./routes/settings";
import { uploadRoutes } from "./routes/uploads";

const app = new Hono();

const allowedOrigins = (process.env.CORS_ORIGIN ?? "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use("*", secureHeaders());

app.use(
  "/api/*",
  cors({
    origin: (origin) => {
      if (!origin) return "";
      if (allowedOrigins.includes(origin)) return origin;
      return "";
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
  })
);

app.route("/api/health", healthRoutes);
app.route("/api/settings", settingsRoutes);
app.route("/api/auth", authRoutes);
app.route("/api/uploads", uploadRoutes);
app.route("/api/registrations", registrationRoutes);
app.route("/api/academic-documents", academicDocumentRoutes);
app.route("/api/admin/academic-documents", adminAcademicDocumentRoutes);
app.route("/api/admin/settings", adminSettingsRoutes);
app.route("/api/admin/account", adminUserRoutes);
app.route("/api/admin", adminRegistrationRoutes);

app.notFound((c) => c.json({ error: "Endpoint tidak ditemukan." }, 404));

app.onError((err, c) => {
  console.error("Unhandled backend API error:", err);
  return c.json({ error: "Terjadi kesalahan internal pada server." }, 500);
});

export default app;
