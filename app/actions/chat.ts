'use server'

// Importaciones necesarias para interactuar con la base de datos, manejar rutas y ejecutar el agente de IA
import { db } from '@/lib/db'                      // Conexión principal a la base de datos
import { messages, chatSessions } from '@/db/schema' // Tablas o esquemas definidos (mensajes y sesiones de chat)
import { eq, asc } from 'drizzle-orm'              // Funciones para construir consultas SQL (condiciones y ordenamientos)
import { revalidatePath } from 'next/cache'        // Permite refrescar la caché de una ruta específica
import { runRoleplayAgent } from '@/lib/latitude'  // Función personalizada que maneja la lógica del agente de rol

/**
 * Envía un mensaje del usuario y obtiene la respuesta de la IA en un chat de rol (roleplay).
 * @param sessionId ID de la sesión de chat actual.
 * @param content Contenido del mensaje que envía el usuario.
 */
export async function sendMessage(sessionId: string, content: string) {
  // Guardamos el mensaje del usuario en la base de datos
  await db.insert(messages).values({
    session_id: sessionId,
    role: 'user',
    content: content,
  })

  // Buscamos los datos de la sesión de chat actual
  const session = await db.query.chatSessions.findFirst({
    where: eq(chatSessions.id, sessionId)
  })

  // Si no existe la sesión, detenemos la ejecución
  if (!session) return; 

  // Obtenemos los últimos 20 mensajes de la sesión, ordenados cronológicamente
  const dbMessages = await db.query.messages.findMany({
    where: eq(messages.session_id, sessionId),
    orderBy: [asc(messages.created_at)],
    limit: 20 
  })

  // Formateamos los mensajes para pasarlos al agente,
  // distinguiendo entre mensajes del usuario y del asistente
  const formattedHistory = dbMessages.map(m => ({
    role: m.role === 'user' ? 'user' : 'assistant',
    content: m.content
  }));

  // Determinamos si la conversación ya tiene historial (no es el primer mensaje)
  const isContinuation = dbMessages.length > 1;

  // Ejecutamos el agente de roleplay, pasando contexto, roles y el historial del chat
  const aiReplyText = await runRoleplayAgent({
    escenario: session.scenario_context,  // Contexto o historia del escenario actual
    rol1: session.user_role,              // Rol del usuario en la simulación
    rol2: session.ai_role,                // Rol del asistente en la simulación
    rol_usuario: "rol1",                  // Indica cuál de los roles interpreta el usuario
    habilidad_practicar: {                // Habilidades lingüísticas a practicar
        language_skills: ["General Conversation"],
        vocabulary_focus: ["General"],
        grammar_focus: ["General"]
    },
    history: formattedHistory,            // Historial del chat formateado
    is_continuation: isContinuation       // Indica si la conversación tiene continuidad
  });

  // Si la IA genera una respuesta, la guardamos también en la base de datos
  if (aiReplyText) {
    await db.insert(messages).values({
      session_id: sessionId,
      role: 'ai',
      content: aiReplyText,
    })
  }

  // Refrescamos la caché de la página del chat para que muestre los mensajes actualizados
  revalidatePath(`/roleplay/chat/${sessionId}`)
}
