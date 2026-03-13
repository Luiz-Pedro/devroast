import type { HTMLAttributes } from "react";

export interface ScoreRingProps extends HTMLAttributes<HTMLDivElement> {
	score: number;
	maxScore?: number;
	size?: number;
	strokeWidth?: number;
}

function ScoreRing({
	score,
	maxScore = 10,
	size = 180,
	strokeWidth = 4,
	className,
	...props
}: ScoreRingProps) {
	const percentage = Math.min(Math.max(score / maxScore, 0), 1);

	const getColorClass = () => {
		const normalizedScore = (score / maxScore) * 10;
		if (normalizedScore >= 7) return "text-accent-green";
		if (normalizedScore >= 4) return "text-accent-amber";
		return "text-accent-red";
	};

	const getStrokeColor = () => {
		const normalizedScore = (score / maxScore) * 10;
		if (normalizedScore >= 7) return "#10B981";
		if (normalizedScore >= 4) return "#F59E0B";
		return "#EF4444";
	};

	const mainColorClass = getColorClass();
	const strokeColor = getStrokeColor();
	const radius = (size - strokeWidth) / 2;
	const circumference = 2 * Math.PI * radius;
	const strokeDashoffset = circumference * (1 - percentage);

	return (
		<div
			className={`relative flex items-center justify-center ${className ?? ""}`}
			style={{ width: size, height: size }}
			{...props}
		>
			<svg
				width={size}
				height={size}
				viewBox={`0 0 ${size} ${size}`}
				className="absolute inset-0 -rotate-90"
			>
				<circle
					cx={size / 2}
					cy={size / 2}
					r={radius}
					fill="none"
					className="stroke-border-primary"
					strokeWidth={strokeWidth}
				/>
				<circle
					cx={size / 2}
					cy={size / 2}
					r={radius}
					fill="none"
					stroke={strokeColor}
					strokeWidth={strokeWidth}
					strokeLinecap="round"
					strokeDasharray={circumference}
					strokeDashoffset={strokeDashoffset}
					style={{
						transition: "stroke-dashoffset 0.5s ease-in-out",
					}}
				/>
			</svg>
			<div className="flex flex-col items-center justify-center">
				<span
					className={`font-mono text-[48px] font-bold leading-none ${mainColorClass}`}
				>
					{score.toFixed(1)}
				</span>
				<span className="font-mono text-[16px] leading-none text-text-tertiary">
					/{maxScore}
				</span>
			</div>
		</div>
	);
}

ScoreRing.displayName = "ScoreRing";

export { ScoreRing };
