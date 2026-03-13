import type { ButtonHTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const buttonTv = tv({
	base: [
		"inline-flex items-center justify-center gap-2 rounded-none font-mono text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
	],
	variants: {
		variant: {
			primary: "bg-primary text-primary-foreground hover:brightness-90",
			secondary: "bg-secondary text-secondary-foreground hover:brightness-90",
			outline:
				"border border-border bg-transparent text-foreground hover:bg-muted hover:border-muted-foreground",
			ghost: "bg-transparent text-foreground hover:bg-muted",
			destructive:
				"bg-destructive text-destructive-foreground hover:brightness-90",
			link: "text-primary underline-offset-4 hover:underline",
		},
		size: {
			default: "py-[10px] px-6 h-auto",
			sm: "py-1.5 px-4 text-xs",
			lg: "py-3 px-8 text-base",
			icon: "p-2.5 h-auto w-auto",
		},
	},
	defaultVariants: {
		variant: "primary",
		size: "default",
	},
});

export interface ButtonProps
	extends ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonTv> {}

function Button({ className, variant, size, ...props }: ButtonProps) {
	return (
		<button className={buttonTv({ variant, size, className })} {...props} />
	);
}

Button.displayName = "Button";

export { Button, buttonTv };
