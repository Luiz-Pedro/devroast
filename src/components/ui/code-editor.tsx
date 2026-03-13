"use client";

import type { TextareaHTMLAttributes } from "react";
import { useId } from "react";

export interface CodeEditorProps
	extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "children"> {
	filename?: string;
}

function CodeEditor({
	value,
	onChange,
	filename,
	className,
	...props
}: CodeEditorProps) {
	const id = useId();
	const lines = ((value as string) || "").split("\n");
	const lineCount = Math.max(lines.length, 16);

	return (
		<div
			className={`flex w-full flex-col overflow-hidden rounded-none border border-border-primary bg-bg-input ${className ?? ""}`}
		>
			<div className="flex h-10 w-full items-center gap-3 border-b border-border-primary px-4">
				<span className="h-3 w-3 rounded-full bg-accent-red" />
				<span className="h-3 w-3 rounded-full bg-accent-amber" />
				<span className="h-3 w-3 rounded-full bg-accent-green" />
				{filename && (
					<span className="ml-auto font-mono text-xs text-text-tertiary">
						{filename}
					</span>
				)}
			</div>

			<div className="flex h-[320px] w-full">
				<div className="flex w-12 flex-col overflow-hidden border-r border-border-primary bg-bg-surface py-3 text-right">
					{Array.from({ length: lineCount }, (_, i) => (
						<span key={i} className="pr-3 font-mono text-xs text-text-tertiary">
							{i + 1}
						</span>
					))}
				</div>

				<textarea
					id={id}
					value={value}
					onChange={onChange}
					className="flex-1 resize-none overflow-auto bg-transparent px-4 py-3 font-mono text-xs leading-[1.5] text-text-primary placeholder:text-text-tertiary focus:outline-none"
					placeholder="// paste your code here..."
					spellCheck={false}
					{...props}
				/>
			</div>
		</div>
	);
}

CodeEditor.displayName = "CodeEditor";

export { CodeEditor };
