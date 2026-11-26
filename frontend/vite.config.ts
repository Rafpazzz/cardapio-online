import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// Em desenvolvimento, /api é repassado para o backend (evita CORS).
// No Docker Compose o destino é o serviço "backend" (variável VITE_PROXY_TARGET).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  return {
    plugins: [react()],
    server: {
      port: 5173,
      // permite abrir pelo IP do computador na rede (para escanear o QR code com o celular)
      allowedHosts: true,
      proxy: {
        '/api': env.VITE_PROXY_TARGET || 'http://localhost:8080',
      },
    },
  }
})
