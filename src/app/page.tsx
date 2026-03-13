"use client";

import { useState } from "react";
import {
	Button,
	CodeEditor,
	LeaderboardCell,
	LeaderboardHeader,
	LeaderboardRoot,
	LeaderboardRow,
	Toggle,
} from "@/components/ui";

const sampleCode = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  
  if (total > 100) {
    console.log("discount applied");
    total = total * 0.9;
  }
  
  // TODO: handle tax calculation
  // TODO: handle currency conversion
  
  return total;
}`;

export default function HomePage() {
	const [code, setCode] = useState(sampleCode);
	const [roastMode, setRoastMode] = useState(true);

	return (
		<div className="flex w-full flex-col gap-8 pb-16 pt-10">
			<div className="flex items-center justify-center flex-col gap-3">
				<h1 className="flex items-center gap-3 font-mono text-[36px] font-bold text-text-primary">
					<span className="text-accent-green">$</span>
					paste your code. get roasted.
				</h1>
				<p className="font-sans text-sm text-text-secondary">
					{"//"} drop your code below and we&apos;ll rate it — brutally honest
					or full roast mode
				</p>
			</div>

			<CodeEditor value={code} onChange={(e) => setCode(e.target.value)} />

			<div className="flex w-[780px] items-center justify-between">
				<div className="flex items-center gap-4">
					<Toggle
						pressed={roastMode}
						onPressedChange={setRoastMode}
						label="roast mode"
					/>
					<span className="font-sans text-xs text-text-tertiary">
						{"//"} maximum sarcasm enabled
					</span>
				</div>
				<Button>roast_my_code</Button>
			</div>

			<div className="flex items-center justify-center gap-6 pt-4">
				<span className="font-sans text-xs text-text-tertiary">
					2,847 codes roasted
				</span>
				<span className="text-text-tertiary">·</span>
				<span className="font-sans text-xs text-text-tertiary">
					avg score: 4.2/10
				</span>
			</div>

			<div className="flex flex-col gap-6 pt-8">
				<div className="flex flex-col gap-1">
					<div className="flex items-center justify-between">
						<h2 className="flex items-center gap-2 font-mono text-sm font-bold text-text-primary">
							<span className="text-accent-green">{"//"}</span>
							shame_leaderboard
						</h2>
						<Button variant="ghost" size="sm">
							view_all &gt;&gt;
						</Button>
					</div>
					<p className="font-sans text-xs text-text-tertiary">
						{"//"} the worst code on the internet, ranked by shame
					</p>
				</div>

				<LeaderboardRoot>
					<LeaderboardHeader>
						<LeaderboardCell variant="header">rank</LeaderboardCell>
						<LeaderboardCell variant="header">score</LeaderboardCell>
						<LeaderboardCell variant="header">code</LeaderboardCell>
						<LeaderboardCell variant="header">lang</LeaderboardCell>
					</LeaderboardHeader>
					<LeaderboardRow>
						<LeaderboardCell variant="rank">#1</LeaderboardCell>
						<LeaderboardCell variant="score">1.2</LeaderboardCell>
						<LeaderboardCell variant="code">
							eval(prompt(&apos;enter code&apos;))
						</LeaderboardCell>
						<LeaderboardCell variant="lang">javascript</LeaderboardCell>
					</LeaderboardRow>
					<LeaderboardRow>
						<LeaderboardCell variant="rank">#2</LeaderboardCell>
						<LeaderboardCell variant="score">1.8</LeaderboardCell>
						<LeaderboardCell variant="code">
							if (x == true) {"{"} return true; {"}"}
						</LeaderboardCell>
						<LeaderboardCell variant="lang">typescript</LeaderboardCell>
					</LeaderboardRow>
					<LeaderboardRow>
						<LeaderboardCell variant="rank">#3</LeaderboardCell>
						<LeaderboardCell variant="score">2.1</LeaderboardCell>
						<LeaderboardCell variant="code">
							SELECT * FROM users WHERE 1=1
						</LeaderboardCell>
						<LeaderboardCell variant="lang">sql</LeaderboardCell>
					</LeaderboardRow>
				</LeaderboardRoot>

				<p className="flex items-center justify-center gap-1 font-sans text-xs text-text-tertiary">
					showing top 3 of 2,847 · view full leaderboard &gt;&gt;
				</p>
			</div>
		</div>
	);
}
