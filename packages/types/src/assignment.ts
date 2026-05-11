export interface AssignmentSuggestion {
	ticketId: string;
	recommendedMemberId: string;
	alternatives: string[];
	rationaleBullets: string[];
	modelVersion?: string;
}

export interface AssignmentOverride {
	id: string;
	ticketId: string;
	chosenMemberId: string;
	suggestedMemberId: string;
	reasonTag?: string;
	reasonText?: string;
	createdAt: string;
	workspaceId: string;
}
