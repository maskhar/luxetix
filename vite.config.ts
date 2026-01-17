import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    allowAccessFrom: [
      "localhost",
      "127.0.0.1",
      "0.0.0.0",
      "tiket.immerstal.com",
      "https://tiket.immerstal.com",
      "www.tiket.immerstal.com",
      "https://www.tiket.immerstal.com",
      "immerstal.com",
      "https://immerstal.com",
      "www.immerstal.com",
      "https://www.immerstal.com",
    ]
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
