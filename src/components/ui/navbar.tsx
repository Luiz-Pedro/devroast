import Link from "next/link";
import type { HTMLAttributes } from "react";

export interface NavbarProps extends HTMLAttributes<HTMLDivElement> {
	logoHref?: string;
	navLinks?: { label: string; href: string }[];
}

function Navbar({
	logoHref = "/",
	navLinks = [{ label: "leaderboard", href: "/leaderboard" }],
	className,
	...props
}: NavbarProps) {
	return (
		<nav
			className={`flex h-14 w-full items-center justify-between border-b border-border-primary bg-background px-10 ${className ?? ""}`}
			{...props}
		>
			<Link href={logoHref} className="flex items-center gap-2">
				<span className="font-mono text-xl font-bold text-accent-green">
					&gt;
				</span>
				<span className="font-mono text-lg font-medium text-text-primary">
					devroast
				</span>
			</Link>

			<div className="flex items-center gap-6">
				{navLinks.map((link) => (
					<Link
						key={link.href}
						href={link.href}
						className="font-mono text-[13px] text-text-secondary transition-colors hover:text-text-primary"
					>
						{link.label}
					</Link>
				))}
			</div>
		</nav>
	);
}

Navbar.displayName = "Navbar";

export { Navbar };
