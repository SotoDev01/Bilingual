// Importamos la función servidor para cerrar sesión
import { signOut } from '@/app/actions/auth'
// Importamos componentes de UI
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
// Importamos íconos
import { User, Bell, Shield, LogOut } from 'lucide-react'
// Importamos el cliente de Supabase
import { createClient } from '@/lib/supabase'

// Componente servidor para la página de configuración
export default async function SettingsPage() {
  // Creamos el cliente de Supabase
  const supabase = await createClient()
  // Obtenemos el usuario autenticado
  const { data: { user } } = await supabase.auth.getUser()

  return (
    // Contenedor principal
    <div className="min-h-screen bg-[#101922] text-white p-6 pb-24">
      {/* Encabezado de la página */}
      <header className="mb-8 pt-4">
        <h1 className="text-2xl font-bold">Settings</h1>
      </header>

      {/* Tarjeta con información del usuario */}
      <div className="flex items-center gap-4 mb-8">
        {/* Avatar del usuario */}
        <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center text-2xl border-2 border-[#137fec]">
          👤
        </div>
        {/* Información del usuario */}
        <div>
          <h2 className="text-lg font-bold text-white">User</h2>
          <p className="text-sm text-slate-400">{user?.email}</p>
        </div>
      </div>

      {/* Sección de opciones de configuración */}
      <div className="space-y-4">
        {/* Tarjeta con opciones de ajustes */}
        <Card className="bg-[#18181b] border-white/5 overflow-hidden">
            {/* Opción 1: Account Preferences */}
            <button className="w-full flex items-center gap-3 p-4 hover:bg-white/5 transition-colors text-left">
                <User className="text-slate-400 w-5 h-5" />
                <span>Account Preferences</span>
            </button>
            {/* Separador */}
            <div className="h-[1px] bg-white/5 mx-4" />
            
            {/* Opción 2: Notifications */}
            <button className="w-full flex items-center gap-3 p-4 hover:bg-white/5 transition-colors text-left">
                <Bell className="text-slate-400 w-5 h-5" />
                <span>Notifications</span>
            </button>
            {/* Separador */}
            <div className="h-[1px] bg-white/5 mx-4" />
            
            {/* Opción 3: Privacy & Security */}
            <button className="w-full flex items-center gap-3 p-4 hover:bg-white/5 transition-colors text-left">
                <Shield className="text-slate-400 w-5 h-5" />
                <span>Privacy & Security</span>
            </button>
        </Card>

        {/* Formulario para cerrar sesión */}
        <form action={signOut}>
            {/* Botón de Sign Out */}
            <Button variant="destructive" className="w-full bg-red-500/10 text-red-500 hover:bg-red-500/20 border border-red-500/20 h-12">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
            </Button>
        </form>
      </div>
    </div>
  )
}
