import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
  define: {
    // Set by the production workflow from the latest semantic-release tag.
    __APP_VERSION__: JSON.stringify(process.env.APP_VERSION || 'dev'),
  },
});
