import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

const buttonVariants = cva(
	"inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium tracking-tight transition-[transform,box-shadow,background-color,color,border-color] disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arc focus-visible:ring-offset-2 focus-visible:ring-offset-void",
	{
		variants: {
			variant: {
				primary:
					"bg-arc text-snow shadow-[0_0_0_1px_rgb(79_128_255_/_35%),0_0_22px_rgb(79_128_255_/_16%)] hover:bg-[color-mix(in_oklab,var(--color-arc)_92%,white)] active:scale-[0.98]",
				ghost:
					"border border-slate bg-transparent text-snow hover:border-arc hover:bg-carbon/80 active:scale-[0.98]",
				muted:
					"bg-carbon text-snow border border-slate hover:border-ash hover:bg-obsidian active:scale-[0.98]",
			},
			size: {
				sm: "h-9 px-3 text-sm",
				md: "h-11 px-5 text-sm",
				lg: "h-12 px-6 text-base",
			},
		},
		defaultVariants: {
			variant: "primary",
			size: "md",
		},
	},
);

export type ButtonProps = ComponentProps<"button"> &
	VariantProps<typeof buttonVariants> & {
		asChild?: boolean;
	};

export function Button({
	className,
	variant,
	size,
	asChild,
	...props
}: ButtonProps) {
	const Comp = asChild ? Slot : "button";
	return (
		<Comp
			className={cn(buttonVariants({ variant, size }), className)}
			{...props}
		/>
	);
}
