import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Sitio de usuario de GitHub Pages: https://Usxg4.github.io
// Si se publica como repositorio de proyecto, cambia base a "/nombre-del-repo/".
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
});
