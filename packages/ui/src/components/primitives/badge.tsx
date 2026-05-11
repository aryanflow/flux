import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

export type BadgeProps = ComponentProps<"span"> & {
	tone?: "neutral" | "arc" | "mint" | "amber" | "alert";
};

const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
	neutral: "border-slate bg-carbon text-ash",
	arc: "border-arc/40 bg-arc-dim/40 text-snow",
	mint: "border-neon-mint/35 bg-neon-mint/10 text-neon-mint",
	amber: "border-flux-amber/40 bg-flux-amber/10 text-flux-amber",
	alert: "border-alert/45 bg-alert/10 text-alert",
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[length:var(--text-xs)] uppercase tracking-wide",
				tones[tone],
				className,
			)}
			{...props}
		/>
	);
}
