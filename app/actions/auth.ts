'use server'

// Importamos las funciones necesarias de Next.js y Supabase
import { revalidatePath } from 'next/cache'       // Permite refrescar el contenido de una ruta específica
import { redirect } from 'next/navigation'        // Permite redirigir al usuario a otra página
import { createClient } from '@/lib/supabase'     // Crea una instancia cliente de Supabase configurada

/**
 * Función para iniciar sesión de usuario.
 * Recibe el formulario con email y contraseña,
 * valida las credenciales y redirige según el resultado.
 */
export async function login(formData: FormData) {
  const supabase = await createClient() // Crea el cliente de Supabase

  // Extraemos los datos del formulario
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  // Intentamos hacer login en Supabase con email y password
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  // Si ocurre un error, redirigimos a la página de login con un mensaje de error
  if (error) {
    return redirect('/login?error=invalid_credentials')
  }

  // Si el login es exitoso, actualizamos la caché de la ruta principal
  revalidatePath('/', 'layout')
  
  // Redirigimos al usuario al home
  redirect('/')
}

/**
 * Función para registrar nuevos usuarios.
 * Recibe el formulario con email y contraseña y crea una cuenta en Supabase.
 */
export async function signup(formData: FormData) {
  const supabase = await createClient() // Crea el cliente de Supabase

  // Extraemos los datos del formulario
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  // Intentamos registrar el usuario en Supabase
  const { error } = await supabase.auth.signUp({
    email,
    password,
  })

  // Si ocurre un error, redirigimos con un mensaje de fallo de registro
  if (error) {
    return redirect('/login?error=signup_failed')
  }

  // Si el registro es exitoso, refrescamos la vista principal
  revalidatePath('/', 'layout')
  
  // Redirigimos al usuario a la pantalla de onboarding
  redirect('/onboarding/level')
}

/**
 * Función para cerrar sesión del usuario actual.
 * Llama al método de logout de Supabase y redirige al login.
 */
export async function signOut() {
  const supabase = await createClient() // Crea el cliente de Supabase
  await supabase.auth.signOut()         // Cierra la sesión activa
  return redirect('/login')             // Redirige al usuario a la pantalla de login
}
