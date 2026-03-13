# Padrões de Componentes UI

Este documento define os padrões para criação de componentes UI no projeto.

## Estrutura de Arquivos

```
src/components/ui/
├── AGENTS.md           # Este arquivo
├── button.tsx          # Componente
└── index.ts           # Barrel exports
```

## Padrões por Tipo de Componente

### Componente Simples (atomic)

Use `tailwind-variants` (tv) para criar variantes:

```tsx
import { type ButtonHTMLAttributes } from "react";
import { tv, type VariantProps } from "tailwind-variants";

const buttonTv = tv({
  base: ["classes base compartilhadas"],
  variants: {
    variant: {
      primary: "classes para variant primary",
      secondary: "classes para variant secondary",
    },
    size: {
      sm: "classes para size small",
      md: "classes para size medium",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonTv> {}

function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={buttonTv({ variant, size, className })}
      {...props}
    />
  );
}

Button.displayName = "Button";

export { Button, buttonTv };
```

### Regras

1. **Named exports** - Nunca use default exports
2. **Props nativas** - Estenda os atributos HTML nativos (ex: `ButtonHTMLAttributes<HTMLButtonElement>`)
3. **React 19** - Use `ref` como prop direta, não use `forwardRef`
4. **tailwind-variants** - Use `tv()` para variants, passe `className` diretamente
5. **Sem twMerge/clsx** - O tv faz o merge automaticamente com `className`
6. **displayName** - Sempre defina para componentes funcionais
7. **Barrel exports** - Use `index.ts` para exports organizados

### Propriedades Obrigatórias

- `className` - Permitir sobrescrever estilos
- `variant` - Controlar aparência
- `size` - Controlar tamanho
- `...props` - Repassar props nativas (onClick, disabled, etc)

### Nomenclatura

- Nome do arquivo: `kebab-case.tsx`
- Componente: `PascalCase`
- TV variant: `camelCase` com sufixo `Tv`
- Props interface: `ComponentNameProps`

### Cores do Theme

Sempre use as variáveis do theme definidas em `src/app/globals.css`:

```
bg-primary, text-primary-foreground
bg-secondary, text-secondary-foreground
bg-muted, text-muted-foreground
bg-destructive, text-destructive-foreground
border-border
text-foreground
bg-card, text-card-foreground
```

## Criando Novo Componente

1. Criar arquivo em `src/components/ui/component.tsx`
2. Definir `tv()` com base, variants e sizes
3. Criar interface estendendo atributos nativos
4. Implementar componente funcional
5. Adicionar export em `src/components/ui/index.ts`

### Exemplo de Uso

```tsx
import { Button } from "@/components/ui";

// Variantes disponíveis
<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="link">Link</Button>

// Tamanhos
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon">Icon</Button>

// Personalizado
<Button className="w-full" variant="outline" size="sm">
  Custom
</Button>
```
