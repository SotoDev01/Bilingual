// Importamos la función para crear un cliente Supabase del lado del servidor
import { createServerClient } from '@supabase/ssr'
// Importamos la función para acceder a las cookies del servidor
import { cookies } from 'next/headers'

// Función para crear y configurar el cliente de Supabase en el servidor
export async function createClient() {
  // Obtenemos el almacén de cookies del servidor
  const cookieStore = await cookies()

  // Creamos y retornamos el cliente de Supabase configurado
  return createServerClient(
    // URL pública de Supabase (desde variables de entorno)
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    // Clave anónima pública de Supabase (desde variables de entorno)
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      // Configuración de manejo de cookies
      cookies: {
        // Función para obtener todas las cookies
        getAll() {
          return cookieStore.getAll()
        },
        // Función para establecer cookies
        setAll(cookiesToSet) {
          try {
            // Iteramos sobre cada cookie a establecer
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Si hay error al establecer cookies, lo registramos
            console.error('Error al establecer cookies')
          }
        },
      },
    }
  )
}
