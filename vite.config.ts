import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  // GitHub Pages project site is served under /lookscanned.io/
  base: process.env.GITHUB_PAGES === 'true' ? '/lookscanned.io/' : '/',
  assetsInclude: ["**/*.pfb", "**/*.ttf"],
  plugins: [
    vue(),
    VitePWA({
      includeAssets: ["favicon.ico", "apple-touch-icon.png", "favicon.svg"],
      workbox: {
        globPatterns: ["assets/*", "**/*.{js,css,html}"],
        maximumFileSizeToCacheInBytes: 10000000,
      },
      manifest: {
  "name": "Look Scanned",
  "short_name": "Look Scanned",
  "id": "./",
  "scope": "./",
  "start_url": "./",
  "display": "standalone",
  "theme_color": "#155aca",
  "background_color": "#f1f5fa",
  "icons": [
    {
      "src": "./nuc26-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "./nuc26-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "./nuc26-mask.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    }
  ]
},
    }),
  ],
  define: { "process.env": {} },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
  // worker: {
  //   format: "es",
  // },
  /* remove the need to specify .vue files https://vitejs.dev/config/#resolve-extensions
  resolve: {
    extensions: [
      '.js',
      '.json',
      '.jsx',
      '.mjs',
      '.ts',
      '.tsx',
      '.vue',
    ]
  },
  */
});
