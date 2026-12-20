import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('echarts')) {
            return 'echarts';
          }
          if (id.includes('i18next')) {
            return 'i18n';
          }
        },
      },
    },
  },
  worker: {
    format: 'es',
  },
});
