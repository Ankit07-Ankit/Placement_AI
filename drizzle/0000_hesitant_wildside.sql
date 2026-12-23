CREATE TABLE `tutor_requests` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`day` text NOT NULL,
	`user_hash` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `tutor_requests_day_user` ON `tutor_requests` (`day`,`user_hash`);