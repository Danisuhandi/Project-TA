import { Hono } from "hono";
import { prisma } from "@spmb/db";
import { listSpmbFiles, UPLOADS_BUCKET } from "@spmb/storage";

export const healthRoutes = new Hono();

healthRoutes.get("/", async (c) => {
  const checks: {
    postgres: {
      ok: boolean;
      userCount?: number;
      registrationCount?: number;
      error?: string;
    };
    objectStorage: {
      ok: boolean;
      bucket: string;
      sampleCount?: number;
      error?: string;
    };
  } = {
    postgres: { ok: false },
    objectStorage: { ok: false, bucket: UPLOADS_BUCKET },
  };

  try {
    const [userCount, registrationCount] = await Promise.all([
      prisma.user.count(),
      prisma.registration.count(),
    ]);
    checks.postgres = { ok: true, userCount, registrationCount };
  } catch (error) {
    checks.postgres = {
      ok: false,
      error: error instanceof Error ? error.message : "Database error",
    };
  }

  try {
    const listResult = await listSpmbFiles("spmb/", 5);
    checks.objectStorage = {
      ok: true,
      bucket: UPLOADS_BUCKET,
      sampleCount: listResult.items.length,
    };
  } catch (error) {
    checks.objectStorage = {
      ok: false,
      bucket: UPLOADS_BUCKET,
      error: error instanceof Error ? error.message : "Storage error",
    };
  }

  const allOk = checks.postgres.ok && checks.objectStorage.ok;
  return c.json(
    { status: allOk ? "ok" : "degraded", checks },
    allOk ? 200 : 503
  );
});
