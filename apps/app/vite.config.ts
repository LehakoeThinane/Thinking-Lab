import { offlineBuild } from "./offline-build";
import react from "@vitejs/plugin-react";
import { defineConfig, type Connect } from "vite";

// The directory URL keeps the lab entry and its relative assets portable.
const redirectRig: Connect.NextHandleFunction = (request, response, next) => {
  const [path, query] = request.url?.split("?", 2) ?? [];
  if (path !== "/lab/rig") { next(); return; }
  response.writeHead(308, { Location: query ? `/lab/rig/?${query}` : "/lab/rig/" }).end();
};

// The platform app: one build for the web, iOS and Android (Capacitor wraps dist/).
export default defineConfig({
  plugins: [react(), offlineBuild(), {
    name: "rig-directory-url",
    configureServer(server) { server.middlewares.use(redirectRig); },
    configurePreviewServer(server) { server.middlewares.use(redirectRig); },
  }],
  base: "./",
  build: { target: "es2020", outDir: "dist", sourcemap: true, rolldownOptions: { input: ["index.html", "lab/rig/index.html"] } },
  // Port 3000 is Supabase's default return address for sign-in links, so links work without changing project settings.
  server: { port: 3000, strictPort: true }
});
