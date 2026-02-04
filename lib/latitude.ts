// Función para generar escenarios de roleplay usando la IA de Latitude
export async function generateScenarios(level: string, interests: string[]) {
  // Obtenemos la API key de Latitude desde variables de entorno
  const apiKey = process.env.LATITUDE_API_KEY;
  // Convertimos el array de intereses a string separado por comas
  const interestsString = interests.join(", ");

  try {
    // Realizamos una petición POST a la API de Latitude
    const response = await fetch('https://gateway.latitude.so/api/v3/projects/27196/versions/4a717c47-6900-4b38-ae19-37e279ec1004/documents/run', {
      method: 'POST',
      headers: {
        // Autenticación con Bearer token
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        // Path del documento a ejecutar en Latitude
        path: "scenario_generator",
        stream: false,
        // Parámetros para la generación de escenarios
        parameters: {
          english_level: level,
          interests: interestsString,
          vocabulary_focus: "general conversation", 
          grammar_focus: "general practice"
        }
      })
    });

    // Si la respuesta no es exitosa, retornamos null
    if (!response.ok) return null;
    // Convertimos la respuesta a JSON y la retornamos
    const data = await response.json();
    return data; 

  } catch (error) {
    // Si hay error, lo registramos y retornamos null
    console.error("Error generando escenarios:", error);
    return null;
  }
}

// Función para ejecutar el agente de roleplay y obtener la respuesta de la IA
export async function runRoleplayAgent(data: {
  escenario: string,
  rol1: string,  // Rol del usuario
  rol2: string,  // Rol de la IA
  rol_usuario: string,
  habilidad_practicar: any,
  history: Array<{ role: string, content: string }>,  // Historial del chat
  is_continuation: boolean  // Si es continuación de conversación
}) {
  // Obtenemos la API key de Latitude
  const apiKey = process.env.LATITUDE_API_KEY;

  // Log de depuración para ver los datos enviados
  console.log("📨 ENVIANDO A LATITUDE (NUEVO FORMATO):", {
    is_continuation: data.is_continuation,
    last_msg: data.history[data.history.length - 1]?.content
  });

  try {
    // Realizamos petición POST al agente de roleplay
    const response = await fetch('https://gateway.latitude.so/api/v3/projects/27196/versions/4a717c47-6900-4b38-ae19-37e279ec1004/documents/run', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        // Path del subagente de roleplay
        path: "subagents/esl_roleplay",
        stream: false,
        // Parámetros para el agente
        parameters: {
          escenario: data.escenario,
          rol1: data.rol1,
          rol2: data.rol2,
          rol_usuario: data.rol_usuario,
          habilidad_practicar: JSON.stringify(data.habilidad_practicar),
          is_continuation: data.is_continuation,
          history: data.history,
          conversation_summary: "User is practicing English conversation." 
        }
      })
    });

    // Si hay error en la respuesta, lo registramos y retornamos null
    if (!response.ok) {
      console.error("❌ ERROR API:", response.statusText);
      return null;
    }

    // Convertimos la respuesta a JSON
    const result = await response.json();
    
    // Intentamos extraer el texto de la respuesta en diferentes formatos posibles
    if (result.response?.text) return result.response.text;
    if (result.response?.object?.text) return result.response.object.text;
    if (result.text) return result.text;

    // Si no encontramos texto, retornamos null
    return null;

  } catch (error) {
    // Si hay error técnico, lo registramos y retornamos null
    console.error("❌ FALLO TÉCNICO:", error);
    return null;
  }
}

// FUNCIÓN 3: EL JUEZ (Evaluar Conversación) - ¡VERSIÓN CORREGIDA!
export async function evaluateConversation(
  history: Array<{ role: string, content: string }>, 
  userLevel: string,
  scenarioContext: string
) {
  const apiKey = process.env.LATITUDE_API_KEY;

  try {
    const transcript = history.map(m => {
      const actor = m.role === 'user' ? 'Student' : 'Teacher';
      return `${actor}: ${m.content}`;
    }).join("\n");

    const response = await fetch('https://gateway.latitude.so/api/v3/projects/27196/versions/4a717c47-6900-4b38-ae19-37e279ec1004/documents/run', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        path: "subagents/esl_feedback", 
        stream: false,
        parameters: {
          transcript: transcript,
          student_level: userLevel,
          roleplay_context: scenarioContext,
          evaluation_language: "English"
        }
      })
    });

    if (!response.ok) throw new Error(`Error API Latitude: ${response.statusText}`);

    const result = await response.json();
    let evaluationText = result.response?.text || result.text || "";
    if (result.response?.object?.text) evaluationText = result.response.object.text;

    let jsonFeedback: any = {};

    // 1. Intentar parsear el JSON
    try {
        const jsonMatch = evaluationText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            jsonFeedback = JSON.parse(jsonMatch[0]);
        } else {
            jsonFeedback = JSON.parse(evaluationText);
        }
    } catch (e) {
        console.warn("⚠️ Fallo al parsear JSON, usando texto crudo.");
        jsonFeedback = { improvements: evaluationText }; // Fallback
    }

    // 2. NORMALIZACIÓN (Aquí arreglamos el error de React)
    // Convertimos cualquier objeto anidado a string para que no rompa la UI
    
    const cleanField = (field: any, fallback: string) => {
        if (!field) return fallback;
        if (typeof field === 'string') return field;
        if (typeof field === 'object') {
            // Si es el objeto raro {general_dominance...}, lo convertimos a texto legible
            if (field.general_dominance) return `${field.general_dominance}. Skills: ${field.mastered_skills || ''}`;
            // Si es array, lo unimos
            if (Array.isArray(field)) return field.join(", ");
            // Cualquier otro objeto, lo hacemos string
            return JSON.stringify(field);
        }
        return fallback;
    };

    // Mapeamos los campos del nuevo agente a los campos que tu UI espera
    return {
        score: typeof jsonFeedback.score === 'number' ? jsonFeedback.score : 75,
        
        // El nuevo agente puede usar 'strengths' o 'mastered_skills'
        strengths: cleanField(
            jsonFeedback.strengths || jsonFeedback.mastered_skills, 
            "Good effort completing the scenario."
        ),

        // El nuevo agente puede usar 'improvements' o 'general_dominance' (o 'areas_for_improvement')
        improvements: cleanField(
            jsonFeedback.improvements || jsonFeedback.areas_for_improvement || jsonFeedback.general_dominance, 
            "Try to practice more vocabulary related to this topic."
        ),

        grammar_focus: cleanField(
            jsonFeedback.grammar_focus || jsonFeedback.grammar_correction, 
            "Review basic sentence structures."
        )
    };

  } catch (error) {
    console.error("❌ Fallo Evaluador:", error);
    // Fallback final por si explota todo
    return {
        score: 70,
        strengths: "Participation recorded.",
        improvements: "System could not generate detailed feedback at this time.",
        grammar_focus: "General Practice"
    };
  }
}