import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDensidad } from '../context/DensidadContext.jsx';
import Icon from './Icon.jsx';
import { VARIANTE, PUESTO } from '../data/solicitudes.js';
// P1 (1 punto): las rutas ya navegan; falta indicar visualmente la sección activa.
const enlaces = [{ to: '/', name: 'Resumen', icon: 'grid', end: true }, { to: '/solicitudes', name: 'Solicitudes', icon: 'inbox' }, { to: '/nueva', name: 'Nueva solicitud', icon: 'plus' }, { to: '/guia', name: 'Guía del examen', icon: 'list' }];
export default function AppShell({ children }) {
  const { compacto, setCompacto } = useDensidad();
  const { pathname } = useLocation();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const titulo = pathname === '/solicitudes' ? 'Solicitudes' : pathname === '/nueva' ? 'Nueva solicitud' : pathname === '/' ? 'Resumen general' : pathname === '/guia' ? 'Guía del examen' : 'Página no encontrada';
  return <div className={`shell ${compacto ? 'modo-compacto' : ''}`} data-testid="aplicacion">
    <aside className={`sidebar ${menuAbierto ? 'sidebar--abierto' : ''}`}>
      <Link to="/" className="brand" onClick={() => setMenuAbierto(false)}>
        <span className="brand-mark"><span className="brand-glyph">c</span></span>
        <span className="brand-text"><strong>campusdesk</strong><small>OPERACIONES</small></span>
      </Link>
      <div className="workspace-label">ESPACIO DE TRABAJO</div>
      <nav className="menu" aria-label="Navegación principal">
        {enlaces.map(e => (
          <Link
            key={e.to}
            to={e.to}
            onClick={() => setMenuAbierto(false)}
            className="menu-link"
            data-testid={`nav-${e.to === '/' ? 'inicio' : e.to.slice(1)}`}
          >
            <Icon name={e.icon} size={19} />
            <span>{e.name}</span>
          </Link>
        ))}
      </nav>
      <div className="sidebar-end">
        <div className="sidebar-mode">
          <div className="sidebar-mode-title"><Icon name="settings" size={17} /> Preferencias</div>
          <div className="sidebar-mode-switch"><span>Vista compacta</span><button type="button" className={`switch ${compacto ? 'switch--on' : ''}`} onClick={() => setCompacto(!compacto)} role="switch" aria-checked={compacto} data-testid="cambiar-densidad"><span /></button></div>
        </div>
        <div className="sidebar-footer"><span className="avatar">MS</span><span><strong>Mesa de servicios</strong><small>Panel administrativo</small></span><span className="footer-dots">···</span></div>
      </div>
    </aside>
    <div className="main-area">
      <header className="topbar"><button className="hamburger" aria-label="Abrir menú" onClick={() => setMenuAbierto(!menuAbierto)}><Icon name="menu" /></button><div className="crumb">Operaciones <Icon name="chevron" size={14} /><strong>{titulo}</strong></div><div className="topbar-actions"><span className="exam-seat-label" data-testid="identificacion-variante">Puesto {PUESTO ?? '—'} <b>· Variante {VARIANTE}</b></span><Link to="/guia" className="exam-guide-shortcut">Guía del examen · 5 retos</Link><span className="live-mark" /> Entorno local <span className="topbar-separator" /> <span className="top-avatar">MS</span></div></header>
      <main className="page" id="contenido">{children}</main>
    </div>
  </div>;
}
