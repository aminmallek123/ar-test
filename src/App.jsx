import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ProductCatalog from './ProductCatalog'
import QRScanner from './QRScanner'
import ARScene from './ARScene'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProductCatalog />} />
        <Route path="/scan" element={<QRScanner />} />
        <Route path="/ar/:productId" element={<ARScene />} />
      </Routes>
    </Router>
  )
}

export default App
