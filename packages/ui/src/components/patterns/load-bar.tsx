import { cn } from "../../lib/cn";

export type LoadBarProps = {
	label: string;
	value: number;
	className?: string;
	variant?: "mint" | "amber" | "alert";
};

const fillClass = {
	mint: "[&::-webkit-meter-optimum-value]:bg-neon-mint [&::-webkit-meter-suboptimum-value]:bg-neon-mint [&::-webkit-meter-even-less-good-value]:bg-neon-mint [&::-moz-meter-bar]:bg-neon-mint",
	amber:
		"[&::-webkit-meter-optimum-value]:bg-flux-amber [&::-webkit-meter-suboptimum-value]:bg-flux-amber [&::-webkit-meter-even-less-good-value]:bg-flux-amber [&::-moz-meter-bar]:bg-flux-amber",
	alert:
		"[&::-webkit-meter-optimum-value]:bg-alert [&::-webkit-meter-suboptimum-value]:bg-alert [&::-webkit-meter-even-less-good-value]:bg-alert [&::-moz-meter-bar]:bg-alert",
} as const;

export function LoadBar({ label, value, className, variant }: LoadBarProps) {
	const clamped = Math.min(100, Math.max(0, value));
	const resolved =
		variant ?? (clamped >= 85 ? "alert" : clamped >= 60 ? "amber" : "mint");

	return (
		<div className={cn("space-y-2", className)}>
			<div className="flex items-center justify-between gap-3 text-[length:var(--text-sm)] text-ash">
				<span className="truncate font-medium text-snow">{label}</span>
				<span className="font-mono tabular-nums text-snow/90">{clamped}%</span>
			</div>
			<meter
				min={0}
				max={100}
				low={60}
				high={85}
				optimum={35}
				value={clamped}
				aria-label={`${label} load ${clamped} percent`}
				className={cn(
					"block h-2 w-full appearance-none rounded-full bg-obsidian ring-1 ring-slate/80",
					"[&::-webkit-meter-inner-element]:rounded-full [&::-webkit-meter-inner-element]:border-0",
					"[&::-webkit-meter-bar]:rounded-full [&::-webkit-meter-bar]:bg-obsidian",
					"[&::-webkit-meter-optimum-value]:rounded-full [&::-webkit-meter-suboptimum-value]:rounded-full [&::-webkit-meter-even-less-good-value]:rounded-full",
					"[&::-moz-meter-bar]:rounded-full",
					fillClass[resolved],
				)}
			>
				{`${label}: ${clamped}%`}
			</meter>
		</div>
	);
}
