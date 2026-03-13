import type { HTMLAttributes } from "react";
import { codeToHtml } from "shiki";

export interface CodeBlockProps
	extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
	code: string;
	language?: string;
	filename?: string;
}

async function CodeBlock({
	code,
	language = "javascript",
	filename,
	className,
	...props
}: CodeBlockProps) {
	const html = await codeToHtml(code, {
		lang: language,
		theme: "vesper",
	});

	const lines = code.split("\n");

	return (
		<div
			className={`w-full overflow-hidden rounded-none border border-border-primary bg-bg-input ${className ?? ""}`}
			{...props}
		>
			<div className="flex h-10 items-center gap-3 border-b border-border-primary px-4">
				<span className="h-2.5 w-2.5 rounded-full bg-accent-red" />
				<span className="h-2.5 w-2.5 rounded-full bg-accent-amber" />
				<span className="h-2.5 w-2.5 rounded-full bg-accent-green" />
				{filename && (
					<span className="ml-auto font-mono text-xs text-text-tertiary">
						{filename}
					</span>
				)}
			</div>
			<div className="flex font-mono text-[13px]">
				<div className="flex w-10 flex-col border-r border-border-primary bg-bg-surface py-3 text-right text-text-tertiary">
					{lines.map((_, i) => (
						<span key={i} className="px-2.5">
							{i + 1}
						</span>
					))}
				</div>
				<div
					className="flex-1 overflow-x-auto p-3"
					dangerouslySetInnerHTML={{ __html: html }}
				/>
			</div>
		</div>
	);
}

CodeBlock.displayName = "CodeBlock";

export { CodeBlock };
