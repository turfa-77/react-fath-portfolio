import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // Perbaiki baris ini
import tailwindcss from '@tailwindcss/vite' // Biarkan baris ini

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: "/react-fath-portfolio",
});
