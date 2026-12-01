import { resolve } from 'path'
import { defineConfig } from 'vite'
import legacy from '@vitejs/plugin-legacy'

export default defineConfig({
  plugins: [
    legacy({
      targets: ['defaults', 'not IE 11', 'Android >= 6', 'iOS >= 11'],
    }),
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        services: resolve(__dirname, 'services.html'),
        contact: resolve(__dirname, 'contact.html'),
        evTemizligi: resolve(__dirname, 'ev-temizligi.html'),
        ofisTemizligi: resolve(__dirname, 'ofis-temizligi.html'),
        insaatSonrasi: resolve(__dirname, 'insaat-sonrasi-temizlik.html'),
        merdivenTemizligi: resolve(__dirname, 'merdiven-temizligi.html'),
        siteYonetimi: resolve(__dirname, 'site-yonetimi.html'),
        adapazari: resolve(__dirname, 'adapazari-temizlik-sirketi.html'),
        serdivan: resolve(__dirname, 'serdivan-temizlik-sirketi.html'),
        erenler: resolve(__dirname, 'erenler-temizlik-sirketi.html'),
        sapanca: resolve(__dirname, 'sapanca-temizlik-sirketi.html'),
        sss: resolve(__dirname, 'sss.html'),
        blog: resolve(__dirname, 'blog.html')
      }
    }
  }
})
