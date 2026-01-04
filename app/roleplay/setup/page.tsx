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
// Importamos función para generar escenarios con IA
import { generateScenarios } from '@/lib/latitude'
// Importamos el componente formulario
import { SetupForm } from './setup-form'

// Componente servidor para la página de configuración del roleplay
export default async function RolePlaySetupPage() {
  // Creamos el cliente de Supabase
  const supabase = await createClient()
  // Obtenemos el usuario autenticado
  const { data: { user } } = await supabase.auth.getUser()
  // Si no hay usuario, redirigimos a login
  if (!user) redirect('/login')

  // Buscamos el perfil del usuario en la base de datos
  const profile = await db.select().from(profiles).where(eq(profiles.id, user.id)).then(res => res[0]);
  
  // Extraemos los intereses del usuario (o "General" si no existen)
  const userInterests = Array.isArray(profile?.interests) 
    ? (profile.interests as string[]) 
    : ["General"];

  // Array de escenarios por defecto en caso de que la IA no genere
  const fallbackScenarios = [
    {
      title: "Coffee Shop Encounter",
      context: "You are at a coffee shop and they messed up your order. You need to politely ask for a new one.",
      roles: { user: "Customer", ai: "Barista" }
    },
    {
      title: "Job Interview",
      context: "You are being interviewed for a tech startup.",
      roles: { user: "Candidate", ai: "Interviewer" }
    },
     {
      title: "Asking for Directions",
      context: "You are lost in New York and need to find the subway.",
      roles: { user: "Tourist", ai: "Local" }
    }
  ];

  // Variable para almacenar los escenarios (comienza con los por defecto)
  let rawScenarios = fallbackScenarios;

  // Intentamos generar escenarios con IA basados en el nivel e intereses del usuario
  try {
    // Llamamos a la función de generación de escenarios con IA
    const aiResponse = await generateScenarios(
      profile?.english_level || "B1",  // Nivel de inglés del usuario
      userInterests                     // Intereses del usuario
    );

    // Intentamos extraer los escenarios de diferentes estructuras posibles de respuesta
    if (aiResponse?.response?.object?.scenarios && Array.isArray(aiResponse.response.object.scenarios)) {
      rawScenarios = aiResponse.response.object.scenarios;
    } else if (Array.isArray(aiResponse) && aiResponse.length > 0) {
      rawScenarios = aiResponse;
    } else if (aiResponse?.scenarios && Array.isArray(aiResponse.scenarios)) {
      rawScenarios = aiResponse.scenarios;
    } else if (aiResponse?.data && Array.isArray(aiResponse.data)) {
      rawScenarios = aiResponse.data;
    }

  } catch (error) {
    // Si hay error, registramos pero continuamos con los escenarios por defecto
    console.error("Error Latitude:", error);
  }

  // Normalizamos los escenarios para asegurar estructura consistente
  const scenarios = rawScenarios.map((item: any) => ({
    // Título del escenario (intenta múltiples campos posibles)
    title: item.scenario_title || item.title || "Untitled Scenario",
    
    // Descripción/contexto del escenario
    context: item.scenario_description || item.context || "No description available.",
    
    // Roles de usuario e IA
    roles: {
      user: item.role_1_name || item.roles?.user || "Role A",
      ai: item.role_2_name || item.roles?.ai || "Role B"
    }
  }));

  return (
    // Contenedor principal
    <div className="min-h-screen bg-zinc-950 text-white p-6 flex flex-col items-center">
      <div className="w-full max-w-2xl space-y-6">
        {/* Encabezado con título e información */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Choose your Scenario</h1>
          <p className="text-zinc-400">
            AI generated these based on: <span className="text-indigo-400">{userInterests.join(", ")}</span>
          </p>
        </div>

        {/* Componente formulario que muestra los escenarios */}
        <SetupForm scenarios={scenarios} userId={user.id} />
      </div>
    </div>
  )
}
