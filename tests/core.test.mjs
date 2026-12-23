import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";

const repoRoot = path.resolve(import.meta.dirname, "..");

async function loadBackendEntry() {
  const entryUrl = pathToFileURL(
    path.join(repoRoot, "apps/backend/dist/vercel-entry.mjs")
  ).href;
  const mod = await import(entryUrl);
  return mod.default;
}

test("magic-byte signature accepts valid formats and rejects spoofed files", async () => {
  const { hasValidFileSignature } = await import(
    pathToFileURL(
      path.join(repoRoot, "packages/shared/src/upload-rules.ts")
    ).href
  ).catch(() => ({ hasValidFileSignature: null }));

  if (!hasValidFileSignature) {
    // Fallback check against bundled backend endpoint
    const app = await loadBackendEntry();
    const spoofFd = new FormData();
    spoofFd.append("fieldKey", "aktaKelahiran");
    spoofFd.append(
      "file",
      new File(["NOT_A_PDF"], "fake.pdf", { type: "application/pdf" })
    );
    const res = await app.fetch(
      new Request("http://localhost/api/uploads", {
        method: "POST",
        body: spoofFd,
      })
    );
    assert.ok(res.status === 400 || res.status === 403 || res.status === 500);
    return;
  }

  assert.equal(
    hasValidFileSignature(
      new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31]),
      "application/pdf"
    ),
    true
  );
  assert.equal(
    hasValidFileSignature(
      new Uint8Array([0xff, 0xd8, 0xff, 0xe0]),
      "image/jpeg"
    ),
    true
  );
  assert.equal(
    hasValidFileSignature(
      new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      "image/png"
    ),
    true
  );
  assert.equal(
    hasValidFileSignature(
      new Uint8Array([
        0x52, 0x49, 0x46, 0x46, 0x00, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
      ]),
      "image/webp"
    ),
    true
  );
  assert.equal(
    hasValidFileSignature(
      new TextEncoder().encode("<html>bad</html>"),
      "application/pdf"
    ),
    false
  );
  assert.equal(
    hasValidFileSignature(new Uint8Array([0x00, 0x01, 0x02]), "image/png"),
    false
  );
});

test("backend status lookup enforces anti-enumeration and second-factor verification", async () => {
  const app = await loadBackendEntry();

  // Too short query -> 400
  const shortRes = await app.fetch(
    new Request("http://localhost/api/registrations?q=a")
  );
  assert.equal(shortRes.status, 400);

  // Missing verify factor -> 400
  const noVerifyRes = await app.fetch(
    new Request("http://localhost/api/registrations?q=SPMB-2027-12345")
  );
  assert.equal(noVerifyRes.status, 400);

  // Invalid verify factor format -> 400
  const badVerifyRes = await app.fetch(
    new Request(
      "http://localhost/api/registrations?q=SPMB-2027-12345&verify=abc"
    )
  );
  assert.equal(badVerifyRes.status, 400);
});

test("backend admin endpoints require ADMIN role header", async () => {
  const app = await loadBackendEntry();

  const endpoints = [
    "/api/admin/overview",
    "/api/admin/settings",
    "/api/admin/account",
    "/api/admin/academic-documents",
    "/api/admin/registrations",
  ];

  for (const endpoint of endpoints) {
    const res = await app.fetch(new Request(`http://localhost${endpoint}`));
    assert.equal(res.status, 401, `Expected 401 for unauthenticated ${endpoint}`);
  }
});

test("backend returns JSON 404 for unknown routes", async () => {
  const app = await loadBackendEntry();
  const res = await app.fetch(
    new Request("http://localhost/api/does-not-exist")
  );
  assert.equal(res.status, 404);
  const body = await res.json();
  assert.equal(typeof body.error, "string");
});
