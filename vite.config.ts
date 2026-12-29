import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const root = fileURLToPath(new URL(".", import.meta.url));

function spanishPathRedirect(): Plugin {
  const redirect = (
    req: { url?: string },
    res: { statusCode: number; setHeader: (name: string, value: string) => void; end: () => void },
    next: () => void,
  ) => {
    if (req.url === "/es" || req.url?.startsWith("/es?")) {
      const search = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
      res.statusCode = 302;
      res.setHeader("Location", `/es/${search}`);
      res.end();
      return;
    }
    next();
  };

  return {
    name: "spanish-path-redirect",
    configureServer(server) {
      server.middlewares.use(redirect);
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect);
    },
  };
}

export default defineConfig({
  appType: "mpa",
  plugins: [react(), spanishPathRedirect()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        es: resolve(root, "es/index.html"),
      },
    },
  },
});
