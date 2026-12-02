import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import SolicitudRow from '../components/SolicitudRow.jsx';
import { GuiaBreve } from './GuiaExamenPage.jsx';
import { DATOS_INICIALES, ESTADOS } from '../data/solicitudes.js';
import { obtenerSolicitudes } from '../services/solicitudesApi.js';

export default function SolicitudesPage() {
  const [solicitudes, setSolicitudes] = useState(DATOS_INICIALES);
  const [estado, setEstado] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [servicioConectado, setServicioConectado] = useState(false);

  // P3 (1 pt): utilizar useRef para enfocar la búsqueda.
  const buscarRef = useRef(null);

  const cargar = useCallback(async () => {
    // P4 (1 pt): activar/desactivar el indicador de carga.
    // P4 (1 pt): mostrar mensaje si ocurre un error HTTP.
    try {
      const datos = await obtenerSolicitudes();
      if (Array.isArray(datos)) { setSolicitudes(datos); setServicioConectado(true); }
    } catch (e) {
      setServicioConectado(false);
      console.warn('Consulta pendiente:', e.message);
    }
    // P4: asegurar la limpieza del estado de carga con finally.
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  // P2 (4 pts): implementar filtro por estado y búsqueda sin distinguir
  // mayúsculas, combinar criterios y reflejar el contador/estado vacío.
  const visibles = solicitudes;

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">GESTIÓN / SOLICITUDES</p>
          <h1>Solicitudes</h1>
          <p className="intro">Consulta y organiza los requerimientos del campus.</p>
        </div>
        <Link className="btn btn-primary" to="/nueva">
          <Icon name="plus" size={17} /> Nueva solicitud
        </Link>
      </div>

      <GuiaBreve items={[1,2,3,4]} />
      <div className="list-summary">
        <div>
          <span className="list-summary-count">{solicitudes.length}</span>
          <span>Solicitudes registradas</span>
        </div>
        <span className={`service-badge ${error ? 'service-badge--error' : ''}`}>
          <span className="service-dot" />
          {error ? 'Servicio con incidencias' : servicioConectado ? 'API local conectada' : 'Datos de ejemplo'}
        </span>
      </div>

      <section className="table-panel" aria-label="Listado de solicitudes">
        <div className="table-panel-head">
          <div>
            <h2>Todas las solicitudes</h2>
            <p>Filtra para encontrar lo que necesitas</p>
          </div>
          <span className="table-result" data-testid="contador-resultados">
            {visibles.length} resultados
          </span>
        </div>

        <div className="filters-row">
          <div className="search-field">
            <Icon name="search" size={19} />
            <input
              aria-label="Buscar solicitudes"
              data-testid="input-busqueda"
              
              placeholder="Buscar por solicitud o código..."
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
            />
          </div>
          <div className="filter-right">
            <label className="filter-select-label">
              Estado
              <select data-testid="filtro-estado" value={estado}
                onChange={e => setEstado(e.target.value)}>
                {ESTADOS.map(x => <option value={x} key={x}>{x}</option>)}
              </select>
            </label>
            <button type="button" className="btn btn-secondary btn-icon-text"
              data-testid="boton-enfocar" >
              <Icon name="focus" size={17} /> Enfocar
            </button>
          </div>
        </div>

        {error && (
          <div role="alert" className="inline-alert" data-testid="error-servicio">
            <Icon name="alert" size={18} />
            <span>{error}</span>
            <button type="button" className="btn btn-secondary btn-small"
              data-testid="reintentar" >
              <Icon name="refresh" size={15} /> Reintentar
            </button>
          </div>
        )}
        {cargando && (
          <div className="inline-loading" data-testid="cargando">
            <span className="loader" /> Sincronizando solicitudes...
          </div>
        )}

        <div className="table-scroll">
          <table className="solicitudes-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Solicitud / Área</th>
                <th>Estado</th>
                <th>Prioridad</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody data-testid="tabla-solicitudes">
              {/* P1 (1 pt): mostrar las solicitudes con map y SolicitudRow. */}
              {visibles.length > 0 && <tr><td colSpan="5" className="todo-cell">
                El listado estará disponible al completar la pregunta 1.
              </td></tr>}
            </tbody>
          </table>
        </div>
        {visibles.length === 0 && (
          <div className="empty-state" data-testid="sin-resultados">
            <Icon name="search" size={25} />
            <strong>No encontramos coincidencias</strong>
            <span>Prueba con otro término o cambia el filtro de estado.</span>
          </div>
        )}
        <div className="table-panel-foot">
          <span>Mostrando {visibles.length} de {solicitudes.length} solicitudes</span>
          <span>Información de uso interno</span>
        </div>
      </section>
    </>
  );
}
