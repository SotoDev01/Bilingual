// Marcamos este componente como cliente (interactividad del lado del navegador)
'use client'

// Importamos hooks de React para estado y transiciones
import { useState, useTransition } from 'react'
// Importamos componentes de UI
import { Button } from '@/components/ui/button'
// Importamos la función servidor para actualizar el nivel
import { updateUserLevel } from '@/app/actions/onboarding'
// Importamos icono de carga
import { Loader2 } from 'lucide-react'

// Array con los niveles de inglés disponibles según el estándar CEFR
const LEVELS = [
  { id: 'A1', label: 'A1 - Principiante' },
  { id: 'A2', label: 'A2 - Básico' },
  { id: 'B1', label: 'B1 - Intermedio' },
  { id: 'B2', label: 'B2 - Intermedio Alto' },
  { id: 'C1', label: 'C1 - Avanzado' },
  { id: 'C2', label: 'C2 - Experto' },
]

// Componente de página para seleccionar el nivel de inglés
export default function LevelSelectionPage() {
  // Hook para manejar transiciones asincrónicas
  const [isPending, startTransition] = useTransition()
  // Estado para almacenar el nivel seleccionado
  const [selected, setSelected] = useState<string | null>(null)

  // Función para manejar la selección de un nivel
  const handleSelect = (levelId: string) => {
    // Actualizar el estado local del nivel seleccionado
    setSelected(levelId)
    // Ejecutar la acción de servidor en transición
    startTransition(async () => {
      await updateUserLevel(levelId)
    })
  }

  return (
    // Contenedor principal con fondo oscuro
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 text-white">
      <div className="max-w-md w-full space-y-8">
        {/* Sección de título y descripción */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">
            What is your level of English?
          </h1>
          <p className="text-zinc-400">
            Select the option that best describes you.
          </p>
        </div>

        {/* Contenedor de botones de niveles */}
        <div className="space-y-3">
          {/* Mapear cada nivel del array LEVELS */}
          {LEVELS.map((level) => (
            <Button
              key={level.id}
              variant="outline"
              disabled={isPending}
              onClick={() => handleSelect(level.id)}
              className={`
                w-full h-14 text-lg justify-start px-6 border-zinc-800 hover:bg-zinc-900 hover:text-white transition-all
                ${selected === level.id ? 'bg-zinc-100 text-black border-white hover:bg-white hover:text-black' : 'bg-transparent text-zinc-300'}
              `}
            >
              {/* Mostrar spinner si está cargando y este es el nivel seleccionado */}
              {isPending && selected === level.id ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : null}
              {/* Texto del nivel */}
              {level.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
