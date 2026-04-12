---
name: Arquitetura do projeto Frete Facil App
description: Estrutura de pastas, padrões arquiteturais e decisões SOLID aplicadas ao projeto
type: project
---

Projeto React Native + Expo + TypeScript com Expo Router (file-based routing).

Estrutura de pastas consolidada após refatoração SOLID:

```
src/
  app/                    ← rotas Expo Router (não mover nada daqui para fora)
    _layout.tsx
    index.tsx
    @types/
    (Auth)/
    (Tabs)/
  assets/
    img/
  components/             ← componentes UI globais reutilizáveis
    Loading/
    ProgressBar/
  context/                ← estado global via Context API
    AuthContext.tsx
    index.ts
  hooks/                  ← lógica reutilizável (prefixo use)
    useFontsLoader.ts
    index.ts
  services/               ← integrações externas e infraestrutura
    storage/
      AuthStorageService.ts
    index.ts
  shared/                 ← recursos globais (tema, constantes)
    theme.ts
```

**Why:** Separação SOLID aplicada — SRP (fontes, storage e estado isolados), DIP (AuthContext depende de IAuthStorageService, não de AsyncStorage diretamente).

**How to apply:** Novos serviços de storage/API vão em `src/services/`. Hooks de lógica reutilizável em `src/hooks/`. Componentes visuais globais em `src/components/`. Nunca colocar componentes globais dentro de `src/app/`.
