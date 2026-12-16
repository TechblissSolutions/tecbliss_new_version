// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { readFileSync, readdirSync } from "node:fs";
import { join, extname } from "node:path";

function todoWarnPlugin() {
  return {
    name: "todo-warn",
    apply: "serve" as const,
    buildStart() {
      const scan = (dir: string): void => {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          const full = join(dir, entry.name);
          if (entry.isDirectory()) { scan(full); continue; }
          if (![".ts", ".tsx"].includes(extname(entry.name))) continue;
          const lines = readFileSync(full, "utf-8").split("\n");
          const hits = lines.flatMap((l, i) => l.includes("TODO:") ? [i + 1] : []);
          if (hits.length) console.warn(`\x1b[33m⚠ todo-warn\x1b[0m ${full.replace(process.cwd() + "/", "")} — TODO(s) on line(s): ${hits.join(", ")}`);
        }
      };
      scan(join(process.cwd(), "src/content"));
    },
  };
}

const localBuildDir = process.env["TECHBLISS_BUILD_DIR"];

export default defineConfig({
  nitro: {
    preset: process.env["NITRO_PRESET"] ?? process.env["SERVER_PRESET"] ?? "node-server",
    ...(localBuildDir && {
      output: {
        dir: localBuildDir,
        serverDir: join(localBuildDir, "server"),
        publicDir: join(localBuildDir, "public"),
      },
    }),
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    // Pre-bundle animation/icon libs with React so a late re-optimisation can't load a second React copy.
    optimizeDeps: { include: ["framer-motion", "react-icons/si", "lucide-react"] },
    plugins: [todoWarnPlugin()],
  },
});
