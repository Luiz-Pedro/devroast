import {
	Badge,
	Button,
	CardBadge,
	CardDescription,
	CardRoot,
	CardTitle,
	CodeBlock,
	DiffLine,
	ScoreRing,
	Toggle,
} from "@/components/ui";

const buttonVariants = [
	"primary",
	"secondary",
	"outline",
	"ghost",
	"destructive",
	"link",
] as const;

const buttonSizes = ["sm", "default", "lg", "icon"] as const;

const sampleCode = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}`;

const diffLines = [
	{ prefix: "-", code: "var total = 0;", variant: "removed" as const },
	{ prefix: "+", code: "const total = 0;", variant: "added" as const },
	{
		prefix: " ",
		code: "for (let i = 0; i < items.length; i++) {",
		variant: "context" as const,
	},
];

export default function ComponentsPage() {
	return (
		<main className="min-h-screen bg-background text-foreground p-8">
			<h1 className="text-4xl font-mono font-bold mb-8">UI Components</h1>

			<section className="mb-12">
				<h2 className="text-2xl font-mono font-semibold mb-4">Button</h2>

				<div className="space-y-8">
					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Variants
						</h3>
						<div className="flex flex-wrap gap-3">
							{buttonVariants.map((variant) => (
								<Button key={variant} variant={variant}>
									{variant}
								</Button>
							))}
						</div>
					</div>

					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Sizes
						</h3>
						<div className="flex flex-wrap items-center gap-3">
							{buttonSizes.map((size) => (
								<Button key={size} size={size}>
									{size}
								</Button>
							))}
						</div>
					</div>

					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Sizes + Variants
						</h3>
						<div className="space-y-3">
							{buttonVariants.map((variant) => (
								<div key={variant} className="flex items-center gap-3">
									<span className="w-20 text-sm text-muted-foreground font-mono">
										{variant}
									</span>
									{buttonSizes.map((size) => (
										<Button
											key={`${variant}-${size}`}
											variant={variant}
											size={size}
										>
											{size}
										</Button>
									))}
								</div>
							))}
						</div>
					</div>

					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							States
						</h3>
						<div className="flex flex-wrap gap-3">
							<Button disabled>Disabled</Button>
							<Button variant="primary" disabled>
								Disabled Primary
							</Button>
						</div>
					</div>
				</div>
			</section>

			<section className="mb-12">
				<h2 className="text-2xl font-mono font-semibold mb-4">Toggle</h2>

				<div className="space-y-8">
					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							States
						</h3>
						<div className="flex flex-wrap items-center gap-8">
							<Toggle pressed>Roast Mode</Toggle>
							<Toggle>Roast Mode</Toggle>
						</div>
					</div>

					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							With Label
						</h3>
						<div className="flex flex-wrap items-center gap-8">
							<Toggle pressed label="Enable Feature" />
							<Toggle label="Disable Feature" />
						</div>
					</div>
				</div>
			</section>

			<section className="mb-12">
				<h2 className="text-2xl font-mono font-semibold mb-4">Badge</h2>

				<div className="space-y-8">
					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Variants
						</h3>
						<div className="flex flex-wrap items-center gap-4">
							<Badge variant="critical">critical</Badge>
							<Badge variant="warning">warning</Badge>
							<Badge variant="good">good</Badge>
							<Badge variant="verdict">needs_serious_help</Badge>
						</div>
					</div>

					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Sizes
						</h3>
						<div className="flex flex-wrap items-center gap-4">
							<Badge size="sm">Small</Badge>
							<Badge size="default">Default</Badge>
							<Badge size="lg">Large</Badge>
						</div>
					</div>
				</div>
			</section>

			<section className="mb-12">
				<h2 className="text-2xl font-mono font-semibold mb-4">Card</h2>

				<div className="space-y-8">
					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Analysis Card
						</h3>
						<div className="flex flex-wrap gap-4">
							<CardRoot>
								<CardBadge variant="critical">critical</CardBadge>
								<CardTitle>using var instead of const/let</CardTitle>
								<CardDescription>
									the var keyword is function-scoped rather than block-scoped,
									which can lead to unexpected behavior and bugs. modern
									javascript uses const for immutable bindings and let for
									mutable ones.
								</CardDescription>
							</CardRoot>
							<CardRoot>
								<CardBadge variant="warning">warning</CardBadge>
								<CardTitle>missing error handling</CardTitle>
								<CardDescription>
									this function does not handle potential errors that could
									occur during execution.
								</CardDescription>
							</CardRoot>
							<CardRoot>
								<CardBadge variant="good">good</CardBadge>
								<CardTitle>proper naming convention</CardTitle>
								<CardDescription>
									variable names follow camelCase convention.
								</CardDescription>
							</CardRoot>
						</div>
					</div>

					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							With Custom Lines
						</h3>
						<CardRoot>
							<CardBadge variant="verdict">verdict</CardBadge>
							<CardTitle>Long description with truncation</CardTitle>
							<CardDescription lines={2}>
								this is a very long description that will be truncated to a
								specific number of lines. Lorem ipsum dolor sit amet,
								consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
								labore et dolore magna aliqua.
							</CardDescription>
						</CardRoot>
					</div>
				</div>
			</section>

			<section className="mb-12">
				<h2 className="text-2xl font-mono font-semibold mb-4">CodeBlock</h2>

				<div className="space-y-8">
					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Default
						</h3>
						<CodeBlock code={sampleCode} />
					</div>

					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							With Filename
						</h3>
						<CodeBlock code={sampleCode} filename="calculate.js" />
					</div>

					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							With Language
						</h3>
						<CodeBlock
							code={`def hello_world():
    print("Hello, World!")`}
							language="python"
							filename="hello.py"
						/>
					</div>
				</div>
			</section>

			<section className="mb-12">
				<h2 className="text-2xl font-mono font-semibold mb-4">DiffLine</h2>

				<div className="space-y-8">
					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Variants
						</h3>
						<div className="flex flex-col gap-2 w-[560px] border border-border-primary p-4 bg-bg-input">
							{diffLines.map((line, index) => (
								<DiffLine
									key={index}
									prefix={line.prefix as "+" | "-" | " "}
									variant={line.variant}
									code={line.code}
								/>
							))}
						</div>
					</div>

					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Removed
						</h3>
						<div className="w-[560px] border border-border-primary p-4 bg-bg-input">
							<DiffLine prefix="-" variant="removed" code="var total = 0;" />
						</div>
					</div>

					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Added
						</h3>
						<div className="w-[560px] border border-border-primary p-4 bg-bg-input">
							<DiffLine prefix="+" variant="added" code="const total = 0;" />
						</div>
					</div>
				</div>
			</section>

			<section className="mb-12">
				<h2 className="text-2xl font-mono font-semibold mb-4">ScoreRing</h2>

				<div className="space-y-8">
					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Score Levels
						</h3>
						<div className="flex flex-wrap items-center gap-8">
							<div className="flex flex-col items-center gap-2">
								<ScoreRing score={8.5} />
								<span className="text-sm font-mono text-muted-foreground">
									Good (8.5)
								</span>
							</div>
							<div className="flex flex-col items-center gap-2">
								<ScoreRing score={5.0} />
								<span className="text-sm font-mono text-muted-foreground">
									Warning (5.0)
								</span>
							</div>
							<div className="flex flex-col items-center gap-2">
								<ScoreRing score={2.1} />
								<span className="text-sm font-mono text-muted-foreground">
									Critical (2.1)
								</span>
							</div>
						</div>
					</div>

					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Custom Size
						</h3>
						<div className="flex flex-wrap items-center gap-8">
							<ScoreRing score={7.0} size={120} strokeWidth={3} />
							<ScoreRing score={7.0} size={240} strokeWidth={6} />
						</div>
					</div>

					<div>
						<h3 className="text-lg font-mono text-muted-foreground mb-3">
							Custom Max Score
						</h3>
						<div className="flex flex-wrap items-center gap-8">
							<ScoreRing score={85} maxScore={100} />
							<ScoreRing score={3.5} maxScore={5} />
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}
