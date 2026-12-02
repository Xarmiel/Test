import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { AREAS, PRIORIDADES } from '../data/solicitudes.js';
import { registrarSolicitud } from '../services/solicitudesApi.js';
import { GuiaBreve } from './GuiaExamenPage.jsx';
export default function NuevaSolicitudPage() {
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');
  const [enviando, setEnviando] = useState(false);
  async function enviar(e) {
    e.preventDefault();
    const formulario = e.currentTarget;
    setError('');
    setExito('');
    // P5 (1 pt): validar título de 5 a 100 caracteres, área y prioridad.
    // P5 (1 pt): obtener datos con FormData y llamar a registrarSolicitud.
    // P5 (1 pt): mostrar éxito o error en los avisos ya preparados con
    // setExito / setError, según el resultado del intento de registro.
    // El formulario debe conservarse usable aunque el servicio POST falle.
  }
  return <>
    <div className="page-heading"><div><p className="eyebrow">GESTIÓN / NUEVA SOLICITUD</p><h1>Registrar solicitud</h1><p className="intro">Ingresa los datos para iniciar una nueva gestión.</p></div><Link to="/solicitudes" className="btn btn-secondary">Volver al listado</Link></div>
    <GuiaBreve items={[4,5]} />
    <div className="form-layout"><section className="form-panel"><div className="form-panel-head"><span className="form-section-index">01</span><div><h2>Información de la solicitud</h2><p>Los campos con * son obligatorios.</p></div></div>
      <form onSubmit={enviar} noValidate data-testid="formulario-solicitud">
        <div className="field"><label htmlFor="titulo">Asunto de la solicitud <em>*</em></label><input id="titulo" name="titulo" data-testid="campo-titulo" placeholder="Ej. Solicitar acceso al laboratorio" maxLength="100" /><small>Entre 5 y 100 caracteres, describe el requerimiento.</small></div>
        <div className="form-two-col"><div className="field"><label htmlFor="area">Área responsable <em>*</em></label><select id="area" name="area" data-testid="campo-area" defaultValue=""><option value="">Seleccionar área</option>{AREAS.map(a => <option key={a}>{a}</option>)}</select></div><div className="field"><label htmlFor="prioridad">Prioridad <em>*</em></label><select id="prioridad" name="prioridad" data-testid="campo-prioridad" defaultValue=""><option value="">Seleccionar prioridad</option>{PRIORIDADES.map(p => <option key={p}>{p}</option>)}</select></div></div>
        <div className="field"><label htmlFor="detalle">Descripción adicional <span className="optional">(opcional)</span></label><textarea id="detalle" name="detalle" rows="4" placeholder="Añade detalles que ayuden a resolver el caso..." /></div>
        {error && <div className="form-feedback form-feedback--error" role="alert" data-testid="error-formulario"><Icon name="alert" size={18} />{error}</div>}
        {exito && <div className="form-feedback form-feedback--ok" role="status" data-testid="exito-formulario"><Icon name="check" size={18} />{exito}</div>}
        <div className="form-actions"><Link to="/solicitudes" className="btn btn-secondary">Cancelar</Link><button className="btn btn-primary" type="submit" data-testid="enviar-formulario" disabled={enviando}>{enviando ? 'Registrando...' : 'Registrar solicitud'}<Icon name="arrow" size={17} /></button></div>
      </form>
    </section><aside className="help-panel"><div className="help-symbol"><Icon name="list" size={22} /></div><h3>Antes de registrar</h3><p>Verifica que el asunto permita identificar el problema y selecciona el área que atenderá la solicitud.</p><div className="help-rule" /><div className="help-list"><span><Icon name="check" size={17} /> Asunto claro y concreto</span><span><Icon name="check" size={17} /> Área responsable correcta</span><span><Icon name="check" size={17} /> Prioridad del requerimiento</span></div></aside></div>
  </>;
}
