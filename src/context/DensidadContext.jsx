import React, { createContext, useContext, useState } from 'react';
const DensidadContext = createContext(null);
export function DensidadProvider({ children }) {
  // P3 (1,5 pts): crear y actualizar el estado «compacto».
  // Exponer su valor y función modificadora mediante DensidadContext.Provider.
  return <>{children}</>;
}
// P3 (0,5 pt): consumir el Context mediante useContext.
// AppShell ya usa este Hook para ajustar la densidad de la tabla.
export function useDensidad() { return { compacto: false, setCompacto: () => { } }; }
