import { blogPlugin } from "./lib/blog-build.mjs"
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import svgr from 'vite-plugin-svgr'
import { fileURLToPath } from 'node:url'
function directoryUrls(server) {
  server.middlewares.use((req, res, next) => {
    const [pathname, query] = req.url.split('?')
    if (['/blog', '/sheets', '/links', '/donate'].includes(pathname)) {
      res.writeHead(302, {Location: pathname + '/' + (query ? '?' + query : '')})
      return res.end()
    }
    next()
  })
}

export default defineConfig({
  appType: 'mpa',
  plugins: [tailwindcss(), svgr(), blogPlugin(), {
    name: 'directory-urls',
    configureServer: directoryUrls,
    configurePreviewServer: directoryUrls,
  }],
  esbuild: {jsx:'automatic'},
  resolve: {alias: {'@':fileURLToPath(new URL('.',import.meta.url))}},
  build: {rollupOptions:{
    onwarn(warning, warn) {
      if(warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('use client')) return
      warn(warning)
    },

    input:['index.html','blog/index.html','links/index.html','sheets/index.html','donate/index.html']}}
})
