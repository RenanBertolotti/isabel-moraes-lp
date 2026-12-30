import { lazy, Suspense } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router'
import { Layout } from '@/components/Layout'
import { HomePage } from '@/pages/HomePage'

const CatalogPage = lazy(() => import('@/pages/CatalogPage'))
const CurationPage = lazy(() => import('@/pages/CurationPage'))

export default function App() {
  return (
    // O GitHub Pages não reescreve rotas de SPA; o hash mantém o link direto e o refresh funcionando.
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route
            path="catalogo"
            element={
              <Suspense fallback={<p className="empty" role="status">Carregando catálogo…</p>}>
                <CatalogPage />
              </Suspense>
            }
          />
          <Route
            path="curadoria"
            element={
              <Suspense fallback={<p className="empty" role="status">Carregando…</p>}>
                <CurationPage />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
