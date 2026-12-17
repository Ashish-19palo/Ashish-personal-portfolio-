import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// A relative base lets the build work on Vercel, Netlify and GitHub Pages alike.
export default defineConfig({
  base: './',
  plugins: [react()],
});
