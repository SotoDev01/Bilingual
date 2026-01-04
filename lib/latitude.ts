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

// Función para evaluar la conversación y generar feedback
export async function evaluateConversation(history: Array<{ role: string, content: string }>) {
  // Obtenemos la API key de Latitude
  const apiKey = process.env.LATITUDE_API_KEY;

  try {
    // Convertimos el historial a formato de texto legible
    const conversationText = history.map(m => `${m.role.toUpperCase()}: ${m.content}`).join("\n");

    // Realizamos petición POST al evaluador
    const response = await fetch('https://gateway.latitude.so/api/v3/projects/27196/versions/4a717c47-6900-4b38-ae19-37e279ec1004/documents/run', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        // Path del generador de evaluación
        path: "evaluation_generator", 
        stream: false,
        // Parámetros para la evaluación
        parameters: {
          conversation_history: conversationText,
          instruction: "Evaluate this ESL roleplay. Return ONLY valid JSON with: score (0-100), strengths (string), improvements (string), grammar_focus (string)."
        }
      })
    });

    // Si hay error, lanzamos excepción
    if (!response.ok) throw new Error("Error en API Evaluación");

    // Convertimos la respuesta a JSON
    const result = await response.json();
    // Extraemos el texto de la respuesta
    let evaluationText = result.response?.text || result.text || "";

    // Intentamos parsear el JSON de la respuesta
    try {
        // Buscamos un objeto JSON en el texto
        const jsonMatch = evaluationText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            // Si encontramos JSON, lo parseamos
            return JSON.parse(jsonMatch[0]);
        } else {
            // Si no, intentamos parsear el texto completo como JSON
            return JSON.parse(evaluationText);
        }
    } catch (e) {
        // Si la IA no devolvió JSON válido, retornamos valores por defecto
        console.error("La IA no devolvió JSON válido:", evaluationText);
        return {
            score: 75,
            strengths: "Good effort participating in the conversation.",
            improvements: "Try to extend your answers more.",
            grammar_focus: "Review basic sentence structures."
        };
    }

  } catch (error) {
    // Si hay error, lo registramos y retornamos null
    console.error("Fallo Evaluador:", error);
    return null;
  }
}
