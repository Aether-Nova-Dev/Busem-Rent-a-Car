import { defineConfig } from 'vite';

// GitHub Pages serves the site under /<repo>/; the deploy workflow passes that as BASE_PATH.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
});
