'use client'

import { useState } from 'react'
import Link from 'next/link'
import { signOut } from '@/app/actions/auth' 
import { LogOut, User, Settings, RefreshCw, History } from 'lucide-react'

export function ProfileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      {/* EL BOTÓN (ICONO DE PERFIL) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xl hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-[#137fec] z-50 relative"
      >
        👤
      </button>

      {/* EL MENÚ DESPLEGABLE */}
      {isOpen && (
        <>
          {/* Fondo invisible para cerrar al hacer clic fuera */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)} 
          />
          
          {/* Contenido del menú */}
          <div className="absolute right-0 top-14 w-60 bg-[#18181b] border border-slate-800 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            <div className="p-2 space-y-1">
              {/* Opción: Ajustes */}
              <Link 
                href="/settings" 
                className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <Settings className="w-4 h-4 text-slate-400" />
                <span>Settings</span>
              </Link>
              <Link 
                href="/history" 
                className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <History className="w-4 h-4 text-slate-400" />
                <span>Chat History</span>
              </Link>
              {/* Opción: ACTUALIZAR PERFIL (Recalibrar) */}
              <Link 
                href="/onboarding/level" 
                className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5 rounded-lg transition-colors group"
                onClick={() => setIsOpen(false)}
              >
                <div className="w-8 h-8 rounded-full bg-[#137fec]/10 flex items-center justify-center group-hover:bg-[#137fec]/20 transition-colors">
                    <RefreshCw className="w-4 h-4 text-[#137fec]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-medium">Update Level</span>
                  <span className="text-[10px] text-slate-500">Change difficulty & interests</span>
                </div>
              </Link>

              <div className="h-[1px] bg-slate-800 my-1" />

              {/* Opción: Cerrar Sesión */}
              <button 
                onClick={async () => await signOut()}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-left"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}