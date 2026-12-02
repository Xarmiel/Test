import React from 'react';
export default function EstadoTag({ estado }) {
  const cls = estado === 'Resuelta' ? 'resuelta' : estado === 'En proceso' ? 'proceso' : 'pendiente';
  return <span className={`estado estado--${cls}`}><span className="estado-dot" />{estado}</span>;
}
