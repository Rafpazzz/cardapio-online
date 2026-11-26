import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import RequirePerfil from './components/auth/RequirePerfil'
import AdminLayout from './components/layout/AdminLayout'
import GestorLayout from './components/layout/GestorLayout'
import { AuthProvider } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import GestoresPage from './pages/admin/GestoresPage'
import HomePage from './pages/admin/HomePage'
import RestaurantesPage from './pages/admin/RestaurantesPage'
import AuthPage from './pages/auth/AuthPage'
import PerfilPage from './pages/comum/PerfilPage'
import GestorHomePage from './pages/gestor/GestorHomePage'
import GestorRestaurantesPage from './pages/gestor/GestorRestaurantesPage'
import CardapioEdicaoPage from './pages/gestor/CardapioEdicaoPage'
import RestauranteDetalhePage from './pages/gestor/RestauranteDetalhePage'
import CardapioPublicoPage from './pages/publico/CardapioPublicoPage'
import ProdutoPublicoPage from './pages/publico/ProdutoPublicoPage'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="/" element={<AuthPage />} />

            {/* cliente final (QR code): aberto, sem login */}
            <Route path="/r/:codigo" element={<CardapioPublicoPage />} />
            <Route path="/r/:codigo/produtos/:produtoId" element={<ProdutoPublicoPage />} />

            {/* painel do admin: só entra com sessão de perfil ADMIN */}
            <Route element={<RequirePerfil perfil="ADMIN" />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<HomePage />} />
                <Route path="restaurantes" element={<RestaurantesPage />} />
                <Route path="gestores" element={<GestoresPage />} />
                <Route path="perfil" element={<PerfilPage />} />
              </Route>
            </Route>

            {/* painel do gestor: só entra com sessão de perfil GESTOR */}
            <Route element={<RequirePerfil perfil="GESTOR" />}>
              <Route path="/gestor" element={<GestorLayout />}>
                <Route index element={<GestorHomePage />} />
                <Route path="restaurantes" element={<GestorRestaurantesPage />} />
                <Route path="restaurantes/:restauranteId" element={<RestauranteDetalhePage />} />
                <Route path="restaurantes/:restauranteId/cardapios/:cardapioId" element={<CardapioEdicaoPage />} />
                <Route path="perfil" element={<PerfilPage />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
