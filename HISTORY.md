# History - DevRoast

## 2026-03-12 - Setup Inicial do Projeto

### O que foi feito

1. **Criação do projeto Next.js**
   - Next.js 16 com App Router
   - TypeScript habilitado
   - Tailwind CSS v4 configurado
   - ESLint configurado
   - Diretório `src/` para código

2. **Instalação e configuração do Biome**
   - Biome instalado como ferramenta de linting e formatting
   - Configuração inicial em `biome.json`
   - Configurado para usar as regras recomendadas

3. **Limpeza do projeto**
   - `src/app/page.tsx` deixado em branco (retorna `null`)
   - `src/app/globals.css` minimalizado (apenas import do Tailwind)

4. **Scripts adicionados ao package.json**
   - `lint:biome` - executa biome lint
   - `format` - executa biome format --write

### Comandos úteis

```bash
npm run dev        # Iniciar servidor de desenvolvimento
npm run build      # Build de produção
npm run lint       # ESLint
npm run lint:biome # Biome lint
npm run format     # Biome format
```

### Estado atual

- Projeto Next.js vazio pronto para desenvolvimento
- Biome configurado e funcionando
- Nenhuma funcionalidade implementada ainda
