import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

function createDatabase() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("Database is not configured");
  }

  const client = postgres(url, {
    max: 3,
    connect_timeout: 5,
    idle_timeout: 20,
    prepare: false,
  });

  return drizzle(client, { schema });
}

let database: ReturnType<typeof createDatabase> | undefined;

export function getDatabase() {
  database ??= createDatabase();
  return database;
}

// Validate the migrated columns without fetching any source records.
export async function checkDatabase(): Promise<void> {
  await getDatabase().select().from(schema.sourceRecords).limit(0);
}
