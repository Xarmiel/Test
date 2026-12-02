import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import EstadoTag from '../components/EstadoTag.jsx';
import { DATOS_INICIALES } from '../data/solicitudes.js';
import { obtenerSolicitudes } from '../services/solicitudesApi.js';
export default function ResumenPage() {
  const [registros, setRegistros] = useState(DATOS_INICIALES);
  // Resumen proporcionado: mantiene los datos de ejemplo si la API no está lista.
  useEffect(() => { let activo = true; obtenerSolicitudes().then(datos => { if (activo && Array.isArray(datos)) setRegistros(datos) }).catch(() => { }); return () => { activo = false }; }, []);
  const recientes = registros.slice(0, 4);
  const cantidad = (estado) => registros.filter(x => x.estado === estado).length;

  return <>
    <div className="page-heading"><div><p className="eyebrow">MESA DE SERVICIOS / VISTA GENERAL</p><h1>Buen día, equipo <span className="heading-dot">.</span></h1><p className="intro">Una vista clara de las solicitudes que necesitan atención.</p></div><Link className="btn btn-primary" to="/nueva"><Icon name="plus" size={17} /> Nueva solicitud</Link></div>
    <div className="exam-guide-hero"><div><div className="exam-meta">EVALUACIÓN · 60 MINUTOS · 20 PUNTOS</div><strong>¿Qué tienes que resolver?</strong><p>Revisa las 5 preguntas, los archivos y cómo comprobar cada resultado. El proyecto tiene partes preparadas y otras pendientes.</p></div><Link className="exam-guide-shortcut" to="/guia">Abrir la guía →</Link></div>
    <div className="dashboard-highlight"><div><span className="highlight-overline"><span className="highlight-pulse" /> OPERACIONES EN CURSO</span><h2>Todo bajo control, en un solo lugar.</h2><p>Consulta, organiza y da seguimiento a los servicios del campus.</p><Link to="/solicitudes" className="highlight-link">Ver todas las solicitudes <Icon name="arrow" size={17} /></Link></div><div className="highlight-art" aria-hidden="true"><div className="art-card art-card-a"><span /><span /><span /></div><div className="art-card art-card-b"><span /><span /></div><div className="art-circle" /></div></div>
    <div className="section-header"><div><h2>Indicadores generales</h2><p>Resumen operativo de solicitudes</p></div><span className="minor-note"><Icon name="calendar" size={15} /> Resumen de actividad</span></div>
    <div className="kpi-grid"><Kpi label="Solicitudes totales" value={String(registros.length).padStart(2, '0')} note="Registradas en el sistema" icon="inbox" /><Kpi label="Pendientes" value={String(cantidad('Pendiente')).padStart(2, '0')} note="Requieren atención" icon="clock" tone="amber" /><Kpi label="En proceso" value={String(cantidad('En proceso')).padStart(2, '0')} note="Gestión en curso" icon="zap" tone="blue" /><Kpi label="Resueltas" value={String(cantidad('Resuelta')).padStart(2, '0')} note="Cerradas correctamente" icon="check" tone="green" /></div>
    <div className="section-header section-header--mt"><div><h2>Actividad reciente</h2><p>Últimas solicitudes registradas</p></div><Link to="/solicitudes" className="text-link">Ver todas <Icon name="arrow" size={16} /></Link></div>
    <div className="recent-panel">{recientes.map(s => <div className="recent-item" key={s.id}><span className="recent-icon"><Icon name="inbox" size={17} /></span><div className="recent-main"><strong>{s.titulo}</strong><small>{s.id} · {s.area}</small></div><EstadoTag estado={s.estado} /><Icon name="chevron" size={18} className="muted" /></div>)}</div>
  </>;
}
function Kpi({ label, value, note, icon, tone = 'neutral' }) { return <div className="kpi-card"><div className="kpi-upper"><span>{label}</span><span className={`kpi-icon kpi-icon--${tone}`}><Icon name={icon} size={19} /></span></div><div className="kpi-value">{value}</div><p>{note}</p></div> }
