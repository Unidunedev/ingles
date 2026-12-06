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
  build: {
    rolldownOptions: {
      output: {
        // As bibliotecas ficam num arquivo separado do nosso código: elas quase
        // nunca mudam, então quem já visitou o site não baixa tudo de novo a
        // cada deploy — só o pedaço que a gente mexeu.
        manualChunks(id: string) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("@supabase")) return "supabase";
          if (id.includes("@tanstack")) return "rotas";
          if (id.includes("/react/") || id.includes("/react-dom/")) return "react";
          return undefined;
        },
      },
    },
  },
});
