import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
export const tutorRequests = sqliteTable("tutor_requests", {
  id: integer("id").primaryKey({autoIncrement:true}),
  day: text("day").notNull(),
  userHash: text("user_hash").notNull(),
}, t=>[index("tutor_requests_day_user").on(t.day,t.userHash)]);

export const practiceProfiles = sqliteTable("practice_profiles", {
  userId: text("user_id").primaryKey(),
  profile: text("profile").notNull(),
  revision: integer("revision").notNull(),
});
