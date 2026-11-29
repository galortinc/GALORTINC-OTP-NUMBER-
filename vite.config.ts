import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const healthCheck: Plugin = {
  name: "galortinc-process-health",
  configurePreviewServer(server) {
    server.middlewares.use((request, response, next) => {
      if (request.method !== "GET" || request.url?.split("?")[0] !== "/health") {
        next();
        return;
      }
      // Reachability of this service only; no provider or database health claims.
      response.statusCode = 200;
      response.setHeader("Content-Type", "application/json; charset=utf-8");
      response.setHeader("Cache-Control", "no-store");
      response.end(JSON.stringify({ status: "ok" }));
    });
  },
};

export default defineConfig({ plugins: [react(), healthCheck] });
