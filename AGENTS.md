# DevRoast - Padrões do Projeto

## Stack
- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4 com `@theme`
- Server Components por padrão, Client Components apenas quando necessário
- shiki para syntax highlighting (tema vesper)

## Variáveis de Cores
Todas no `@theme` do `src/app/globals.css`. Usar classes Tailwind (ex: `bg-background`, `text-text-primary`).

## Componentes UI
Local: `src/components/ui/`
- Pattern: composition (CardRoot + CardTitle + CardDescription)
- Usar `tailwind-variants` (tv) para variantes
- Props nativas estendidas com `...props`
- Named exports apenas

## Estrutura de Arquivos
```
src/
├── app/
│   ├── layout.tsx    # Layout raiz com Navbar
│   ├── page.tsx      # Home
│   ├── globals.css   # Tailwind @theme
│   └── components/   # Página de componentes
└── components/ui/    # Componentes reutilizáveis
```

## Scripts
- `npm run dev` - desenvolvimento
- `npm run build` - build produção
- `npm run lint` - ESLint
