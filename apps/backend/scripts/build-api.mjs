import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const backendRoot = path.resolve(__dirname, "..");

mkdirSync(path.join(backendRoot, "dist"), { recursive: true });
mkdirSync(path.join(backendRoot, "public"), { recursive: true });
writeFileSync(
  path.join(backendRoot, "public/robots.txt"),
  "User-agent: *\nDisallow: /\n"
);

await build({
  entryPoints: [path.join(backendRoot, "src/vercel-entry.ts")],
  outfile: path.join(backendRoot, "dist/vercel-entry.mjs"),
  bundle: true,
  format: "esm",
  platform: "node",
  target: "node22",
  sourcemap: false,
  plugins: [
    {
      name: "externalize-non-workspace-deps",
      setup(pluginBuild) {
        pluginBuild.onResolve({ filter: /^[^./]/ }, (args) => {
          // Never externalize entry points, absolute paths, or local @spmb/* workspace packages
          if (
            args.kind === "entry-point" ||
            path.isAbsolute(args.path) ||
            args.path.startsWith("@spmb/")
          ) {
            return null;
          }
          return { path: args.path, external: true };
        });
      },
    },
  ],
});

console.log("Built apps/backend/dist/vercel-entry.mjs successfully.");
