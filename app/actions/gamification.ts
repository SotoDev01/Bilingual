'use server'

import { db } from '@/lib/db'
import { profiles } from '@/db/schema'
import { eq } from 'drizzle-orm'

export async function awardXP(userId: string, amount: number) {
  // 1. Obtener perfil actual
  const profile = await db.query.profiles.findFirst({
    where: eq(profiles.id, userId)
  });

  if (!profile) return;

  // 2. Calcular Racha (Streak)
  const now = new Date();
  const lastActive = profile.last_active_date ? new Date(profile.last_active_date) : null;
  
  let newStreak = profile.streak || 0;

  if (lastActive) {
    const isToday = lastActive.toDateString() === now.toDateString();
    const isYesterday = new Date(now.setDate(now.getDate() - 1)).toDateString() === lastActive.toDateString();

    // Si ya practicó hoy, no aumentamos racha, solo XP.
    // Si practicó ayer, aumentamos racha.
    // Si fue antes de ayer, la racha se reinicia a 1.
    if (!isToday) {
      if (isYesterday) {
        newStreak += 1;
      } else {
        newStreak = 1; // Se rompió la racha
      }
    }
  } else {
    newStreak = 1; // Primera vez
  }

  // 3. Guardar cambios en BD
  await db.update(profiles)
    .set({
      xp: (profile.xp || 0) + amount,
      streak: newStreak,
      last_active_date: new Date() // Reseteamos la fecha a "ahora"
    })
    .where(eq(profiles.id, userId));
}