// Importamos el cliente de Supabase para autenticación
import { createClient } from '@/lib/supabase'
// Importamos la conexión a la base de datos
import { db } from '@/lib/db'
// Importamos la tabla de sesiones de chat
import { chatSessions } from '@/db/schema'
// Importamos operador para filtros (igualdad)
import { eq } from 'drizzle-orm'
// Importamos función para redirigir
import { redirect } from 'next/navigation'
// Importamos componentes de UI
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
// Importamos íconos
import { CheckCircle, TrendingUp, AlertCircle, Home, RotateCcw } from 'lucide-react'
// Importamos componente de navegación
import Link from 'next/link'

// Componente servidor para la página de evaluación
export default async function EvaluationPage({ params }: { params: Promise<{ id: string }> }) {
  // Extraemos el ID de la sesión de los parámetros
  const { id } = await params;
  // Creamos el cliente de Supabase
  const supabase = await createClient()
  // Obtenemos el usuario autenticado
  const { data: { user } } = await supabase.auth.getUser()

  // Si no hay usuario, redirigimos a login
  if (!user) redirect('/login')

  // Buscamos la sesión de chat completada por su ID
  const session = await db.query.chatSessions.findFirst({
    where: eq(chatSessions.id, id)
  })

  // Si no existe la sesión o no hay feedback, mostramos mensaje de espera
  if (!session || !session.feedback) {
    return <div className="text-white p-6">Generating report... Refresh in a moment.</div>
  }

  // Extraemos el feedback y el score de la sesión
  const feedback = session.feedback as any;
  const score = session.score || 0;

  return (
    // Contenedor principal
    <div className="min-h-screen bg-[#101922] text-white p-6 pb-10 flex flex-col">
      {/* Encabezado de la página */}
      <header className="mb-8 pt-4 text-center">
        <h1 className="text-xl font-bold text-slate-200">Session Complete</h1>
        <p className="text-slate-500 text-sm">Here is your AI performance analysis.</p>
      </header>

      {/* Contenido principal */}
      <main className="flex-1 flex flex-col items-center gap-6 max-w-md mx-auto w-full animate-in zoom-in-95 duration-500">
        
        {/* Círculo de progreso con el score */}
        <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90 drop-shadow-2xl">
                {/* Círculo de fondo gris */}
                <circle cx="80" cy="80" r="70" stroke="#18181b" strokeWidth="12" fill="none" />
                {/* Círculo de progreso que cambia de color según el score */}
                <circle cx="80" cy="80" r="70" stroke={score > 60 ? "#137fec" : "#ef4444"} strokeWidth="12" fill="none" strokeDasharray="440" strokeDashoffset={440 - (440 * score) / 100} strokeLinecap="round" />
            </svg>
            {/* Texto del score en el centro */}
            <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-black text-white">{score}</span>
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Score</span>
            </div>
        </div>

        {/* Tarjetas con análisis de la IA */}
        <div className="w-full space-y-3">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">AI Analysis</h3>
            
            {/* Tarjeta de Fortalezas */}
            <Card className="bg-[#18181b] border-white/5 p-4 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                    <CheckCircle className="text-green-500 w-5 h-5" />
                </div>
                <div>
                    <h4 className="font-bold text-green-400 text-sm">Strengths</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{feedback.strengths || "Good conversation flow."}</p>
                </div>
            </Card>

            {/* Tarjeta de Áreas de Mejora */}
            <Card className="bg-[#18181b] border-white/5 p-4 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center shrink-0">
                    <TrendingUp className="text-orange-500 w-5 h-5" />
                </div>
                <div>
                    <h4 className="font-bold text-orange-400 text-sm">Growth Areas</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{feedback.improvements || "Try practicing more complex sentences."}</p>
                </div>
            </Card>

            {/* Tarjeta de Enfoque Gramatical */}
            <Card className="bg-[#18181b] border-white/5 p-4 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                    <AlertCircle className="text-blue-500 w-5 h-5" />
                </div>
                <div>
                    <h4 className="font-bold text-blue-400 text-sm">Grammar Focus</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{feedback.grammar_focus || "General Practice"}</p>
                </div>
            </Card>
        </div>
      </main>

      {/* Pie de página con botones de navegación */}
      <footer className="mt-8 flex gap-3">
        {/* Botón para volver al home */}
        <Link href="/home" className="flex-1">
            <Button className="w-full bg-[#18181b] hover:bg-white/10 border border-white/10 text-white h-12 rounded-xl">
                <Home className="w-4 h-4 mr-2" /> Home
            </Button>
        </Link>
        {/* Botón para nueva lección */}
        <Link href="/mode" className="flex-1">
            <Button className="w-full bg-[#137fec] hover:bg-blue-600 text-white h-12 rounded-xl shadow-lg shadow-blue-900/20">
                <RotateCcw className="w-4 h-4 mr-2" /> New Lesson
            </Button>
        </Link>
      </footer>
    </div>
  )
}
