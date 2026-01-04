// Marcamos este componente como cliente (interactividad del lado del navegador)
'use client'

// Importamos hooks de React para estado y transiciones
import { useState, useTransition } from 'react'
// Importamos componentes de UI
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
// Importamos la función servidor para actualizar intereses
import { updateUserInterests } from '@/app/actions/onboarding'
// Importamos íconos
import { Loader2, X, Plus } from 'lucide-react'


// Componente de página para seleccionar intereses del usuario
export default function InterestsPage() {
  // Hook para manejar transiciones asincrónicas
  const [isPending, startTransition] = useTransition()
  // Estado para el valor actual del input
  const [inputValue, setInputValue] = useState('')
  // Estado para almacenar los intereses agregados
  const [interests, setInterests] = useState<string[]>([])

  // Función para agregar un nuevo interés a la lista
  const addInterest = () => {
    // Si el input está vacío, no hacer nada
    if (!inputValue.trim()) return
    // Si el interés ya existe, no agregarlo duplicado
    if (interests.includes(inputValue.trim())) return 
    
    // Agregar el nuevo interés a la lista
    setInterests([...interests, inputValue.trim()])
    // Limpiar el input
    setInputValue('')
  }

  // Función para remover un interés de la lista
  const removeInterest = (interestToRemove: string) => {
    // Filtrar el interés a remover
    setInterests(interests.filter(i => i !== interestToRemove))
  }

  // Función para proceder al siguiente paso
  const handleNext = () => {
    // Si no hay intereses, no permitir continuar
    if (interests.length === 0) return
    
    // Ejecutar la acción de servidor en transición
    startTransition(async () => {
      await updateUserInterests(interests)
    })
  }

  return (
    // Contenedor principal con fondo oscuro
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-6 text-white">
      <div className="max-w-md w-full space-y-8">
        
        {/* Sección de título y descripción */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">What do you like?</h1>
          <p className="text-zinc-400">
            Type your interests (e.g., Pokémon, Football, Startups) so AI can build scenarios for you.
          </p>
        </div>

        {/* Input para agregar intereses */}
        <div className="flex gap-2">
          <Input 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addInterest()}
            placeholder="Type an interest..." 
            className="bg-zinc-900 border-zinc-700 text-white"
          />
          {/* Botón para agregar interés */}
          <Button onClick={addInterest} size="icon" variant="secondary">
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Contenedor de intereses agregados */}
        <div className="flex flex-wrap gap-2 min-h-[100px] content-start">
          {/* Mapear cada interés como un chip/tag */}
          {interests.map((interest) => (
            <div key={interest} className="flex items-center gap-1 bg-zinc-800 px-3 py-1 rounded-full text-sm border border-zinc-700 animate-in fade-in zoom-in duration-200">
              <span>{interest}</span>
              {/* Botón para remover el interés */}
              <button onClick={() => removeInterest(interest)} className="text-zinc-400 hover:text-white">
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
          {/* Mensaje si no hay intereses agregados */}
          {interests.length === 0 && (
            <p className="text-zinc-600 text-sm italic w-full text-center mt-4">
              Add at least one interest to continue...
            </p>
          )}
        </div>

        {/* Botón para finalizar el onboarding */}
        <Button 
          onClick={handleNext} 
          disabled={interests.length === 0 || isPending}
          className="w-full bg-white text-black hover:bg-zinc-200"
        >
          {/* Mostrar spinner si está cargando */}
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Finish Onboarding
        </Button>

      </div>
    </div>
  )
}
