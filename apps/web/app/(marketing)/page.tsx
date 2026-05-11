import {
	Badge,
	Button,
	Card,
	CardContent,
	CardHeader,
	LoadBar,
} from "@flux/ui";
import Link from "next/link";

const stats = [
	{ label: "Hours reclaimed / quarter", value: "312", suffix: "h" },
	{ label: "Avg. acceptance on suggestions", value: "94", suffix: "%" },
	{ label: "Tickets routed without churn", value: "18.4", suffix: "k" },
];

const problems = [
	{
		title: "Wrong person assigned",
		stat: "+31% rework",
		body: "Tickets bounce between owners while deadlines slip quietly.",
	},
	{
		title: "Blocked tickets pile up",
		stat: "4.2× longer",
		body: "Invisible overload concentrates risk on the same few names.",
	},
	{
		title: "Managers guess on gut",
		stat: "~6 hrs / week",
		body: "Capacity lives in spreadsheets; instinct fills the gaps.",
	},
];

export default function MarketingPage() {
	return (
		<div className="relative flex min-h-screen flex-col overflow-hidden bg-void">
			<div
				className="pointer-events-none absolute inset-0 opacity-[0.55]"
				aria-hidden
				style={{
					backgroundImage:
						"radial-gradient(ellipse 80% 55% at 50% -15%, rgb(79 128 255 / 22%), transparent 58%), radial-gradient(ellipse 70% 60% at 100% 20%, rgb(255 179 71 / 10%), transparent 52%), linear-gradient(rgb(10 11 15 / 94%), rgb(10 11 15 / 94%)), repeating-linear-gradient(90deg, rgb(255 255 255 / 0.03) 0 1px, transparent 1px 96px), repeating-linear-gradient(0deg, rgb(255 255 255 / 0.025) 0 1px, transparent 1px 96px)",
				}}
			/>
			<header className="relative z-10 mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-8 lg:px-8">
				<Link
					href="/"
					className="font-display text-lg tracking-[-0.04em] text-snow"
				>
					FLUX
				</Link>
				<nav className="flex items-center gap-3">
					<Button variant="ghost" size="sm" asChild>
						<Link href="/dashboard">Open app</Link>
					</Button>
					<Button size="sm" asChild>
						<Link href="/signup">Start free</Link>
					</Button>
				</nav>
			</header>

			<main className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col gap-24 px-6 pb-24 lg:flex-row lg:items-start lg:gap-16 lg:px-8">
				<section className="flex flex-1 flex-col gap-10 pt-4 lg:max-w-[560px] lg:pt-12">
					<p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.22em] text-ash">
						Assign with certainty. Always.
					</p>
					<h1 className="font-display text-[length:var(--text-3xl)] leading-[1.05] tracking-[-0.04em] text-snow">
						Know exactly who to assign. Before you ask.
					</h1>
					<p className="max-w-xl text-[length:var(--text-lg)] leading-relaxed text-ash">
						FLUX is the intelligence layer on top of your tracker - live load,
						historical efficiency, and ranked recommendations with rationale
						your team can trust.
					</p>
					<div className="flex flex-wrap gap-4">
						<Button size="lg" asChild>
							<Link href="/signup">Start free</Link>
						</Button>
						<Button variant="ghost" size="lg" asChild>
							<a href="#demo">See it work</a>
						</Button>
					</div>
					<dl className="grid gap-6 border-t border-slate/80 pt-10 sm:grid-cols-3">
						{stats.map((row) => (
							<div key={row.label} className="space-y-1">
								<dt className="text-[length:var(--text-xs)] font-medium uppercase tracking-wide text-ash">
									{row.label}
								</dt>
								<dd className="font-display text-[length:var(--text-2xl)] tracking-[-0.04em] text-snow">
									{row.value}
									<span className="text-flux-amber">{row.suffix}</span>
								</dd>
							</div>
						))}
					</dl>
				</section>

				<section
					id="demo"
					className="flex flex-1 flex-col gap-6 lg:sticky lg:top-24 lg:max-w-[480px]"
				>
					<Card className="backdrop-blur-md">
						<CardHeader className="gap-3 border-slate/80">
							<div className="flex items-center justify-between gap-3">
								<div>
									<p className="font-mono text-[length:var(--text-xs)] uppercase tracking-wider text-ash">
										Live assignment panel
									</p>
									<p className="mt-1 font-display text-[length:var(--text-xl)] tracking-[-0.04em] text-snow">
										Team pulse
									</p>
								</div>
								<Badge tone="arc">AUTH-442</Badge>
							</div>
							<p className="text-[length:var(--text-sm)] text-ash">
								Suggested owner balances complexity against near-term capacity.
							</p>
						</CardHeader>
						<CardContent className="space-y-6">
							<div className="rounded-[var(--radius-md)] border border-arc/35 bg-arc-dim/25 p-4 shadow-[0_0_0_1px_rgb(79_128_255_/_28%)_inset]">
								<div className="flex items-start justify-between gap-3">
									<div>
										<p className="font-medium text-snow">Maya Chen</p>
										<p className="mt-1 font-mono text-[length:var(--text-xs)] text-ash">
											Efficiency 0.91 · Est. 2.4d
										</p>
									</div>
									<Badge tone="mint">Recommended</Badge>
								</div>
								<div className="mt-4">
									<LoadBar label="Current load" value={52} />
								</div>
							</div>
							<div className="space-y-4">
								<LoadBar label="Jordan Ellis" value={74} />
								<LoadBar label="Sam Okonkwo" value={81} />
								<LoadBar label="Riley Park" value={63} />
							</div>
							<div className="flex gap-3 pt-2">
								<Button className="flex-1">Assign Maya</Button>
								<Button variant="ghost" className="flex-1">
									Override
								</Button>
							</div>
						</CardContent>
					</Card>
					<p className="text-center font-mono text-[length:var(--text-xs)] text-ash">
						Data states only - no decorative chrome.
					</p>
				</section>
			</main>

			<section className="relative z-10 border-t border-slate/80 bg-obsidian/80 py-20">
				<div className="mx-auto grid max-w-[1200px] gap-10 px-6 lg:grid-cols-3 lg:px-8">
					{problems.map((card) => (
						<Card key={card.title} className="bg-carbon/60">
							<CardHeader className="border-none pb-0">
								<p className="font-mono text-[length:var(--text-xs)] uppercase tracking-wider text-flux-amber">
									{card.stat}
								</p>
								<h2 className="font-display text-[length:var(--text-xl)] tracking-[-0.03em] text-snow">
									{card.title}
								</h2>
							</CardHeader>
							<CardContent className="pt-3 text-[length:var(--text-sm)] leading-relaxed text-ash">
								{card.body}
							</CardContent>
						</Card>
					))}
				</div>
			</section>

			<footer className="relative z-10 border-t border-slate/80 py-10 text-center text-[length:var(--text-sm)] text-ash">
				<p className="font-display tracking-[-0.04em] text-snow">FLUX</p>
				<p className="mt-2">Precision data brutalism for managers who ship.</p>
			</footer>
		</div>
	);
}
