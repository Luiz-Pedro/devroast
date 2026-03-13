import type { HTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const badgeTv = tv({
	base: ["inline-flex items-center gap-2 font-mono transition-colors"],
	variants: {
		variant: {
			critical: "text-accent-red",
			warning: "text-accent-amber",
			good: "text-accent-green",
			verdict: "text-accent-red",
		},
		size: {
			default: "text-xs",
			sm: "text-[10px]",
			lg: "text-sm",
		},
	},
	defaultVariants: {
		variant: "critical",
		size: "default",
	},
});

export interface BadgeProps
	extends HTMLAttributes<HTMLDivElement>,
		VariantProps<typeof badgeTv> {}

function Badge({ className, variant, size, children, ...props }: BadgeProps) {
	const dotColor =
		variant === "critical"
			? "bg-accent-red"
			: variant === "warning"
				? "bg-accent-amber"
				: "bg-accent-green";

	return (
		<div className={badgeTv({ variant, size, className })} {...props}>
			<span className={`block h-2 w-2 rounded-full ${dotColor}`} />
			{children}
		</div>
	);
}

Badge.displayName = "Badge";

export { Badge, badgeTv };
