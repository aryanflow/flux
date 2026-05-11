import Link from "next/link";

const nav = [
	{ href: "/dashboard", label: "Command center" },
	{ href: "/tickets", label: "Tickets" },
	{ href: "/analytics", label: "Analytics" },
	{ href: "/settings", label: "Settings" },
];

export default function AppShellLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className="flex min-h-screen bg-void text-snow">
			<aside
				className="sticky top-0 hidden h-screen w-[var(--sidebar-width)] shrink-0 flex-col border-r border-slate bg-obsidian/95 px-4 py-6 backdrop-blur-md md:flex"
				aria-label="Primary"
			>
				<Link
					href="/dashboard"
					className="mb-10 px-2 font-display text-lg tracking-[-0.04em]"
				>
					FLUX
				</Link>
				<nav className="flex flex-col gap-1">
					{nav.map((item) => (
						<Link
							key={item.href}
							href={item.href}
							className="rounded-lg px-3 py-2 text-[length:var(--text-sm)] text-ash transition-colors duration-[var(--duration-sm)] ease-[var(--ease-out-expo)] hover:bg-carbon hover:text-snow"
						>
							{item.label}
						</Link>
					))}
				</nav>
				<div className="mt-auto rounded-lg border border-slate bg-carbon/60 px-3 py-3 text-[length:var(--text-xs)] text-ash">
					Workspace · <span className="font-mono text-snow">acme</span>
				</div>
			</aside>
			<div className="flex min-h-screen flex-1 flex-col">
				<header className="sticky top-0 z-20 flex min-h-[var(--topbar-height)] flex-col gap-3 border-b border-slate bg-void/90 px-4 py-3 backdrop-blur-md md:flex-row md:items-center md:justify-between md:px-8 md:py-0">
					<div className="flex flex-wrap items-center gap-3">
						<p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.18em] text-ash">
							Command center
						</p>
						<nav
							className="flex gap-2 overflow-x-auto md:hidden"
							aria-label="Sections"
						>
							{nav.map((item) => (
								<Link
									key={item.href}
									href={item.href}
									className="whitespace-nowrap rounded-full border border-slate px-3 py-1 text-[length:var(--text-xs)] text-snow hover:border-arc"
								>
									{item.label}
								</Link>
							))}
						</nav>
					</div>
					<div className="flex items-center gap-2">
						<button
							type="button"
							className="rounded-lg border border-slate bg-carbon px-3 py-1.5 font-mono text-[length:var(--text-xs)] text-snow transition-colors hover:border-arc"
						>
							Quick assign
						</button>
					</div>
				</header>
				<div className="flex-1 px-4 py-8 md:px-8">{children}</div>
			</div>
		</div>
	);
}
