import { Link, Route, Routes, Navigate } from 'react-router-dom'
import PhotosList from './pages/PhotosList.jsx'
import PhotoDetail from './pages/PhotoDetail.jsx'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="container-app py-4 flex items-center justify-between">
          <Link to="/photos" className="text-xl font-semibold text-gray-900">
            IA05 PhotoGallery
          </Link>
          <nav className="text-sm text-gray-600">
            <Link to="/photos" className="hover:text-gray-900">Photos</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 container-app py-6">
        <Routes>
          <Route path="/" element={<Navigate to="/photos" replace />} />
          <Route path="/photos" element={<PhotosList />} />
          <Route path="/photos/:id" element={<PhotoDetail />} />
          <Route path="*" element={<Navigate to="/photos" replace />} />
        </Routes>
      </main>

      <footer className="border-t border-gray-200">
        <div className="container-app py-4 text-xs text-gray-500">
          Data from <a className="underline hover:text-gray-700" href="https://picsum.photos/" target="_blank" rel="noreferrer">Lorem Picsum</a>
        </div>
      </footer>
    </div>
  )
}

export default App
