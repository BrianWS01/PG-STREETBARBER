import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  // Se estiver no GitHub Actions, usa o subdiretório. No Vercel/Local, usa raiz.
  base: process.env.GITHUB_ACTIONS === 'true' ? '/PG-STREETBARBER/' : '/',
  build: {
    rollupOptions: {
      // Páginas publicadas: landing do curso + página de links (bio)
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        links: fileURLToPath(new URL('./links.html', import.meta.url)),
        site: fileURLToPath(new URL('./site/index.html', import.meta.url)),
      },
    },
  },
})
