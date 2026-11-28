import react from '@vitejs/plugin-react'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const TIPOS: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.glb': 'model/gltf-binary',
  '.usdz': 'model/vnd.usdz+zip',
}

/**
 * Serve a pasta /imagens-teste (fotos e modelos 3D de demonstração, que ficam fora do front-end) em
 * http://localhost:5173/imagens-teste/... durante o desenvolvimento. Só entrega arquivos dessa pasta,
 * com extensões de imagem/modelo. A pasta vem de IMAGENS_TESTE_DIR (o Docker Compose a monta em /imagens-teste).
 */
function imagensTeste(pasta: string): Plugin {
  const raiz = resolve(pasta)
  return {
    name: 'imagens-teste',
    configureServer(server) {
      server.middlewares.use('/imagens-teste', (req, res, next) => {
        const relativo = decodeURIComponent((req.url ?? '/').split('?')[0])
        const arquivo = resolve(raiz, '.' + relativo)
        const tipo = TIPOS[extname(arquivo).toLowerCase()]
        const dentroDaPasta = arquivo.startsWith(raiz + sep)
        if (!tipo || !dentroDaPasta || !existsSync(arquivo) || !statSync(arquivo).isFile()) return next()
        res.setHeader('Content-Type', tipo)
        res.setHeader('Cache-Control', 'no-cache')
        createReadStream(arquivo).pipe(res)
      })
    },
  }
}

// Em desenvolvimento, /api é repassado para o backend (evita CORS).
// No Docker Compose o destino é o serviço "backend" (variável VITE_PROXY_TARGET).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  return {
    plugins: [react(), imagensTeste(env.IMAGENS_TESTE_DIR || '../imagens-teste')],
    server: {
      port: 5173,
      // permite abrir pelo IP do computador na rede (para escanear o QR code com o celular)
      allowedHosts: true,
      proxy: {
        '/api': {
          target: env.VITE_PROXY_TARGET || 'http://localhost:8080',
          // Aqui a página e a API saem do mesmo endereço (o do Vite), então não há CORS a fazer. Sem isso, abrir pelo
          // IP da rede ou por um túnel HTTPS enviaria esse endereço como "Origin" e o back-end responderia 403.
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => proxyReq.removeHeader('origin'))
          },
        },
      },
    },
  }
})
