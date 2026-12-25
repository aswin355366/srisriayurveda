import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          massage: path.resolve(__dirname, 'ayurvedic-massage-thrissur/index.html'),
          panchakarmaTreatment: path.resolve(__dirname, 'panchakarma-treatment-thrissur/index.html'),
          nadiParikshaDoctor: path.resolve(__dirname, 'nadi-pariksha-ayurveda-doctor-thrissur/index.html'),
          panchakarmaLegacy: path.resolve(__dirname, 'panchakarma-thrissur/index.html'),
          nadiParikshaLegacy: path.resolve(__dirname, 'nadi-pariksha-thrissur/index.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
