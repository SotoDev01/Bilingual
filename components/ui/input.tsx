// Importamos React para los tipos de componentes
import * as React from "react"

// Importamos función utilitaria para combinar clases
import { cn } from "@/lib/utils"

// Componente Input: campo de entrada de texto reutilizable
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        // Estilos base del input
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        // Estilos cuando el input está enfocado
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        // Estilos cuando hay error de validación (aria-invalid)
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        // Clases personalizadas pasadas como prop
        className
      )}
      {...props}
    />
  )
}

// Exportamos el componente Input
export { Input }
