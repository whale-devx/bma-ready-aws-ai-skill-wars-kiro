CREATE TYPE "public"."review_status" AS ENUM('discovered', 'draft', 'reviewed', 'verified', 'superseded', 'uncertain');--> statement-breakpoint
CREATE TABLE "source_records" (
	"id" text PRIMARY KEY NOT NULL,
	"issuer" text NOT NULL,
	"url" text NOT NULL,
	"title" text NOT NULL,
	"service_id" text NOT NULL,
	"jurisdiction" text NOT NULL,
	"locator" text NOT NULL,
	"observed_on" date NOT NULL,
	"published_on" date,
	"effective_on" date,
	"review_status" "review_status" DEFAULT 'discovered' NOT NULL,
	"reviewer" text,
	"coverage_note" text NOT NULL
);
