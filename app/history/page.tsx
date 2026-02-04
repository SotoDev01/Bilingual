import { createClient } from '@/lib/supabase'
import { db } from '@/lib/db'
import { chatSessions } from '@/db/schema'
import { eq, desc } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { ArrowLeft, MessageSquare, Calendar, Star, Clock } from 'lucide-react'

// Helper para formatear fecha de forma legible
function formatDate(date: Date | null) {
  if (!date) return 'Unknown date';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric'
  }).format(date);
}

export default async function HistoryPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) redirect('/login')

  // 1. Obtener todas las sesiones del usuario (más recientes primero)
  const sessions = await db.select().from(chatSessions)
    .where(eq(chatSessions.user_id, user.id))
    .orderBy(desc(chatSessions.created_at));

  return (
    <div className="min-h-screen bg-[#101922] text-white p-6 pb-24">
      {/* Header */}
      <header className="flex items-center gap-4 mb-8 pt-4">
        <Link href="/home" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
            <h1 className="text-2xl font-bold">Chat History</h1>
            <p className="text-slate-400 text-sm">Your past conversations</p>
        </div>
      </header>

      {/* Lista de Sesiones */}
      <div className="space-y-4">
        {sessions.length === 0 ? (
            // Estado Vacío
            <div className="text-center text-slate-500 mt-20 flex flex-col items-center">
                <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
                    <MessageSquare className="w-10 h-10 opacity-40" />
                </div>
                <h3 className="text-lg font-medium text-slate-300">No chats yet</h3>
                <p className="max-w-xs mx-auto mt-2">Start a new roleplay lesson to see your history here.</p>
                <Link href="/mode" className="mt-6 text-[#137fec] hover:underline">
                    Start Learning
                </Link>
            </div>
        ) : (
            // Lista de Tarjetas
            sessions.map((session) => (
                <Link key={session.id} href={`/roleplay/chat/${session.id}`}>
                    <Card className="bg-[#18181b] border-white/5 p-4 hover:bg-white/10 transition-colors group cursor-pointer relative overflow-hidden">
                        
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h3 className="font-bold text-lg text-slate-200 group-hover:text-[#137fec] transition-colors line-clamp-1">
                                    {session.scenario_title}
                                </h3>
                                <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                                    <Calendar className="w-3 h-3" />
                                    {formatDate(session.created_at)}
                                </p>
                            </div>

                            {/* Badges de Estado */}
                            <div className="flex flex-col items-end gap-1">
                                {session.status === 'completed' && session.score !== null ? (
                                    <div className="bg-green-500/10 text-green-400 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 border border-green-500/20">
                                        <Star className="w-3 h-3 fill-green-400" />
                                        {session.score}%
                                    </div>
                                ) : (
                                    <div className="bg-[#137fec]/10 text-[#137fec] text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 border border-[#137fec]/20">
                                        <Clock className="w-3 h-3" />
                                        Active
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-400 bg-black/20 p-2 rounded-lg">
                            <span className="font-medium text-indigo-400">{session.user_role}</span>
                            <span className="text-slate-600 text-xs">vs</span>
                            <span className="font-medium text-purple-400">{session.ai_role}</span>
                        </div>
                    </Card>
                </Link>
            ))
        )}
      </div>
    </div>
  )
}