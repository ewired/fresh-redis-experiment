import { defineConfig } from "vite";
import { fresh } from "@fresh/plugin-vite";

export default defineConfig({
  server: {
    watch: {
      ignored: ["**/.jj/**"],
    },
  },
  clearScreen: false,
  plugins: [fresh()],
});
