import asignacion from '../../variante.json';
import escenarios from './escenarios.json';

// Cuatro contextos, la misma dificultad y la misma interfaz React.
export const VARIANTE = asignacion.variante in escenarios ? asignacion.variante : 'A';
export const PUESTO = Number.isInteger(Number(asignacion.puesto)) ? Number(asignacion.puesto) : null;
export const CASO = escenarios[VARIANTE];
export const DATOS_INICIALES = CASO.registros;
export const ESTADOS = ['Todos', 'Pendiente', 'En proceso', 'Resuelta'];
export const AREAS = ['Tecnología', 'Biblioteca', 'Laboratorios', 'Servicios académicos'];
export const PRIORIDADES = ['Alta', 'Media', 'Baja'];
