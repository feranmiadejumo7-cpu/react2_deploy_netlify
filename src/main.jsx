

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        {/* FIXED: Removed the leading slash from the wildcard path */}
        <Route path="*" element={<App />} />
      </Routes>
    </Router>
  </StrictMode>,
)
