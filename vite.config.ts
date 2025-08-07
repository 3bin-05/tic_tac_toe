import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/tic_tac_toe/',
  plugins: [react()],
})
