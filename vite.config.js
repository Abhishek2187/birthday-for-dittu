import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// base './' and the single-file plugin let dist/index.html open by double-clicking.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
});
