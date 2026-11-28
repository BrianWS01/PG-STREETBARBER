import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  // Se estiver no GitHub Actions, usa o subdiretório. No Vercel/Local, usa raiz.
  base: process.env.GITHUB_ACTIONS === 'true' ? '/PG-STREETBARBER/' : '/',
  build: {
    rollupOptions: {
      // Páginas publicadas: links (home), landing do curso e site da barbearia
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),      // página de links (home)
        curso: fileURLToPath(new URL('./curso.html', import.meta.url)),     // landing do curso
        site: fileURLToPath(new URL('./site/index.html', import.meta.url)),
      },
    },
  },
})
