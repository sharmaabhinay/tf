// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { mcpPlugin as createMcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";

const __dirname = dirname(fileURLToPath(import.meta.url));

function mcpPlugin() {
  const plugin = createMcpPlugin();
  const originalConfigResolved = plugin.configResolved?.bind(plugin);

  plugin.configResolved = (config) => {
    if (typeof config.root === "string") {
      config.root = config.root.replace(/\//g, "\\");
    }
    return originalConfigResolved?.(config);
  };

  return plugin;
}

export default defineConfig({
  root: resolve(__dirname),
  plugins: [mcpPlugin()],
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
