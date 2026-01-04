// Marcamos este componente como cliente (interactividad del lado del navegador)
'use client'

// Importamos hooks de React
import { useState, useTransition } from 'react'
// Importamos hook de navegación
import { useRouter } from 'next/navigation'
// Importamos componentes de UI
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
// Importamos función servidor para crear la sesión de chat
import { createChatSession } from '@/app/actions/roleplay' 
// Importamos íconos
import { Loader2, User, Bot, CheckCircle2 } from 'lucide-react'

// Componente formulario para configurar el escenario de roleplay
export function SetupForm({ scenarios, userId }: { scenarios: any[], userId: string }) {
  // Estado para almacenar el escenario seleccionado
  const [selectedScenario, setSelectedScenario] = useState<any>(null)
  // Estado para seleccionar qué rol toma el usuario (role1 o role2)
  const [userRoleSelection, setUserRoleSelection] = useState<'role1' | 'role2'>('role1')
  // Hook para manejar transiciones asincrónicas
  const [isPending, startTransition] = useTransition()
  // Hook para navegación
  const router = useRouter()

  // Función para iniciar la conversación
  const handleStart = () => {
    // Validar que hay escenario seleccionado
    if (!selectedScenario) return;

    // Ejecutar en transición
    startTransition(async () => {
      // Determinar qué rol toma el usuario y cuál la IA
      const myRole = userRoleSelection === 'role1' ? selectedScenario.roles.user : selectedScenario.roles.ai;
      const aiRole = userRoleSelection === 'role1' ? selectedScenario.roles.ai : selectedScenario.roles.user;

      // Crear la sesión de chat en la base de datos
      const sessionId = await createChatSession({
        userId,
        scenarioTitle: selectedScenario.title,
        scenarioContext: selectedScenario.context,
        userRole: myRole,
        aiRole: aiRole
      })

      // Redirigir a la página de chat con la nueva sesión
      router.push(`/roleplay/chat/${sessionId}`)
    })
  }

  return (
    <div className="space-y-8 pb-20">
      {/* Sección 1: Seleccionar escenario */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider pl-1">1. Pick a Situation</h3>
        <div className="grid grid-cols-1 gap-3">
            {/* Mapear cada escenario como tarjeta seleccionable */}
            {scenarios.map((scene: any, idx: number) => (
            <div 
                key={idx}
                onClick={() => {
                    // Seleccionar escenario y resetear rol a role1
                    setSelectedScenario(scene);
                    setUserRoleSelection('role1'); 
                }}
                className={`p-5 rounded-xl cursor-pointer border-2 transition-all duration-200 relative ${
                selectedScenario === scene 
                    ? 'border-[#137fec] bg-[#137fec]/10 shadow-[0_0_20px_rgba(19,127,236,0.1)]' 
                    : 'border-zinc-800 bg-[#18181b] hover:border-zinc-700'
                }`}
            >
                <div className="flex justify-between items-start mb-2">
                    <h3 className={`font-bold text-lg ${selectedScenario === scene ? 'text-white' : 'text-zinc-200'}`}>
                        {scene.title}
                    </h3>
                    {/* Mostrar checkmark si está seleccionado */}
                    {selectedScenario === scene && <CheckCircle2 className="text-[#137fec] w-5 h-5" />}
                </div>
                {/* Descripción del escenario */}
                <p className="text-zinc-400 text-sm leading-relaxed">{scene.context}</p>
            </div>
            ))}
        </div>
      </div>

      {/* Sección 2: Seleccionar personaje (solo se muestra si hay escenario seleccionado) */}
      {selectedScenario && (
        <div className="space-y-4 animate-in slide-in-from-bottom-6 fade-in duration-500">
          <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider pl-1">2. Choose your Character</h3>
          
          <div className="grid grid-cols-2 gap-4">
            {/* Opción A: Primer rol (usuario) */}
            <div 
                onClick={() => setUserRoleSelection('role1')}
                className={`cursor-pointer rounded-2xl border-2 p-4 flex flex-col items-center justify-center gap-3 transition-all h-40 text-center relative group
                ${userRoleSelection === 'role1' 
                    ? 'border-[#137fec] bg-[#137fec] text-white shadow-lg shadow-blue-900/20' 
                    : 'border-zinc-800 bg-[#18181b] text-zinc-400 hover:bg-zinc-800 hover:border-zinc-600'
                }`}
            >
              {/* Icono del rol */}
              <div className={`p-3 rounded-full ${userRoleSelection === 'role1' ? 'bg-white/20' : 'bg-zinc-900 group-hover:bg-zinc-950'}`}>
                <User className="h-6 w-6" />
              </div>
              <div>
                {/* Nombre del rol */}
                <span className="block font-bold text-lg leading-tight">{selectedScenario.roles.user}</span>
                {/* Etiqueta */}
                <span className={`text-[10px] uppercase tracking-widest mt-1 block ${userRoleSelection === 'role1' ? 'text-blue-200' : 'text-zinc-600'}`}>
                    Option A
                </span>
              </div>
            </div>

            {/* Opción B: Segundo rol (IA) */}
            <div 
                onClick={() => setUserRoleSelection('role2')}
                className={`cursor-pointer rounded-2xl border-2 p-4 flex flex-col items-center justify-center gap-3 transition-all h-40 text-center relative group
                ${userRoleSelection === 'role2' 
                    ? 'border-[#137fec] bg-[#137fec] text-white shadow-lg shadow-blue-900/20' 
                    : 'border-zinc-800 bg-[#18181b] text-zinc-400 hover:bg-zinc-800 hover:border-zinc-600'
                }`}
            >
              {/* Icono del rol */}
              <div className={`p-3 rounded-full ${userRoleSelection === 'role2' ? 'bg-white/20' : 'bg-zinc-900 group-hover:bg-zinc-950'}`}>
                <Bot className="h-6 w-6" />
              </div>
              <div>
                {/* Nombre del rol */}
                <span className="block font-bold text-lg leading-tight">{selectedScenario.roles.ai}</span>
                {/* Etiqueta */}
                <span className={`text-[10px] uppercase tracking-widest mt-1 block ${userRoleSelection === 'role2' ? 'text-blue-200' : 'text-zinc-600'}`}>
                    Option B
                </span>
              </div>
            </div>
          </div>

          {/* Botón para iniciar conversación */}
          <Button 
            onClick={handleStart} 
            disabled={isPending}
            className="w-full h-14 text-lg bg-white text-black hover:bg-zinc-200 mt-6 rounded-xl font-bold shadow-xl"
          >
            {/* Mostrar spinner si está cargando */}
            {isPending ? <Loader2 className="animate-spin mr-2" /> : "Start Conversation"}
          </Button>
        </div>
      )}
    </div>
  )
}
