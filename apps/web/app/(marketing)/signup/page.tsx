import Link from "next/link";

export default function SignupPage() {
	return (
		<div className="flex min-h-screen flex-col items-center justify-center bg-void px-6 text-center">
			<p className="font-display text-2xl tracking-[-0.04em] text-snow">
				Start free
			</p>
			<p className="mt-3 max-w-md text-sm text-ash">
				Auth flow wires to Clerk in Phase 0 - this route confirms routing is
				ready.
			</p>
			<Link
				href="/dashboard"
				className="mt-8 rounded-lg border border-slate px-5 py-3 text-sm text-snow hover:border-arc"
			>
				Continue to dashboard preview
			</Link>
		</div>
	);
}
