import { createClient } from '@/lib/supabase'
import { db } from '@/lib/db'
import { profiles, chatSessions } from '@/db/schema'
import { eq, desc } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Trophy, Flame, Star, TrendingUp, CalendarDays } from 'lucide-react'

export default async function ProgressPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // 1. Obtener Perfil Real
  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.id, user.id)
  });

  // 2. Obtener Actividad Reciente (Últimas 5 sesiones)
  const recentActivity = await db.query.chatSessions.findMany({
    where: eq(chatSessions.user_id, user.id),
    orderBy: [desc(chatSessions.created_at)],
    limit: 5
  });

  const xp = profile?.xp || 0;
  const streak = profile?.streak || 0;
  const level = profile?.english_level || "A1";

  // Cálculo simple de progreso para el nivel siguiente (ejemplo visual)
  const xpForNextLevel = 1000; 
  const progressPercent = Math.min((xp % xpForNextLevel) / 10, 100); // 1000 XP = 100%

  return (
    <div className="min-h-screen bg-[#101922] text-white p-6 pb-24">
      <header className="mb-8 pt-4">
        <h1 className="text-2xl font-bold">Your Progress</h1>
        <p className="text-slate-400">Keep up the momentum!</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <Card className="bg-[#18181b] border-white/5 p-4 flex flex-col items-center justify-center text-center py-8 animate-in zoom-in duration-500">
          <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-3">
            <Flame className="text-orange-500 w-6 h-6" />
          </div>
          <span className="text-3xl font-bold text-white">{streak}</span>
          <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Day Streak</span>
        </Card>

        <Card className="bg-[#18181b] border-white/5 p-4 flex flex-col items-center justify-center text-center py-8 animate-in zoom-in duration-500 delay-100">
          <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center mb-3">
            <Star className="text-purple-500 w-6 h-6" />
          </div>
          <span className="text-3xl font-bold text-white">{xp}</span>
          <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Total XP</span>
        </Card>
      </div>

      {/* Nivel Actual */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Current Level</h2>
        </div>
        <Card className="bg-gradient-to-br from-blue-900 to-[#101922] border-blue-500/30 p-6 relative overflow-hidden">
          <div className="relative z-10">
             <div className="flex items-center gap-3 mb-2">
                <Trophy className="text-yellow-400 w-5 h-5" />
                <span className="font-bold text-lg">{level} Agent</span>
             </div>
             <p className="text-sm text-blue-200 mb-4">You are earning XP to prove your fluency.</p>
             
             {/* Barra de Progreso */}
             <div className="w-full bg-black/30 h-2 rounded-full overflow-hidden">
                <div 
                    className="bg-blue-500 h-full transition-all duration-1000" 
                    style={{ width: `${progressPercent}%` }} 
                />
             </div>
             <p className="text-xs text-right mt-2 text-blue-300">{Math.floor(progressPercent)}% to next rank</p>
          </div>
        </Card>
      </section>
      
      {/* Actividad Reciente Real */}
      <section>
        <h2 className="text-lg font-bold mb-4">Recent Activity</h2>
        <div className="space-y-3">
            {recentActivity.length === 0 ? (
                <p className="text-slate-500 text-sm italic">No lessons completed yet.</p>
            ) : (
                recentActivity.map((session) => (
                    <div key={session.id} className="flex items-center gap-4 p-3 rounded-xl bg-[#18181b] border border-white/5">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center
                            ${session.status === 'completed' ? 'bg-green-500/10' : 'bg-slate-700/50'}`}>
                            {session.status === 'completed' ? <TrendingUp className="text-green-500 w-5 h-5" /> : <CalendarDays className="text-slate-400 w-5 h-5" />}
                        </div>
                        <div>
                            <p className="font-medium text-sm text-slate-200">{session.scenario_title}</p>
                            <p className="text-xs text-slate-500">
                                {session.status === 'completed' ? `+${50 + (session.score || 0)} XP` : 'In Progress'} 
                            </p>
                        </div>
                    </div>
                ))
            )}
        </div>
      </section>
    </div>
  )
}