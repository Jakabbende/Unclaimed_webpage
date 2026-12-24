import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],

  // The folder the site lives in on the web server.
  //   '/'                    a repository called NAME.github.io, or your own domain
  //   '/REPOSITORY-NAME/'    any other GitHub repository
  base: '/Unclaimed_webpage/',
})
