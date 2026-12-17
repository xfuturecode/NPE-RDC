import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig(({ mode }) => {
  const isDev = mode === "development";
  const isProd = mode === "production";

  return {
    base: "/asbl/",
    build: {
      outDir: "dist",
      sourcemap: isDev ? "inline" : false,
      minify: isProd ? "esbuild" : false,
      cssCodeSplit: true,
      reportCompressedSize: false,
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            if (id.includes("react") || id.includes("react-dom"))
              return "vendor-react";
            if (id.includes("node_modules")) return "vendor";
          },
        },
      },
    },
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        "@components": path.resolve(__dirname, "./src/components"),
        "@pages": path.resolve(__dirname, "./src/pages"),
        "@hooks": path.resolve(__dirname, "./src/hooks"),
        "@utils": path.resolve(__dirname, "./src/utils"),
        "@types": path.resolve(__dirname, "./src/types"),
        "@assets": path.resolve(__dirname, "./src/assets"),
        "@data": path.resolve(__dirname, "./src/data"),
      },
    },
    server: {
      host: true,
      port: parseInt(process.env.PORT || "5173", 10),
      strictPort: false,
      open: false,
      watch: {
        ignored: ["**/node_modules/**", "**/.git/**"],
      },
    },
    preview: {
      host: true,
      port: parseInt(process.env.PORT || "5173", 10),
    },
    define: {
      __DEV__: isDev,
      __PROD__: isProd,
    },
  };
});
