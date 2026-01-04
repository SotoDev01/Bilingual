// Marcamos este componente como cliente (interactividad del lado del navegador)
"use client"

// Importamos React para los tipos de componentes
import * as React from "react"
// Importamos el componente Label primitivo de Radix UI
import * as LabelPrimitive from "@radix-ui/react-label"

// Importamos función utilitaria para combinar clases
import { cn } from "@/lib/utils"

// Componente Label: etiqueta reutilizable para inputs y otros elementos
function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        // Estilos base del label
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        // Clases personalizadas pasadas como prop
        className
      )}
      {...props}
    />
  )
}

// Exportamos el componente Label
export { Label }
