import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Must match the GitHub repository name for project Pages deployment.
  base: "/unique-interiors/",
  plugins: [react()],
  server: { host: "127.0.0.1" },
});
