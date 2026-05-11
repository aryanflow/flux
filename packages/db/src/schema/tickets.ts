import {
	integer,
	pgEnum,
	pgTable,
	text,
	timestamp,
	uuid,
} from "drizzle-orm/pg-core";
import { members } from "./members";
import { workspaces } from "./workspaces";

export const ticketStatusEnum = pgEnum("ticket_status", [
	"backlog",
	"todo",
	"in_progress",
	"blocked",
	"done",
]);

export const ticketTypeEnum = pgEnum("ticket_type", [
	"bug",
	"feature",
	"hotfix",
	"tech_debt",
]);

export const ticketPriorityEnum = pgEnum("ticket_priority", [
	"low",
	"medium",
	"high",
	"urgent",
]);

export const tickets = pgTable("tickets", {
	id: uuid("id").defaultRandom().primaryKey(),
	workspaceId: uuid("workspace_id")
		.notNull()
		.references(() => workspaces.id, { onDelete: "cascade" }),
	externalId: text("external_id"),
	title: text("title").notNull(),
	type: ticketTypeEnum("type").notNull(),
	status: ticketStatusEnum("status").notNull().default("backlog"),
	priority: ticketPriorityEnum("priority").notNull().default("medium"),
	assigneeId: uuid("assignee_id").references(() => members.id, {
		onDelete: "set null",
	}),
	complexityScore: integer("complexity_score"),
	efficiencyScore: integer("efficiency_score"),
	daysOpen: integer("days_open").notNull().default(0),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
});
