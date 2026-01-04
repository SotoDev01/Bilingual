// Importamos las dependencias necesarias
import { createClient } from '@/lib/supabase' // Cliente de Supabase para autenticación
import { db } from '@/lib/db' // Conexión a la base de datos
import { profiles } from '@/db/schema' // Tabla de perfiles de usuarios
import { eq } from 'drizzle-orm' // Operador para condiciones WHERE en queries
import { redirect } from 'next/navigation' // Función para redirigir al usuario
import Link from 'next/link' // Componente de navegación de Next.js
import { Search } from 'lucide-react' // Icono de búsqueda


// Componente servidor de la página principal
export default async function HomePage() {
  // Creamos instancia del cliente de Supabase
  const supabase = await createClient()
  // Obtenemos el usuario autenticado actualmente
  const { data: { user } } = await supabase.auth.getUser()

  // Si no existe usuario autenticado, redirigimos a login
  if (!user) redirect('/login')

  // Consultamos el perfil del usuario desde la base de datos
  const profile = await db.select().from(profiles).where(eq(profiles.id, user.id)).then(res => res[0]);
  // Extraemos el nombre de usuario del email (parte antes del @)
  const userName = user.email?.split('@')[0] || "Student";
  // Obtenemos el nivel de inglés del perfil o asignamos A1 por defecto
  const level = profile?.english_level || "A1";

  return (
    // Contenedor principal con fondo oscuro
    <div className="min-h-screen bg-[#101922] text-white pb-24 overflow-x-hidden">
      
      {/* Header con saludo personalizado y avatar */}
      <header className="flex items-center justify-between px-5 pt-8 pb-4 sticky top-0 z-20 bg-[#101922]/95 backdrop-blur-md">
        <div className="flex flex-col">
          <span className="text-slate-400 text-sm font-medium mb-1">Welcome back,</span>
          <h1 className="text-2xl font-bold tracking-tight capitalize">{userName}</h1>
        </div>
        <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xl">
           👤
        </div>
      </header>

      {/* Barra de búsqueda de lecciones */}
      <div className="px-5 mb-6">
        <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="text-slate-400 w-5 h-5 group-focus-within:text-[#137fec] transition-colors" />
            </div>
            <input 
                className="block w-full pl-12 pr-4 py-4 rounded-full bg-[#18181b] border-0 ring-1 ring-slate-800 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-[#137fec] focus:outline-none shadow-sm transition-all" 
                placeholder="Search for lessons..." 
                type="text"
            />
        </div>
      </div>

      {/* Sección: Continuar aprendiendo */}
      <section className="px-5 mb-8">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Continue Learning</h2>
            <Link href="/mode" className="text-[#137fec] text-sm font-medium hover:opacity-80">View All</Link>
        </div>
        
        {/* Tarjeta principal de actividad actual */}
        <div className="bg-[#18181b] rounded-[2rem] p-5 shadow-sm border border-slate-800 relative overflow-hidden">
            {/* Efecto de brillo de fondo */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#137fec]/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex items-center justify-between gap-4 relative z-10">
                {/* Contenido de la tarjeta (texto y botón) */}
                <div className="flex-1 min-w-0">
                    {/* Etiqueta de estado */}
                    <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#137fec]/10 text-[#137fec] mb-3">
                        Currently Active
                    </div>
                    {/* Título de la actividad */}
                    <h3 className="text-xl font-bold mb-1 truncate">AI Roleplay</h3>
                    {/* Información del nivel y tipo */}
                    <p className="text-slate-400 text-sm mb-5 truncate">Level {level} • Conversation</p>
                    
                    {/* Botón para reanudar la actividad */}
                    <Link href="/mode">
                        <button className="flex items-center gap-2 bg-[#137fec] hover:bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors shadow-lg shadow-blue-500/20">
                            <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                            Resume
                        </button>
                    </Link>
                </div>

                {/* Indicador visual de progreso (61%) */}
                <div className="relative w-24 h-24 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                        {/* Círculo de fondo gris */}
                        <circle className="text-slate-800" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                        {/* Círculo de progreso en azul */}
                        <circle className="text-[#137fec]" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset="100" strokeLinecap="round" strokeWidth="8"></circle>
                    </svg>
                    {/* Texto del porcentaje en el centro */}
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                        <span className="text-lg font-bold">61%</span>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Sección: Lecciones recomendadas */}
      <section className="mb-6">
        <div className="px-5 mb-4">
            <h2 className="text-lg font-bold">Recommended for you</h2>
        </div>
        
        {/* Contenedor de scroll horizontal con tarjetas */}
        <div className="flex overflow-x-auto gap-4 px-5 pb-4 snap-x snap-mandatory no-scrollbar">
            {/* Array de tarjetas recomendadas */}
            {[
                { title: "Business Meeting", color: "from-blue-900 to-slate-900", tag: "Business" },
                { title: "Ordering Food", color: "from-orange-900 to-slate-900", tag: "Travel" },
                { title: "Making Friends", color: "from-purple-900 to-slate-900", tag: "Social" },
            ].map((card, idx) => (
                // Cada tarjeta como enlace
                <Link key={idx} href="/mode" className="snap-start shrink-0">
                    <div className="w-[200px] h-[260px] relative flex flex-col group cursor-pointer rounded-[2rem] overflow-hidden border border-white/5">
                        {/* Fondo con gradiente personalizado */}
                        <div className={`absolute inset-0 bg-gradient-to-t ${card.color}`}></div>
                        
                        {/* Contenido inferior de la tarjeta */}
                        <div className="absolute bottom-0 left-0 w-full p-5 z-10">
                            {/* Etiqueta de categoría */}
                            <span className="inline-block px-2 py-1 bg-white/10 backdrop-blur-md rounded-lg text-white text-xs font-medium mb-2 border border-white/10">
                                {card.tag}
                            </span>
                            {/* Título de la lección */}
                            <h3 className="text-white text-lg font-bold leading-tight">{card.title}</h3>
                        </div>

                        {/* Icono de favorito en la esquina superior derecha */}
                        <div className="absolute top-3 right-3 w-8 h-8 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10">
                            <span className="material-symbols-outlined text-[18px]">bookmark</span>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
      </section>
    </div>
  )
}
