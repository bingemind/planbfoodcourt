import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/plan-b-restaurant-lko/', 
  plugins: [react()],
})
