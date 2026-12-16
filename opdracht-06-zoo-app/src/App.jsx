import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import HomePage from './pages/HomePage.jsx'
import DetailPage from './pages/DetailPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/animal/:id" element={<DetailPage />} />
        <Route path="*" element={<p className="not-found">Pagina niet gevonden.</p>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
