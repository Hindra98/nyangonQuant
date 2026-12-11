import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// En développement, Vite joue le rôle du relais /api (voir api/v1/[...path].ts en production).
// NYANGONQUANT_* n'a pas le préfixe VITE_ : ces valeurs ne sont jamais injectées dans le code du navigateur.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), tailwindcss()],
    build: { target: "es2022", sourcemap: false },
    server: {
      proxy: env.NYANGONQUANT_API_URL
        ? { "/api": { target: env.NYANGONQUANT_API_URL, changeOrigin: true, rewrite: (p) => p.replace(/^\/api/, ""), headers: { "X-API-Key": env.NYANGONQUANT_API_KEY ?? "" } } }
        : undefined,
    },
  };
});
