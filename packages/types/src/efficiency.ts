export interface EfficiencySnapshot {
	memberId: string;
	periodStart: string;
	periodEnd: string;
	index: number;
	ticketsResolved: number;
	avgCompletionHours: number;
	onTimeRate: number;
}
