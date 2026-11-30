import { defineConfig } from "drizzle-kit";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

export default defineConfig({
  dialect: "postgresql",
  schema: "../../packages/api/src/db/schema.ts",
  out: "../../packages/api/drizzle",
  ...(url ? { dbCredentials: { url } } : {}),
});
