import React from 'react';
import { Link } from 'react-router-dom';
// P1.4 (0.5 pt): si alguien escribe una ruta desconocida, debe reconocer
// que esa página no existe y ofrecer una forma de volver al resumen.
// Evita eliminar el componente: completa este estado pendiente.
export default function NotFoundPage() {
  return <div className="not-found"><h1>Ruta pendiente</h1><p>Completa el aviso para una ruta inexistente.</p><Link to="/">Volver</Link></div>;
}
