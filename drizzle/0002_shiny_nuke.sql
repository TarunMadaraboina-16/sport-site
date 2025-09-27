ALTER TABLE "league" DROP CONSTRAINT "league_owner_id_user_id_fk";
--> statement-breakpoint
ALTER TABLE "team" DROP CONSTRAINT "team_manager_id_user_id_fk";
--> statement-breakpoint
ALTER TABLE "player" DROP CONSTRAINT "player_parent_id_user_id_fk";
--> statement-breakpoint
ALTER TABLE "team_player" DROP CONSTRAINT "team_player_team_id_team_id_fk";
--> statement-breakpoint
ALTER TABLE "team_player" DROP CONSTRAINT "team_player_player_id_player_id_fk";
--> statement-breakpoint
ALTER TABLE "league_team" DROP CONSTRAINT "league_team_league_id_league_id_fk";
--> statement-breakpoint
ALTER TABLE "league_team" DROP CONSTRAINT "league_team_team_id_team_id_fk";
--> statement-breakpoint
ALTER TABLE "trainer" DROP CONSTRAINT "trainer_manager_id_user_id_fk";
--> statement-breakpoint
ALTER TABLE "team" DROP COLUMN "manager_id";--> statement-breakpoint
ALTER TABLE "trainer" DROP COLUMN "manager_id";--> statement-breakpoint
ALTER TABLE "trainer" DROP COLUMN "individual_price_min";--> statement-breakpoint
ALTER TABLE "trainer" DROP COLUMN "individual_price_max";--> statement-breakpoint
ALTER TABLE "trainer" DROP COLUMN "group_price_min";--> statement-breakpoint
ALTER TABLE "trainer" DROP COLUMN "group_price_max";