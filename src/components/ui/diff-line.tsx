import type { HTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const diffLineTv = tv({
	base: ["flex w-full gap-2 font-mono text-[13px]"],
	variants: {
		variant: {
			removed: "bg-diff-removed",
			added: "bg-diff-added",
			context: "",
		},
	},
	defaultVariants: {
		variant: "context",
	},
});

export interface DiffLineProps
	extends HTMLAttributes<HTMLDivElement>,
		VariantProps<typeof diffLineTv> {
	prefix?: "+" | "-" | " ";
	code: string;
}

function DiffLine({
	prefix = " ",
	code,
	variant,
	className,
	...props
}: DiffLineProps) {
	const prefixColor =
		prefix === "+"
			? "text-accent-green"
			: prefix === "-"
				? "text-accent-red"
				: "text-text-tertiary";

	const codeColor =
		variant === "added"
			? "text-text-primary"
			: variant === "removed"
				? "text-text-secondary"
				: "text-text-secondary";

	return (
		<div className={diffLineTv({ variant, className })} {...props}>
			<span className={`w-3 text-center ${prefixColor}`}>{prefix}</span>
			<span className={codeColor}>{code}</span>
		</div>
	);
}

DiffLine.displayName = "DiffLine";

export { DiffLine, diffLineTv };
