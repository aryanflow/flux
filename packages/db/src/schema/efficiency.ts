import { integer, pgTable, real, timestamp, uuid } from "drizzle-orm/pg-core";
import { members } from "./members";

export const efficiencySnapshots = pgTable("efficiency_snapshots", {
	id: uuid("id").defaultRandom().primaryKey(),
	memberId: uuid("member_id")
		.notNull()
		.references(() => members.id, { onDelete: "cascade" }),
	periodStart: timestamp("period_start", { withTimezone: true }).notNull(),
	periodEnd: timestamp("period_end", { withTimezone: true }).notNull(),
	index: real("index").notNull(),
	ticketsResolved: integer("tickets_resolved").notNull(),
	avgCompletionHours: real("avg_completion_hours").notNull(),
	onTimeRate: real("on_time_rate").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
});
