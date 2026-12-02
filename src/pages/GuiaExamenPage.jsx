import { VARIANTE, PUESTO, CASO } from '../data/solicitudes.js';
import React from 'react';
import { Link } from 'react-router-dom';

// Guía visible durante el examen: enunciados y pruebas de aceptación, NO soluciones.
const retos = [
  { id: 1, pts: '4', title: 'Componentes y navegación', route: '/solicitudes', routeText: 'Abrir solicitudes',
    objective: 'Representar registros mediante un componente reutilizable y completar la navegación.',
    checks: ['Cada solicitud muestra código, título, área, estado, prioridad y fecha.', 'La navegación indica la sección actual.', 'Abrir una dirección inexistente, por ejemplo /ruta-incorrecta, muestra una página 404.'],
    files: ['src/components/SolicitudRow.jsx', 'src/pages/SolicitudesPage.jsx', 'src/components/AppShell.jsx', 'src/App.jsx'] },
  { id: 2, pts: '4', title: 'Estado, filtros y búsqueda', route: '/solicitudes', routeText: 'Probar filtros',
    objective: 'Conseguir que el listado responda a los controles que ya están visibles.',
    checks: ['Seleccionar Pendiente muestra solo solicitudes pendientes.', 'Buscar por texto o código funciona con mayúsculas y minúsculas.', 'Filtro y búsqueda combinados actualizan el contador y muestran el estado vacío cuando corresponde.'],
    files: ['src/pages/SolicitudesPage.jsx'] },
  { id: 3, pts: '3', title: 'Context y referencia', route: '/solicitudes', routeText: 'Probar preferencias',
    objective: 'Compartir la vista compacta y hacer que el botón Enfocar active la búsqueda.',
    checks: ['El interruptor Vista compacta modifica la densidad de las filas.', 'La preferencia se comparte con Context y useContext.', 'Enfocar coloca el cursor de escritura dentro de Buscar.'],
    files: ['src/context/DensidadContext.jsx', 'src/pages/SolicitudesPage.jsx'] },
  { id: 4, pts: '6', title: 'Servicios REST', route: '/solicitudes', routeText: 'Consultar solicitudes',
    objective: 'Conectar GET y POST al servicio local y tratar correctamente la espera y los fallos.',
    checks: ['GET recupera solicitudes y POST crea un registro válido.', 'Durante GET aparece el estado de carga.', 'Ante una falla se ve un mensaje y Reintentar vuelve a consultar (el docente comprobará el fallo controlado).'],
    files: ['src/services/solicitudesApi.js', 'src/pages/SolicitudesPage.jsx'] },
  { id: 5, pts: '3', title: 'Formulario e integración', route: '/nueva', routeText: 'Abrir formulario',
    objective: 'Validar la información y comunicar al usuario el resultado del registro.',
    checks: ['No se acepta un título de menos de 5 ni más de 100 caracteres, ni selecciones vacías.', 'Los campos se recogen y se envían al servicio.', 'Se muestra éxito o error según la respuesta; una falla de POST no anula la validación correcta.'],
    files: ['src/pages/NuevaSolicitudPage.jsx'] }
];

export function GuiaBreve({ items = [], label = 'EN ESTA PANTALLA' }) {
  return <section className="exam-route-hint" aria-label="Guía rápida de esta pantalla">
    <span className="exam-hint-eyebrow">{label}</span>
    <div className="exam-hint-list">{items.map(n => {
      const r = retos.find(item => item.id === n);
      return <span className="exam-hint-chip" key={n}><strong>P{n}</strong> {r?.title}</span>;
    })}</div>
    <Link to="/guia" className="exam-hint-link">Ver instrucciones y archivos →</Link>
  </section>;
}

export function GuiaExamenPage() {
  return <>
    <div className="page-heading exam-page-title">
      <div><p className="eyebrow">EXAMEN FINAL / JAVASCRIPT AVANZADO</p><h1>Guía del examen</h1>
        <p className="intro">Encuentra tu tarea, el archivo que debes editar y una forma rápida de comprobarla.</p></div>
      <span className="exam-total">Puesto {PUESTO ?? '—'} · Variante {VARIANTE} · {CASO.nombre} <span>·</span> 60 min <span>·</span> 5 preguntas <span>·</span> 20 puntos</span>
    </div>
    <section className="exam-start" aria-label="Antes de comenzar">
      <div className="exam-start-icon">✓</div><div><strong>Antes de comenzar</strong><p>Abre el proyecto preparado por el docente con <code>npm run dev</code>, revisa cada reto y guarda tus cambios. No necesitas editar el servidor ni los estilos. Para encontrar un archivo utiliza Ctrl+P (Windows) o Cmd+P (Mac) en VS Code. Si te bloqueas, pasa a otra pregunta: se otorga puntaje parcial.</p></div>
    </section>
    <div className="exam-guide-grid">
    {retos.map(r => <article className="exam-task" key={r.id} id={`pregunta-${r.id}`}>
      <header className="exam-task-top"><span className="exam-task-index">P{r.id}</span><div className="exam-task-heading"><h2>{r.title}</h2><p>{r.objective}</p></div><span className="exam-task-pts">{r.pts} pts</span></header>
      <div className="exam-task-body"><div><h3>Comprueba lo siguiente</h3><ul>{r.checks.map(c => <li key={c}>{c}</li>)}</ul></div>
      <div className="exam-file-group"><h3>Archivos a revisar</h3>{r.files.map(f => <code className="exam-file" key={f}>{f}</code>)}</div></div>
      <div className="exam-task-bottom"><span>Los requisitos se evalúan por separado.</span><Link to={r.route} className="exam-task-link">{r.routeText} →</Link></div>
    </article>)}
    </div>
    <div className="exam-finish"><div><h2>Antes de entregar</h2><p>Guarda el código y comprueba las vistas que pudiste completar. Guarda los archivos del proyecto. El docente realizará una copia automática con el auditor externo. Solo si te lo pide, entrega un ZIP sin <code>node_modules</code> ni <code>dist</code>.</p></div><Link className="btn btn-secondary" to="/solicitudes">Volver al proyecto</Link></div>
    <p className="exam-policy">Consulta de materiales: únicamente los autorizados expresamente por el docente. No utilizar inteligencia artificial ni consultar páginas o servicios externos no autorizados. La consulta de proyectos anteriores requiere autorización institucional.</p>
  </>;
}
