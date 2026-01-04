// Importamos la función drizzle de Drizzle ORM para PostgreSQL
import { drizzle } from 'drizzle-orm/postgres-js';
// Importamos el cliente de PostgreSQL
import postgres from 'postgres';
// Importamos el esquema de la base de datos
import * as schema from '../db/schema'; 

// Obtenemos la URL de conexión a la base de datos desde las variables de entorno
const connectionString = process.env.DATABASE_URL!;

// Creamos el cliente de PostgreSQL con la URL de conexión
const client = postgres(connectionString, { prepare: false });

// Exportamos la instancia de Drizzle ORM configurada con el esquema
export const db = drizzle(client, { schema });
