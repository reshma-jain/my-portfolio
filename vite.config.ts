import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
  const base = env.VITE_BASE_PATH || (repository ? `/${repository}/` : '/');

  return {
    base,
    plugins: [react(), tailwindcss()],
    define: {
      'import.meta.env.VITE_SITE_URL': JSON.stringify(
        env.VITE_SITE_URL || 'https://reshma-jain.github.io',
      ),
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
  };
});
