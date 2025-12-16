import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,      // Ép chạy port 3000
    host: true,      // Cho phép Docker truy cập vào container này
    strictPort: true,
    watch: {
      usePolling: true // Bắt buộc bật để Docker trên Windows nhận diện thay đổi code
    }
  }
})