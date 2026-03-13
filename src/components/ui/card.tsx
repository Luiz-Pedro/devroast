import type { HTMLAttributes } from "react";
import { Badge, type BadgeProps } from "./badge";

function CardRoot({
	className,
	children,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={`flex w-full flex-col gap-3 border border-border-primary bg-bg-surface p-5 ${className ?? ""}`}
			{...props}
		>
			{children}
		</div>
	);
}

CardRoot.displayName = "CardRoot";

function CardBadge(props: BadgeProps) {
	return <Badge {...props} />;
}

CardBadge.displayName = "CardBadge";

function CardTitle({
	className,
	children,
	...props
}: HTMLAttributes<HTMLParagraphElement>) {
	return (
		<p
			className={`font-mono text-[13px] text-text-primary ${className ?? ""}`}
			{...props}
		>
			{children}
		</p>
	);
}

CardTitle.displayName = "CardTitle";

function CardDescription({
	className,
	lines = 3,
	children,
	...props
}: HTMLAttributes<HTMLParagraphElement> & { lines?: number }) {
	return (
		<p
			className={`font-mono text-[12px] leading-[1.5] text-text-secondary ${className ?? ""}`}
			style={{
				display: "-webkit-box",
				WebkitLineClamp: lines,
				WebkitBoxOrient: "vertical",
				overflow: "hidden",
			}}
			{...props}
		>
			{children}
		</p>
	);
}

CardDescription.displayName = "CardDescription";

export { CardRoot, CardBadge, CardTitle, CardDescription };
