import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// A Ponte (ingles.unidunedev.workers.dev): app próprio, repositório próprio.
// A configuração dos testes fica em vitest.config.ts.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "~": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
