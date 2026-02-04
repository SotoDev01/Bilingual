import { createClient } from '@/lib/supabase'
import { db } from '@/lib/db'
import { chatSessions } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, TrendingUp, AlertCircle, Home, RotateCcw } from 'lucide-react'
import Link from 'next/link'

export default async function EvaluationPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const sessionId = resolvedParams.id;

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const session = await db.query.chatSessions.findFirst({
    where: eq(chatSessions.id, sessionId)
  })

  if (!session || !session.feedback) {
    return (
        <div className="min-h-screen bg-[#101922] text-white p-6 flex items-center justify-center">
            <p className="animate-pulse">Generating final report...</p>
        </div>
    )
  }

  const feedback = session.feedback as any;
  const score = session.score || 0;

  return (
    // CAMBIO CLAVE AQUÍ: 'pb-32' para dar espacio extra abajo y que el menú no tape los botones
    <div className="min-h-screen bg-[#101922] text-white p-6 pb-32 flex flex-col">
      
      <header className="mb-8 pt-4 text-center">
        <h1 className="text-xl font-bold text-slate-200">Session Complete</h1>
        <p className="text-slate-500 text-sm">Here is your AI performance analysis.</p>
      </header>

      <main className="flex-1 flex flex-col items-center gap-6 max-w-md mx-auto w-full animate-in zoom-in-95 duration-500">
        
        {/* Score Circle */}
        <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90 drop-shadow-2xl">
                <circle cx="80" cy="80" r="70" stroke="#18181b" strokeWidth="12" fill="none" />
                <circle cx="80" cy="80" r="70" stroke={score > 60 ? "#137fec" : "#ef4444"} strokeWidth="12" fill="none" strokeDasharray="440" strokeDashoffset={440 - (440 * score) / 100} strokeLinecap="round" />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-black text-white">{score}</span>
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold">Score</span>
            </div>
        </div>

        {/* AI Feedback Cards */}
        <div className="w-full space-y-3">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">AI Analysis</h3>
            
            <Card className="bg-[#18181b] border-white/5 p-4 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                    <CheckCircle className="text-green-500 w-5 h-5" />
                </div>
                <div>
                    <h4 className="font-bold text-green-400 text-sm">Strengths</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{feedback.strengths || "Good conversation flow."}</p>
                </div>
            </Card>

            <Card className="bg-[#18181b] border-white/5 p-4 flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center shrink-0">
                    <TrendingUp className="text-orange-500 w-5 h-5" />
                </div>
                <div>
                    <h4 className="font-bold text-orange-400 text-sm">Growth Areas</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{feedback.improvements || "Try practicing more complex sentences."}</p>
                </div>
            </Card>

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

      {/* Footer Buttons - Ahora con margen superior para separarse de las tarjetas */}
      <footer className="mt-10 flex gap-3">
        <Link href="/home" className="flex-1">
            <Button className="w-full bg-[#18181b] hover:bg-white/10 border border-white/10 text-white h-14 rounded-xl font-semibold">
                <Home className="w-4 h-4 mr-2" /> Home
            </Button>
        </Link>
        <Link href="/mode" className="flex-1">
            <Button className="w-full bg-[#137fec] hover:bg-blue-600 text-white h-14 rounded-xl shadow-lg shadow-blue-900/20 font-semibold">
                <RotateCcw className="w-4 h-4 mr-2" /> New Lesson
            </Button>
        </Link>
      </footer>
    </div>
  )
}