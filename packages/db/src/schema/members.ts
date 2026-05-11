import { integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { workspaces } from "./workspaces";

export const members = pgTable("members", {
	id: uuid("id").defaultRandom().primaryKey(),
	workspaceId: uuid("workspace_id")
		.notNull()
		.references(() => workspaces.id, { onDelete: "cascade" }),
	name: text("name").notNull(),
	email: text("email").notNull(),
	role: text("role").notNull().default("engineer"),
	avatarUrl: text("avatar_url"),
	loadPercent: integer("load_percent").notNull().default(0),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
});
