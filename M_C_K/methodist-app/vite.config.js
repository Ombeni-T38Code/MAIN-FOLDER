import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "next/link": fileURLToPath(new URL("./src/compat/next-link.jsx", import.meta.url)),
      "next/image": fileURLToPath(new URL("./src/compat/next-image.jsx", import.meta.url)),
      "next/router": fileURLToPath(new URL("./src/compat/next-router.js", import.meta.url)),
      "next/head": fileURLToPath(new URL("./src/compat/next-head.jsx", import.meta.url)),
      "next/dynamic": fileURLToPath(new URL("./src/compat/next-dynamic.js", import.meta.url)),
      "react-click-away-listener": fileURLToPath(
        new URL("./src/compat/react-click-away-listener.jsx", import.meta.url)
      ),
      "@formkit/auto-animate": fileURLToPath(
        new URL("./src/compat/auto-animate.js", import.meta.url)
      ),
      "react-use-draggable-scroll": fileURLToPath(
        new URL("./src/compat/react-use-draggable-scroll.js", import.meta.url)
      ),
      "react-redux": fileURLToPath(new URL("./src/compat/react-redux.jsx", import.meta.url)),
      "@reduxjs/toolkit": fileURLToPath(
        new URL("./src/compat/redux-toolkit.js", import.meta.url)
      ),
      "react-toastify": fileURLToPath(new URL("./src/compat/react-toastify.js", import.meta.url)),
    },
  },
});
