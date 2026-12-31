import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    // jsdom의 CORS 차단을 피하려고 테스트 화면과 같은 주소 사용
    env: { VITE_API_BASE_URL: 'http://localhost:3000' },
  },
})
