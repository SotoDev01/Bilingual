// Marcamos este componente como cliente (interactividad del lado del navegador)
'use client'

// Importamos el componente Link de Next.js para navegación
import Link from 'next/link'
// Importamos hook para obtener la ruta actual
import { usePathname } from 'next/navigation'

// Componente de navegación inferior
export function BottomNav() {
  // Obtenemos la ruta actual
  const pathname = usePathname()

  // No mostrar el bottom nav en ciertas rutas
  if (pathname === '/login' || pathname.includes('/onboarding') || pathname.includes('/chat')) {
    return null
  }

  // Función para determinar si la ruta actual es la activa
  const isActive = (path: string) => pathname === path

  return (
    // Barra de navegación fija en la parte inferior
    <nav className="fixed bottom-0 left-0 w-full bg-[#101922]/90 backdrop-blur-lg border-t border-white/5 pb-6 pt-2 z-50">
      <div className="flex justify-around items-center h-16">
        
        {/* Enlace a Home */}
        <Link href="/home" className="flex flex-col items-center gap-1 w-16 group">
          <span className={`material-symbols-outlined transition-colors ${isActive('/home') ? 'text-[#137fec] filled' : 'text-slate-500'}`}>
            home
          </span>
          <span className={`text-[10px] font-medium ${isActive('/home') ? 'text-[#137fec]' : 'text-slate-500'}`}>
            Home
          </span>
        </Link>

        {/* Enlace a Courses/Modo */}
        <Link href="/mode" className="flex flex-col items-center gap-1 w-16 group">
          <span className={`material-symbols-outlined transition-colors ${isActive('/mode') ? 'text-[#137fec] filled' : 'text-slate-500'}`}>
            menu_book
          </span>
          <span className={`text-[10px] font-medium ${isActive('/mode') ? 'text-[#137fec]' : 'text-slate-500'}`}>
            Courses
          </span>
        </Link>

        {/* Enlace a Progress/Estadísticas */}
        <Link href="/progress" className="flex flex-col items-center gap-1 w-16 group">
          <span className={`material-symbols-outlined transition-colors ${isActive('/progress') ? 'text-[#137fec] filled' : 'text-slate-500'}`}>
            bar_chart
          </span>
          <span className={`text-[10px] font-medium ${isActive('/progress') ? 'text-[#137fec]' : 'text-slate-500'}`}>
            Stats
          </span>
        </Link>

        {/* Enlace a Settings */}
        <Link href="/settings" className="flex flex-col items-center gap-1 w-16 group">
          <span className={`material-symbols-outlined transition-colors ${isActive('/settings') ? 'text-[#137fec] filled' : 'text-slate-500'}`}>
            settings
          </span>
          <span className={`text-[10px] font-medium ${isActive('/settings') ? 'text-[#137fec]' : 'text-slate-500'}`}>
            Settings
          </span>
        </Link>

      </div>
    </nav>
  )
}
