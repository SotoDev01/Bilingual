// Marcamos este componente como cliente (interactividad del lado del navegador)
'use client'

// Importamos componentes de UI
import { Card } from '@/components/ui/card'
// Importamos íconos
import { Trophy, Flame, Star, TrendingUp } from 'lucide-react'

// Componente de página para mostrar el progreso del usuario
export default function ProgressPage() {
  return (
    // Contenedor principal con fondo oscuro
    <div className="min-h-screen bg-[#101922] text-white p-6 pb-24">
      {/* Encabezado de la página */}
      <header className="mb-8 pt-4">
        <h1 className="text-2xl font-bold">Your Progress</h1>
        <p className="text-slate-400">Keep up the momentum!</p>
      </header>

      {/* Grid con estadísticas principales */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {/* Tarjeta 1: Day Streak (racha de días) */}
        <Card className="bg-[#18181b] border-white/5 p-4 flex flex-col items-center justify-center text-center py-8">
          {/* Icono con fondo coloreado */}
          <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-3">
            <Flame className="text-orange-500 w-6 h-6" />
          </div>
          {/* Número principal */}
          <span className="text-3xl font-bold text-white">12</span>
          {/* Etiqueta */}
          <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Day Streak</span>
        </Card>

        {/* Tarjeta 2: Total XP */}
        <Card className="bg-[#18181b] border-white/5 p-4 flex flex-col items-center justify-center text-center py-8">
          {/* Icono con fondo coloreado */}
          <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center mb-3">
            <Star className="text-purple-500 w-6 h-6" />
          </div>
          {/* Número principal */}
          <span className="text-3xl font-bold text-white">450</span>
          {/* Etiqueta */}
          <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Total XP</span>
        </Card>
      </div>

      {/* Sección: Nivel actual */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Current Level</h2>
        </div>
        {/* Tarjeta del nivel con gradiente azul */}
        <Card className="bg-gradient-to-br from-blue-900 to-[#101922] border-blue-500/30 p-6 relative overflow-hidden">
          <div className="relative z-10">
             {/* Información del nivel */}
             <div className="flex items-center gap-3 mb-2">
                <Trophy className="text-yellow-400 w-5 h-5" />
                <span className="font-bold text-lg">B1 - Intermediate</span>
             </div>
             {/* Descripción */}
             <p className="text-sm text-blue-200 mb-4">You are making great progress! You can now handle most travel situations.</p>
             {/* Barra de progreso */}
             <div className="w-full bg-black/30 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-[65%]"></div>
             </div>
             {/* Porcentaje de progreso */}
             <p className="text-xs text-right mt-2 text-blue-300">65% to B2</p>
          </div>
          {/* Efecto de brillo de fondo */}
          <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full"></div>
        </Card>
      </section>
      
      {/* Sección: Actividad reciente */}
      <section>
        <h2 className="text-lg font-bold mb-4">Recent Activity</h2>
        {/* Contenedor de items de actividad */}
        <div className="space-y-3">
            {/* Mapear items de actividad */}
            {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-[#18181b] border border-white/5">
                    {/* Icono de actividad */}
                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                        <TrendingUp className="text-green-500 w-5 h-5" />
                    </div>
                    {/* Contenido de la actividad */}
                    <div>
                        <p className="font-medium text-sm">Completed "Ordering Coffee"</p>
                        <p className="text-xs text-slate-500">+15 XP • Yesterday</p>
                    </div>
                </div>
            ))}
        </div>
      </section>
    </div>
  )
}
