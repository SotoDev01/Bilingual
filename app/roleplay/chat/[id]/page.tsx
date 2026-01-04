// Importamos el cliente de Supabase para autenticación
import { createClient } from '@/lib/supabase'
// Importamos la conexión a la base de datos
import { db } from '@/lib/db'
// Importamos las tablas de sesiones de chat y mensajes
import { chatSessions, messages } from '@/db/schema'
// Importamos operadores para queries (igualdad y orden ascendente)
import { eq, asc } from 'drizzle-orm'
// Importamos función para redirigir
import { redirect } from 'next/navigation'
// Importamos el componente de interfaz de chat
import ChatInterface from './chat-interface'

// Componente servidor para la página de chat
export default async function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  
  // Resolvemos los parámetros (Next.js 15 hace async los params)
  const resolvedParams = await params;
  const sessionId = resolvedParams.id;

  // Creamos el cliente de Supabase
  const supabase = await createClient()
  // Obtenemos el usuario autenticado
  const { data: { user } } = await supabase.auth.getUser()

  // Si no hay usuario, redirigimos a login
  if (!user) redirect('/login')

  // Buscamos la sesión de chat por su ID
  const session = await db.query.chatSessions.findFirst({
    where: eq(chatSessions.id, sessionId)
  })

  // Si la sesión no existe, mostramos mensaje de error
  if (!session) {
    return <div className="p-8 text-white">Session not found or loading...</div>
  }

  // Obtenemos el historial de mensajes de la sesión, ordenados por fecha
  const messageHistory = await db.query.messages.findMany({
    where: eq(messages.session_id, sessionId),
    orderBy: [asc(messages.created_at)]
  })

  // Renderizamos el componente de interfaz de chat con los datos
  return (
    <ChatInterface 
      sessionId={sessionId}
      initialMessages={messageHistory}
      scenarioTitle={session.scenario_title}
      aiRole={session.ai_role}
    />
  )
}
