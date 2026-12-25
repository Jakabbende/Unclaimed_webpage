import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],

  // three.js (the 3D planets) is big, but it loads only when somebody scrolls to the planets.
  build: { chunkSizeWarningLimit: 700 },

  // The folder the site lives in on the web server.
  //   '/'                    a repository called NAME.github.io, or your own domain
  //   '/REPOSITORY-NAME/'    any other GitHub repository
  base: '/Unclaimed_webpage/',
})
