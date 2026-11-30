import { date, pgEnum, pgTable, text } from "drizzle-orm/pg-core";

export const reviewStatus = pgEnum("review_status", [
  "discovered",
  "draft",
  "reviewed",
  "verified",
  "superseded",
  "uncertain",
]);

export const sourceRecords = pgTable("source_records", {
  id: text("id").primaryKey(),
  issuer: text("issuer").notNull(),
  url: text("url").notNull(),
  title: text("title").notNull(),
  serviceId: text("service_id").notNull(),
  jurisdiction: text("jurisdiction").notNull(),
  locator: text("locator").notNull(),
  observedOn: date("observed_on").notNull(),
  publishedOn: date("published_on"),
  effectiveOn: date("effective_on"),
  reviewStatus: reviewStatus("review_status").notNull().default("discovered"),
  reviewer: text("reviewer"),
  coverageNote: text("coverage_note").notNull(),
});
