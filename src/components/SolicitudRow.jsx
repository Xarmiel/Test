import React from 'react';
import EstadoTag from './EstadoTag.jsx';
// PREGUNTA 1: componente reutilizable que recibe una solicitud mediante props.
export default function SolicitudRow({ solicitud }) {
  // P1 (1,5 pts): recibir solicitud por props y presentar código, título,
  // área, estado, prioridad y fecha en una fila de tabla (<tr>).
  // Puedes reutilizar el componente EstadoTag ya preparado.
  return <tr><td colSpan="5" className="todo-cell">Completa el componente SolicitudRow.</td></tr>;
}
