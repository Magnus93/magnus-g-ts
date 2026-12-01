import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  // Same output folder as the old Create React App build, so deployment settings still work
  build: { outDir: "build" },
});
