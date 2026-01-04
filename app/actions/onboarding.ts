'use server'

import { createClient } from '../../lib/supabase' // Cliente de Supabase configurado para el servidor
import { db } from '../../lib/db'                 // Conexión al ORM/base de datos (Drizzle u otro)
import { profiles } from '../../db/schema'        // Esquema/tabla "profiles" en la base de datos
import { redirect } from 'next/navigation'        // Función para redirigir al usuario a otra ruta
import { eq } from 'drizzle-orm'                  // Helper para crear condiciones en consultas SQL

/**
 * Actualiza o crea el perfil del usuario con su nivel de inglés.
 * Si ya existe un perfil, solo actualiza el campo english_level.
 */
export async function updateUserLevel(level: string) {
  const supabase = await createClient() // Creamos el cliente de Supabase en el servidor
  
  // Obtenemos el usuario autenticado actual desde Supabase Auth
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error("Usuario no autenticado") // Si no hay usuario, lanzamos error

  // Insertamos un nuevo perfil o actualizamos el existente (upsert)
  await db.insert(profiles)
    .values({
      id: user.id,                 // Usamos el id de Supabase como id del perfil
      email: user.email!,          // Correo del usuario (non-null assertion)
      english_level: level,        // Nivel de inglés seleccionado
      onboarding_completed: false  // Marcamos que aún no termina el onboarding
    })
    .onConflictDoUpdate({
      target: profiles.id,         // Si hay conflicto por id, actualizamos el registro
      set: { english_level: level } // Solo actualizamos el nivel de inglés
    })

  // Redirigimos al siguiente paso del onboarding (selección de intereses)
  redirect('/onboarding/interests')
}

/**
 * Actualiza los intereses del usuario y marca el onboarding como completado.
 */
export async function updateUserInterests(interests: string[]) {
  const supabase = await createClient() // Cliente de Supabase
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) throw new Error("No autenticado") // Si no hay usuario, cortamos con error

  // Actualizamos el perfil del usuario con sus intereses y marcamos el onboarding como completado
  await db.update(profiles)
    .set({ 
      interests: interests,        // Array de intereses seleccionados
      onboarding_completed: true   // Indicamos que ya terminó el onboarding
    })
    .where(eq(profiles.id, user.id)) // Solo el perfil del usuario actual

  // Redirigimos al usuario a la página principal de la app
  redirect('/home')
}
