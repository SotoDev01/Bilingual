// Marcamos este componente como cliente (interactividad del lado del navegador)
'use client'

// Importamos el hook para navegación en Next.js
import { useRouter } from 'next/navigation'
// Importamos componentes de UI
import { Card } from '@/components/ui/card'
// Importamos íconos de la librería lucide-react
import { ArrowLeft, MessageSquare, StickyNote, HelpCircle, ChevronRight } from 'lucide-react'


// Componente de página para seleccionar el modo de aprendizaje
export default function ModeSelectorPage() {
  // Hook para navegar entre rutas
  const router = useRouter()

  return (
    // Contenedor principal con fondo oscuro
    <div className="min-h-screen bg-zinc-950 text-white p-6 flex flex-col">
      {/* Encabezado con botón atrás y título */}
      <header className="flex items-center justify-between mb-8 pt-4">
        {/* Botón para volver a la página anterior */}
        <button onClick={() => router.back()} className="h-10 w-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-zinc-800">
          <ArrowLeft className="h-5 w-5" />
        </button>
        {/* Título del encabezado */}
        <span className="text-sm font-semibold text-zinc-500 uppercase tracking-widest">SELECT MODE</span>
        {/* Espaciador para centrar el título */}
        <div className="w-10" />
      </header>

      {/* Sección de título y descripción */}
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-bold">How do you want to learn?</h1>
        <p className="text-zinc-400">Select a learning method designed to match your current energy.</p>
      </div>

      {/* Contenedor de tarjetas de modos de aprendizaje */}
      <div className="flex flex-col gap-4">
        {/* Tarjeta 1: Role-Play (activa) */}
        <Card 
          onClick={() => router.push('/roleplay/setup')}
          className="bg-zinc-900 border-zinc-800 p-4 flex items-center gap-4 hover:bg-zinc-800 transition-colors cursor-pointer group"
        >
          {/* Icono con fondo coloreado */}
          <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-500/20">
            <MessageSquare className="h-6 w-6" />
          </div>
          {/* Contenido de texto */}
          <div className="flex-1">
            <h3 className="font-bold text-lg group-hover:text-blue-400 transition-colors">Role-Play</h3>
            <p className="text-sm text-zinc-500">Act out real-world scenarios</p>
          </div>
          {/* Icono de navegación */}
          <ChevronRight className="text-zinc-600 group-hover:text-white" />
        </Card>

        {/* Tarjeta 2: Flashcards (deshabilitada) */}
        <Card className="bg-zinc-900 border-zinc-800 p-4 flex items-center gap-4 opacity-50 cursor-not-allowed">
          {/* Icono con fondo coloreado */}
          <div className="h-12 w-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <StickyNote className="h-6 w-6" />
          </div>
          {/* Contenido de texto */}
          <div className="flex-1">
            <h3 className="font-bold text-lg">Flashcards</h3>
            <p className="text-sm text-zinc-500">Memorize vocabulary quickly</p>
          </div>
          {/* Etiqueta de "Próximamente" */}
          <span className="text-xs bg-zinc-800 px-2 py-1 rounded text-zinc-500">Soon</span>
        </Card>

        {/* Tarjeta 3: Quiz Challenge (deshabilitada) */}
        <Card className="bg-zinc-900 border-zinc-800 p-4 flex items-center gap-4 opacity-50 cursor-not-allowed">
          {/* Icono con fondo coloreado */}
          <div className="h-12 w-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500">
            <HelpCircle className="h-6 w-6" />
          </div>
          {/* Contenido de texto */}
          <div className="flex-1">
            <h3 className="font-bold text-lg">Quiz Challenge</h3>
            <p className="text-sm text-zinc-500">Test your knowledge now</p>
          </div>
          {/* Etiqueta de "Próximamente" */}
          <span className="text-xs bg-zinc-800 px-2 py-1 rounded text-zinc-500">Soon</span>
        </Card>
      </div>
    </div>
  )
}
