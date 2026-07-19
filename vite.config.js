import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
bace: process.env.VITE_BASE_PATH || "/vidushaNisal2878",
});
