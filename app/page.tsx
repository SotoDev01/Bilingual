// Importamos el cliente de Supabase para autenticación
import { createClient } from '@/lib/supabase'
// Importamos la conexión a la base de datos
import { db } from '@/lib/db'
// Importamos la tabla de perfiles
import { profiles } from '@/db/schema'
// Importamos operador para filtros (igualdad)
import { eq } from 'drizzle-orm'
// Importamos función para redirigir
import { redirect } from 'next/navigation'

// Componente servidor de la página raíz
export default async function Home() {
  // Creamos el cliente de Supabase
  const supabase = await createClient()
  // Obtenemos el usuario autenticado actual
  const { data: { user } } = await supabase.auth.getUser()

  // Si no hay usuario autenticado, redirigimos a login
  if (!user) {
    redirect('/login')
  }

  // Buscamos el perfil del usuario en la base de datos
  const profile = await db.select().from(profiles).where(eq(profiles.id, user.id)).then(res => res[0])

  // Si el perfil existe y el onboarding está completado, vamos a home
  if (profile && profile.onboarding_completed) {
    redirect('/home')
  } else {
    // Si no, redirigimos al inicio del onboarding (selección de nivel)
    redirect('/onboarding/level')
  }
}
