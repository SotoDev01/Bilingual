'use server'

import { db } from '@/lib/db'                     // Conexión a la base de datos
import { chatSessions } from '@/db/schema'       // Esquema/tabla de sesiones de chat
import { evaluateConversation } from '@/lib/latitude' // Función que evalúa una conversación completa (IA)
import { revalidatePath } from 'next/cache'      // Permite refrescar rutas para mostrar datos actualizados
import { eq, asc } from 'drizzle-orm';           // Helpers para construir consultas (condiciones y orden)
import { messages } from '@/db/schema';          // Esquema/tabla de mensajes del chat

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
  // Insertamos una nueva sesión de chat con los datos proporcionados
  const [newSession] = await db.insert(chatSessions).values({
    user_id: data.userId,              // ID del usuario dueño de la sesión
    scenario_title: data.scenarioTitle, // Título o nombre del escenario
    scenario_context: data.scenarioContext, // Descripción/contexto del escenario
    user_role: data.userRole,          // Rol que tomará el usuario
    ai_role: data.aiRole,              // Rol que tomará la IA
    status: 'active'                   // Estado inicial de la sesión
  }).returning({ id: chatSessions.id }); // Devolvemos solamente el ID de la sesión creada

  // Retornamos el ID para poder redirigir o usarlo en el frontend
  return newSession.id;
}

/**
 * Finaliza una sesión de chat:
 * - Obtiene el historial de mensajes
 * - Lo envía a una función de evaluación
 * - Guarda el resultado (score y feedback) en la sesión
 */
export async function finishChatSession(sessionId: string) {
  // Obtenemos todos los mensajes de la sesión, ordenados por fecha de creación
  const historyData = await db.query.messages.findMany({
    where: eq(messages.session_id, sessionId),
    orderBy: [asc(messages.created_at)],
  })

  // Transformamos el historial al formato esperado por evaluateConversation
  const formattedHistory = historyData.map(m => ({
    role: m.role === 'user' ? 'user' : 'assistant', // Normalizamos los roles
    content: m.content
  }));

  // Evaluamos la conversación completa y obtenemos un reporte (score, feedback, etc.)
  const report = await evaluateConversation(formattedHistory);

  // Si se obtuvo un reporte válido, actualizamos la sesión con los resultados
  if (report) {
    await db.update(chatSessions)
      .set({ 
        status: 'completed',         // Marcamos la sesión como completada
        score: report.score || 70,   // Puntaje de la conversación (por defecto 70 si no viene)
        feedback: report             // Guardamos el reporte completo como feedback
      })
      .where(eq(chatSessions.id, sessionId));
  }

  // Podrías revalidar una ruta aquí si la UI muestra el estado de la sesión
  // revalidatePath(`/roleplay/chat/${sessionId}`)

  // Devolvemos un objeto simple indicando éxito
  return { success: true };
}
