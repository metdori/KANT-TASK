import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // /api 로 시작하는 요청 → 파이썬 서버(8000)로 대신 전달
      "/api": "http://127.0.0.1:8000",
    },
  },
});
