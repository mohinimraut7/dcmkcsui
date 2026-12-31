import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const api = loadEnv(mode, process.cwd(), '').API_URL || 'http://localhost:5020';
  return {
    plugins: [react(), tailwindcss()],
    server: { port: 5173, proxy: { '/api': api } },
    preview: { port: 4173, proxy: { '/api': api } },
  };
});
