// Importamos funciones de Drizzle ORM para PostgreSQL
import { pgTable, uuid, text, jsonb, boolean, timestamp, integer } from "drizzle-orm/pg-core";
import { json } from "drizzle-orm/pg-core";


// Tabla de perfiles de usuarios
export const profiles = pgTable("profiles", {
  // ID único del usuario (UUID, clave primaria)
  id: uuid("id").primaryKey(),
  // Correo electrónico del usuario
  email: text("email"),
  // Nivel de inglés del usuario (A1, A2, B1, etc.)
  english_level: text("english_level"), 
  // Array JSON con los intereses del usuario
  interests: jsonb("interests"), 
  // Bandera que indica si el usuario completó el onboarding
  onboarding_completed: boolean("onboarding_completed").default(false),
  // Fecha de creación del perfil (automáticamente asignada)
  xp: integer("xp").default(0),             // Experiencia total
  streak: integer("streak").default(0),     // Racha de días seguidos
  last_active_date: timestamp("last_active_date"), // Para calcular si rompiste la racha
  created_at: timestamp("created_at").defaultNow(),
});

// Tabla de sesiones de chat (roleplay)
export const chatSessions = pgTable("chat_sessions", {
  // ID único de la sesión (UUID generado automáticamente)
  id: uuid("id").defaultRandom().primaryKey(),
  // ID del usuario propietario de la sesión (referencia a profiles)
  user_id: uuid("user_id").references(() => profiles.id).notNull(),
  // Título del escenario (ej: "Coffee Shop Encounter")
  scenario_title: text("scenario_title").notNull(),
  // Descripción completa del escenario
  scenario_context: text("scenario_context").notNull(), 
  // Rol que interpreta el usuario
  user_role: text("user_role").notNull(), 
  // Rol que interpreta la IA
  ai_role: text("ai_role").notNull(),     
  // Estado de la sesión (active, completed, etc.)
  status: text("status").default("active"), 
  // Puntuación de la sesión (0-100)
  score: integer("score"), 
  // Fecha de creación de la sesión (automáticamente asignada)
  created_at: timestamp("created_at").defaultNow(),
  // Feedback/análisis de la IA en formato JSON
  feedback: json("feedback"),
});

// Tabla de mensajes del chat
export const messages = pgTable("messages", {
  // ID único del mensaje (UUID generado automáticamente)
  id: uuid("id").defaultRandom().primaryKey(),
  // ID de la sesión a la que pertenece el mensaje (referencia a chatSessions)
  session_id: uuid("session_id").references(() => chatSessions.id).notNull(),
  // Rol del remitente (user o ai)
  role: text("role").notNull(), 
  // Contenido del mensaje
  content: text("content").notNull(),
  // Fecha de creación del mensaje (automáticamente asignada)
  created_at: timestamp("created_at").defaultNow(),
});
