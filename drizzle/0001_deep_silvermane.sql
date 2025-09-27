ALTER TYPE "public"."gender" ADD VALUE 'other';--> statement-breakpoint
CREATE TABLE "league" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"sport" text DEFAULT 'soccer' NOT NULL,
	"owner_id" text NOT NULL,
	"location" text,
	"age_group" text,
	"skill_level" text,
	"max_teams" integer DEFAULT 16,
	"registration_open" boolean DEFAULT true,
	"registration_deadline" timestamp,
	"season_start" timestamp,
	"season_end" timestamp,
	"rules" text,
	"contact_email" text,
	"contact_phone" text,
	"is_public" boolean DEFAULT true,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "team" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"sport" text DEFAULT 'soccer' NOT NULL,
	"manager_id" text NOT NULL,
	"logo_url" text,
	"location" text,
	"age_group" text,
	"gender" text,
	"team_type" text,
	"skill_level" text,
	"field_type" text,
	"tryout_months" text,
	"season_type" text,
	"season_start" date,
	"season_end" date,
	"max_players" integer DEFAULT 20,
	"current_players" integer DEFAULT 0,
	"registration_open" boolean DEFAULT true,
	"registration_fee" integer,
	"practice_schedule" text,
	"contact_email" text,
	"contact_phone" text,
	"website" text,
	"social_media" text,
	"requirements" text,
	"is_public" boolean DEFAULT true,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "player" (
	"id" text PRIMARY KEY NOT NULL,
	"parent_id" text NOT NULL,
	"first_name" text NOT NULL,
	"last_name" text,
	"age" integer NOT NULL,
	"gender" text NOT NULL,
	"primary_sport" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "team_player" (
	"id" text PRIMARY KEY NOT NULL,
	"team_id" text NOT NULL,
	"player_id" text NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"position" text,
	"jersey_number" text,
	"joined_at" timestamp,
	"application_message" text,
	"rejection_reason" text,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "league_team" (
	"id" text PRIMARY KEY NOT NULL,
	"league_id" text NOT NULL,
	"team_id" text NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"application_message" text,
	"approved_at" timestamp,
	"rejection_reason" text,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "trainer" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"manager_id" text NOT NULL,
	"logo_url" text,
	"primary_address" text,
	"contact_email" text,
	"contact_phone" text,
	"website" text,
	"trainer_type" text NOT NULL,
	"training_location" text NOT NULL,
	"training_type" text NOT NULL,
	"willing_to_travel" boolean DEFAULT false,
	"days_of_week" json,
	"time_slots" json,
	"age_groups" json,
	"gender_served" text,
	"individual_price_min" integer,
	"individual_price_max" integer,
	"group_price_min" integer,
	"group_price_max" integer,
	"accolades" json,
	"certificates" json,
	"sports" json DEFAULT '["soccer"]'::json NOT NULL,
	"is_public" boolean DEFAULT true,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "league" ADD CONSTRAINT "league_owner_id_user_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "team" ADD CONSTRAINT "team_manager_id_user_id_fk" FOREIGN KEY ("manager_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "player" ADD CONSTRAINT "player_parent_id_user_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "team_player" ADD CONSTRAINT "team_player_team_id_team_id_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "team_player" ADD CONSTRAINT "team_player_player_id_player_id_fk" FOREIGN KEY ("player_id") REFERENCES "public"."player"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "league_team" ADD CONSTRAINT "league_team_league_id_league_id_fk" FOREIGN KEY ("league_id") REFERENCES "public"."league"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "league_team" ADD CONSTRAINT "league_team_team_id_team_id_fk" FOREIGN KEY ("team_id") REFERENCES "public"."team"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "trainer" ADD CONSTRAINT "trainer_manager_id_user_id_fk" FOREIGN KEY ("manager_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;