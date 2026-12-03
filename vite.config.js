import tailwindcss from "@tailwindcss/vite";
import preact from "@preact/preset-vite";
import { imagetools } from "vite-imagetools";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [preact(), tailwindcss(), imagetools()],
});
