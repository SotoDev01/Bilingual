// Importamos React para los tipos de componentes
import * as React from "react"
// Importamos Slot de Radix UI para composición flexible de componentes
import { Slot } from "@radix-ui/react-slot"
// Importamos CVA (Class Variance Authority) para manejar variantes de estilos
import { cva, type VariantProps } from "class-variance-authority"

// Importamos función utilitaria para combinar clases
import { cn } from "@/lib/utils"

// Definimos las variantes de estilos del botón usando CVA
const buttonVariants = cva(
  // Estilos base aplicados a todos los botones
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    // Variantes disponibles para el botón
    variants: {
      variant: {
        // Variante por defecto (primaria)
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        // Variante destructiva (para acciones peligrosas)
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        // Variante outline (botón con borde)
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        // Variante secundaria
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        // Variante ghost (sin fondo)
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        // Variante link (se parece a un enlace)
        link: "text-primary underline-offset-4 hover:underline",
      },
      // Variantes de tamaño
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    // Variantes por defecto
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// Componente Button reutilizable
function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  // Si asChild es true, usamos Slot para permitir composición; si no, usamos button
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      // Combinamos las clases de variantes con clases personalizadas
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

// Exportamos el componente y las variantes
export { Button, buttonVariants }
