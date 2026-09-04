import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base so the built app resolves its own assets correctly no
  // matter where it's served from - a domain root, a GitHub Pages project
  // path like /repo-name/, or a subfolder of a larger deployment. This
  // avoids hardcoding a repo name that can change.
  base: "./",
});
