import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { members } from "./members";
import { tickets } from "./tickets";
import { workspaces } from "./workspaces";

export const assignmentOverrides = pgTable("assignment_overrides", {
	id: uuid("id").defaultRandom().primaryKey(),
	workspaceId: uuid("workspace_id")
		.notNull()
		.references(() => workspaces.id, { onDelete: "cascade" }),
	ticketId: uuid("ticket_id")
		.notNull()
		.references(() => tickets.id, { onDelete: "cascade" }),
	suggestedMemberId: uuid("suggested_member_id")
		.notNull()
		.references(() => members.id, { onDelete: "cascade" }),
	chosenMemberId: uuid("chosen_member_id")
		.notNull()
		.references(() => members.id, { onDelete: "cascade" }),
	reasonTag: text("reason_tag"),
	reasonText: text("reason_text"),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
});
