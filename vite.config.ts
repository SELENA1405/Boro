import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // xfwd passes the original host on, so the API's same-site check sees this dev server's address.
      '/api': { target: 'http://localhost:3001', xfwd: true },
    },
  },
});
