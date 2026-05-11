export interface TeamMember {
	id: string;
	workspaceId: string;
	name: string;
	email: string;
	role: string;
	avatarUrl?: string;
	loadPercent: number;
}
