'use server'

import { db } from '@/lib/db'
import { chatSessions, messages, profiles } from '@/db/schema'
import { evaluateConversation } from '@/lib/latitude'
import { revalidatePath } from 'next/cache'
import { eq, asc } from 'drizzle-orm';
import { awardXP } from '@/app/actions/gamification' // <--- 1. IMPORTAR ESTO

/**
 * Crea una nueva sesión de chat de roleplay asociada a un usuario.
 * Devuelve el ID de la sesión recién creada.
 */
export async function createChatSession(data: {
  userId: string,
  scenarioTitle: string,
  scenarioContext: string,
  userRole: string,
  aiRole: string
}) {
  const [newSession] = await db.insert(chatSessions).values({
    user_id: data.userId,
    scenario_title: data.scenarioTitle,
    scenario_context: data.scenarioContext,
    user_role: data.userRole,
    ai_role: data.aiRole,
    status: 'active'
  }).returning({ id: chatSessions.id });

  return newSession.id;
}

/**
 * Finaliza una sesión de chat y otorga puntos (XP).
 */
export async function finishChatSession(sessionId: string) {
  try {
    // 1. Obtener la sesión
    const session = await db.query.chatSessions.findFirst({
      where: eq(chatSessions.id, sessionId)
    });

    if (!session) throw new Error("Sesión no encontrada");

    // 2. Obtener el perfil para saber el nivel
    const profile = await db.query.profiles.findFirst({
      where: eq(profiles.id, session.user_id)
    });

    const userLevel = profile?.english_level || "B1";

    // 3. Recuperar historial
    const historyData = await db.query.messages.findMany({
      where: eq(messages.session_id, sessionId),
      orderBy: [asc(messages.created_at)],
    });

    const formattedHistory = historyData.map(m => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.content
    }));

    // 4. Evaluar con IA
    const report = await evaluateConversation(
      formattedHistory, 
      userLevel,
      session.scenario_context
    );

    if (report) {
      // 5. Guardar el reporte en la BD
      await db.update(chatSessions)
        .set({ 
          status: 'completed',
          score: report.score || 75,
          feedback: report 
        })
        .where(eq(chatSessions.id, sessionId));
      
      // --- 6. ¡DAR PREMIO! (Paso que faltaba) ---
      // Calculamos: 50 XP base + la nota que sacó
      const xpEarned = 50 + (report.score || 0);
      await awardXP(session.user_id, xpEarned);
      // -----------------------------------------

      return { success: true };
    }
    
    return { success: false, error: "No se pudo generar el reporte" };

  } catch (error) {
    console.error("Error al finalizar sesión:", error);
    return { success: false, error: "Error de servidor" };
  }
}