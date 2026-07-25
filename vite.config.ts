import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    publicDir: "public",
  },
  tanstackStart: {
    server: { entry: "server" },
  },
});