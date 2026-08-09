import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { Home } from './pages/Home.jsx'
import { Toaster } from './component/ui/toaster.jsx'

import NotFound from './pages/NotFound.jsx'

const Admin = lazy(() => import('./pages/Admin.jsx'))

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/admin' element={<Suspense fallback={<main className="portfolio-shell grid min-h-screen place-items-center"><div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" /></main>}><Admin /></Suspense>} />
        <Route path='*' element={<NotFound />} />
      </Routes>
      <Toaster />
      <SpeedInsights />
    </BrowserRouter>
  )
}

export default App
