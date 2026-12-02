import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { DensidadProvider } from './context/DensidadContext.jsx';
import AppShell from './components/AppShell.jsx';
import ResumenPage from './pages/ResumenPage.jsx';
import SolicitudesPage from './pages/SolicitudesPage.jsx';
import NuevaSolicitudPage from './pages/NuevaSolicitudPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { GuiaExamenPage } from './pages/GuiaExamenPage.jsx';
export default function App() {
  return <DensidadProvider><AppShell><Routes>
    <Route path="/" element={<ResumenPage />} />
    <Route path="/solicitudes" element={<SolicitudesPage />} />
    <Route path="/nueva" element={<NuevaSolicitudPage />} />
    <Route path="/guia" element={<GuiaExamenPage />} />
    {/* P1 (0,5 pt): incorpora la ruta comodín * para NotFoundPage. */}
  </Routes></AppShell></DensidadProvider>;
}
