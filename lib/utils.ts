// Importamos clsx para combinar clases condicionalmente
import { clsx, type ClassValue } from "clsx"
// Importamos twMerge para resolver conflictos de clases de Tailwind
import { twMerge } from "tailwind-merge"

// Función utilitaria para combinar y resolver clases de Tailwind CSS
export function cn(...inputs: ClassValue[]) {
  // twMerge resuelve conflictos de clases de Tailwind
  // clsx combina las clases de forma condicional
  return twMerge(clsx(inputs))
}
