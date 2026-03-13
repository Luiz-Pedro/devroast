import type { HTMLAttributes } from "react";

type CellVariant = "header" | "rank" | "score" | "code" | "lang";

function LeaderboardRoot({
	className,
	children,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={`flex w-full flex-col border border-border-primary ${className ?? ""}`}
			{...props}
		>
			{children}
		</div>
	);
}

LeaderboardRoot.displayName = "LeaderboardRoot";

function LeaderboardHeader({
	className,
	children,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={`flex h-10 w-full items-center border-b border-border-primary bg-bg-surface px-5 ${className ?? ""}`}
			{...props}
		>
			{children}
		</div>
	);
}

LeaderboardHeader.displayName = "LeaderboardHeader";

function LeaderboardRow({
	className,
	children,
	...props
}: HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			className={`flex w-full items-center border-b border-border-primary px-5 py-4 last:border-b-0 ${className ?? ""}`}
			{...props}
		>
			{children}
		</div>
	);
}

LeaderboardRow.displayName = "LeaderboardRow";

function LeaderboardCell({
	className,
	variant = "code",
	children,
	...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: CellVariant }) {
	const baseClasses = "font-mono text-xs";

	const variantClasses: Record<CellVariant, string> = {
		header: "font-medium text-text-tertiary",
		rank: (() => {
			const rank = Number.parseInt(String(children).replace("#", ""), 10);
			if (rank === 1) return "text-accent-amber";
			if (rank === 2) return "text-text-secondary";
			if (rank === 3) return "text-accent-orange";
			return "text-text-tertiary";
		})(),
		score: (() => {
			const score = Number.parseFloat(String(children));
			if (score >= 7) return "font-bold text-accent-green";
			if (score >= 4) return "font-bold text-accent-amber";
			return "font-bold text-accent-red";
		})(),
		code: "text-text-primary truncate",
		lang: "text-text-secondary",
	};

	const widthClasses: Record<CellVariant, string> = {
		header: "",
		rank: "w-[50px]",
		score: "w-[70px]",
		code: "flex-1",
		lang: "w-[100px]",
	};

	return (
		<span
			className={`${baseClasses} ${variantClasses[variant]} ${widthClasses[variant]} ${className ?? ""}`}
			{...props}
		>
			{children}
		</span>
	);
}

LeaderboardCell.displayName = "LeaderboardCell";

export { LeaderboardRoot, LeaderboardHeader, LeaderboardRow, LeaderboardCell };
