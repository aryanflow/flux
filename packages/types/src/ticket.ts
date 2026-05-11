export type TicketStatus =
	| "backlog"
	| "todo"
	| "in_progress"
	| "blocked"
	| "done";
export type TicketType = "bug" | "feature" | "hotfix" | "tech_debt";
export type TicketPriority = "low" | "medium" | "high" | "urgent";

export interface Ticket {
	id: string;
	externalId?: string;
	title: string;
	type: TicketType;
	status: TicketStatus;
	priority: TicketPriority;
	assigneeId?: string;
	workspaceId: string;
	complexityScore?: number;
	efficiencyScore?: number;
	daysOpen: number;
	createdAt: string;
	updatedAt: string;
}
