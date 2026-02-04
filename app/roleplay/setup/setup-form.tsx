'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { createChatSession } from '@/app/actions/roleplay' 
import { Loader2, User, Bot, CheckCircle2, AlertTriangle } from 'lucide-react'

export function SetupForm({ scenarios, userId }: { scenarios: any[], userId: string }) {
  const [selectedScenario, setSelectedScenario] = useState<any>(null)
  const [userRoleSelection, setUserRoleSelection] = useState<'role1' | 'role2'>('role1')
  const [error, setError] = useState<string>("") // <--- Nuevo estado de error
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const handleStart = () => {
    if (!selectedScenario) return;
    setError(""); // Limpiamos errores previos

    startTransition(async () => {
      try {
        const myRole = userRoleSelection === 'role1' ? selectedScenario.roles.user : selectedScenario.roles.ai;
        const aiRole = userRoleSelection === 'role1' ? selectedScenario.roles.ai : selectedScenario.roles.user;

        const sessionId = await createChatSession({
          userId,
          scenarioTitle: selectedScenario.title,
          scenarioContext: selectedScenario.context,
          userRole: myRole,
          aiRole: aiRole
        })

        if (!sessionId) throw new Error("Failed to create session ID");

        router.push(`/roleplay/chat/${sessionId}`)
      } catch (err) {
        console.error(err);
        setError("Could not start conversation. Please try again."); // <--- Mensaje para el usuario
      }
    })
  }

  return (
    <div className="space-y-8 pb-20">
      
      {/* 🔴 MENSAJE DE ERROR */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 animate-pulse">
            <AlertTriangle className="w-5 h-5" />
            <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      {/* ... (El resto del código de selección de escenarios sigue igual) ... */}
      
      {/* Sección 1: Seleccionar escenario */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider pl-1">1. Pick a Situation</h3>
        <div className="grid grid-cols-1 gap-3">
            {scenarios.map((scene: any, idx: number) => (
            <div 
                key={idx}
                onClick={() => {
                    setSelectedScenario(scene);
                    setUserRoleSelection('role1'); 
                    setError(""); // Limpiar error al seleccionar otro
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
                    {selectedScenario === scene && <CheckCircle2 className="text-[#137fec] w-5 h-5" />}
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed">{scene.context}</p>
            </div>
            ))}
        </div>
      </div>

      {/* Sección 2: Personaje y Botón Start */}
      {selectedScenario && (
        <div className="space-y-4 animate-in slide-in-from-bottom-6 fade-in duration-500">
          <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider pl-1">2. Choose your Character</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div 
                onClick={() => setUserRoleSelection('role1')}
                className={`cursor-pointer rounded-2xl border-2 p-4 flex flex-col items-center justify-center gap-3 transition-all h-40 text-center relative group
                ${userRoleSelection === 'role1' ? 'border-[#137fec] bg-[#137fec] text-white shadow-lg' : 'border-zinc-800 bg-[#18181b] text-zinc-400'}`}
            >
              <div className={`p-3 rounded-full ${userRoleSelection === 'role1' ? 'bg-white/20' : 'bg-zinc-900'}`}><User className="h-6 w-6" /></div>
              <div><span className="block font-bold text-lg">{selectedScenario.roles.user}</span><span className="text-[10px] uppercase mt-1 block opacity-70">Option A</span></div>
            </div>

            <div 
                onClick={() => setUserRoleSelection('role2')}
                className={`cursor-pointer rounded-2xl border-2 p-4 flex flex-col items-center justify-center gap-3 transition-all h-40 text-center relative group
                ${userRoleSelection === 'role2' ? 'border-[#137fec] bg-[#137fec] text-white shadow-lg' : 'border-zinc-800 bg-[#18181b] text-zinc-400'}`}
            >
              <div className={`p-3 rounded-full ${userRoleSelection === 'role2' ? 'bg-white/20' : 'bg-zinc-900'}`}><Bot className="h-6 w-6" /></div>
              <div><span className="block font-bold text-lg">{selectedScenario.roles.ai}</span><span className="text-[10px] uppercase mt-1 block opacity-70">Option B</span></div>
            </div>
          </div>

          <Button 
            onClick={handleStart} 
            disabled={isPending}
            className="w-full h-14 text-lg bg-white text-black hover:bg-zinc-200 mt-6 rounded-xl font-bold shadow-xl"
          >
            {isPending ? <Loader2 className="animate-spin mr-2" /> : "Start Conversation"}
          </Button>
        </div>
      )}
    </div>
  )
}