import { Badge, Card, CardContent, CardHeader, LoadBar } from "@flux/ui";

const pulse = [
	{ name: "Maya Chen", load: 52 },
	{ name: "Jordan Ellis", load: 74 },
	{ name: "Sam Okonkwo", load: 88 },
	{ name: "Riley Park", load: 41 },
];

const tickets = [
	{
		id: "AUTH-442",
		title: "Harden session refresh for enterprise SSO",
		assignee: "Maya Chen",
		status: "In progress",
		days: 3,
		score: 0.91,
	},
	{
		id: "API-228",
		title: "Shard read replicas for analytics queries",
		assignee: "Jordan Ellis",
		status: "Blocked",
		days: 6,
		score: 0.72,
	},
	{
		id: "INF-910",
		title: "Automate canary traffic shifting",
		assignee: "Sam Okonkwo",
		status: "Todo",
		days: 1,
		score: 0.84,
	},
];

export default function DashboardPage() {
	return (
		<div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8">
			<div className="flex flex-col gap-3">
				<h1 className="font-display text-[length:var(--text-2xl)] tracking-[-0.04em]">
					Team pulse
				</h1>
				<p className="max-w-2xl text-[length:var(--text-sm)] text-ash">
					Live load by member - mint when healthy, amber when warming up, red when
					the runway disappears.
				</p>
			</div>

			<section className="grid gap-6 lg:grid-cols-2">
				<Card>
					<CardHeader>
						<p className="font-mono text-[length:var(--text-xs)] uppercase tracking-wider text-ash">
							Capacity
						</p>
						<h2 className="font-display text-[length:var(--text-xl)] tracking-[-0.03em]">
							Load snapshot
						</h2>
					</CardHeader>
					<CardContent className="space-y-5">
						{pulse.map((row) => (
							<LoadBar key={row.name} label={row.name} value={row.load} />
						))}
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<p className="font-mono text-[length:var(--text-xs)] uppercase tracking-wider text-ash">
							Risk
						</p>
						<h2 className="font-display text-[length:var(--text-xl)] tracking-[-0.03em]">
							Bottleneck radar
						</h2>
					</CardHeader>
					<CardContent className="space-y-4 text-[length:var(--text-sm)] text-ash">
						<p>
							Quadrant chart placeholder - complexity × load clustering ships in
							Phase 1 with live ticket dots.
						</p>
						<div className="grid h-48 grid-cols-2 grid-rows-2 gap-px overflow-hidden rounded-[var(--radius-md)] border border-slate bg-slate">
							<div className="bg-carbon/90 p-3 text-[length:var(--text-xs)]">
								Low complexity · Low load
							</div>
							<div className="bg-obsidian/90 p-3 text-[length:var(--text-xs)]">
								High complexity · Low load
							</div>
							<div className="bg-obsidian/90 p-3 text-[length:var(--text-xs)]">
								Low complexity · High load
							</div>
							<div className="bg-arc-dim/35 p-3 text-[length:var(--text-xs)] text-snow ring-1 ring-arc/35 ring-inset">
								High complexity · High load - watch
							</div>
						</div>
					</CardContent>
				</Card>
			</section>

			<Card>
				<CardHeader className="flex flex-row items-center justify-between gap-4">
					<div>
						<p className="font-mono text-[length:var(--text-xs)] uppercase tracking-wider text-ash">
							Operations
						</p>
						<h2 className="font-display text-[length:var(--text-xl)] tracking-[-0.03em]">
							Active tickets
						</h2>
					</div>
					<Badge tone="arc">Live preview</Badge>
				</CardHeader>
				<CardContent className="overflow-x-auto p-0">
					<table className="w-full min-w-[640px] border-collapse text-left text-[length:var(--text-sm)]">
						<thead className="border-b border-slate bg-obsidian/80 font-mono text-[length:var(--text-xs)] uppercase tracking-wide text-ash">
							<tr>
								<th className="px-5 py-3 font-medium">ID</th>
								<th className="px-5 py-3 font-medium">Title</th>
								<th className="px-5 py-3 font-medium">Assignee</th>
								<th className="px-5 py-3 font-medium">Status</th>
								<th className="px-5 py-3 font-medium">Days</th>
								<th className="px-5 py-3 font-medium">Efficiency</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-slate/80">
							{tickets.map((t) => (
								<tr key={t.id} className="bg-carbon/40 hover:bg-carbon/70">
									<td className="px-5 py-3 font-mono text-xs text-flux-amber">
										{t.id}
									</td>
									<td className="px-5 py-3 text-snow">{t.title}</td>
									<td className="px-5 py-3 text-ash">{t.assignee}</td>
									<td className="px-5 py-3">
										<Badge
											tone={
												t.status === "Blocked"
													? "alert"
													: t.status === "In progress"
														? "mint"
														: "neutral"
											}
										>
											{t.status}
										</Badge>
									</td>
									<td className="px-5 py-3 font-mono text-xs text-snow">
										{t.days}d
									</td>
									<td className="px-5 py-3 font-mono text-xs text-snow">
										{t.score.toFixed(2)}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</CardContent>
			</Card>
		</div>
	);
}
