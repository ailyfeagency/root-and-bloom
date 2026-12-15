CREATE TABLE `checks` (
	`owner` text NOT NULL,
	`role` text NOT NULL,
	`item` text NOT NULL,
	`done` integer NOT NULL,
	PRIMARY KEY(`owner`, `role`, `item`)
);
--> statement-breakpoint
CREATE TABLE `codes` (
	`owner` text PRIMARY KEY NOT NULL,
	`proof` text NOT NULL,
	`expires` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `codes_proof` ON `codes` (`proof`);
--> statement-breakpoint
CREATE TABLE `paths` (
	`owner` text NOT NULL,
	`role` text NOT NULL,
	`updated` integer NOT NULL,
	`visible` integer NOT NULL,
	PRIMARY KEY(`owner`, `role`)
);
--> statement-breakpoint
CREATE TABLE `people` (
	`owner` text PRIMARY KEY NOT NULL,
	`ref` text NOT NULL,
	`nickname` text NOT NULL,
	`folded` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `people_ref_unique` ON `people` (`ref`);--> statement-breakpoint
CREATE UNIQUE INDEX `people_folded_unique` ON `people` (`folded`);--> statement-breakpoint
CREATE TABLE `sessions` (
	`digest` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`expires` integer NOT NULL
);
