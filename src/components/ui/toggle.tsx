import { Toggle as BaseToggle } from "@base-ui-components/react/toggle";
import { type HTMLAttributes, useId } from "react";

export interface ToggleProps
	extends Omit<HTMLAttributes<HTMLButtonElement>, "onChange"> {
	pressed?: boolean;
	onPressedChange?: (pressed: boolean) => void;
	label?: string;
}

function Toggle({
	pressed,
	onPressedChange,
	label,
	className,
	...props
}: ToggleProps) {
	const id = useId();
	const knobColor = pressed ? "bg-toggle-knob-on" : "bg-toggle-knob-off";

	return (
		<div
			className={`inline-flex items-center gap-3 font-mono text-xs transition-colors ${pressed ? "text-accent-green" : "text-text-secondary"} ${className ?? ""}`}
		>
			<BaseToggle
				id={id}
				pressed={pressed}
				onPressedChange={onPressedChange}
				className="group relative inline-flex h-[22px] w-[40px] shrink-0 cursor-pointer items-start rounded-full p-[3px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[pressed]:bg-primary data-[unchecked]:bg-border-primary"
				{...props}
			>
				<span
					className={`pointer-events-none block h-4 w-4 rounded-full transition-transform data-[pressed]:translate-x-[18px] data-[unchecked]:translate-x-0 ${knobColor}`}
				/>
			</BaseToggle>
			{label && (
				<label htmlFor={id} className="cursor-pointer">
					{label}
				</label>
			)}
		</div>
	);
}

Toggle.displayName = "Toggle";

export { Toggle };
