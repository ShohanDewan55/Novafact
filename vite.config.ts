import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
                return 'vendor-firebase';
              }
              if (id.includes('node_modules/lucide-react')) {
                return 'vendor-icons';
              }
              if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
                return 'vendor-react';
              }
              if (id.includes('services/bookSummaries/') || id.includes('services/multilingualBookSummaries')) {
                return 'data-books';
              }
              if (id.includes('services/personalityDeepProfilesData') || id.includes('services/personalityDeepData')) {
                return 'data-personalities';
              }
              if (id.includes('services/multilingualOfficialData')) {
                return 'data-official';
              }
              if (id.includes('services/fallbackData')) {
                return 'data-fallback';
              }
            }
          }
        }
      }
    };
});
