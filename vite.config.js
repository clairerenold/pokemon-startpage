import { defineConfig } from 'vite'

export default defineConfig({
  // If you are deploying to GitHub Pages (e.g. username.github.io/repo-name/),
  // uncomment the base line below:
  // base: './', 
  build: {
    outDir: 'docs',
  },
})