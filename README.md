# Acesse-me - Interface Social

Interface React construída a partir do design do Figma, com estrutura componentizada e preparada para integração com backend.

## 🚀 Tecnologias

- **React 18** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Vite** - Build tool e dev server

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── ui/              # Componentes base reutilizáveis
│   │   ├── Avatar.tsx
│   │   ├── AvatarVerifiedIcon.tsx
│   │   ├── Badge.tsx
│   │   ├── Button.tsx
│   │   └── Divider.tsx
│   ├── icons/           # Componentes de ícones
│   │   └── index.tsx
│   ├── feed/            # Componentes do feed principal
│   │   ├── InputFeed.tsx
│   │   ├── CategoryBadges.tsx
│   │   ├── SuggestionCard.tsx
│   │   ├── SuggestionsList.tsx
│   │   └── PostCard.tsx
│   ├── sidebar/         # Componentes da sidebar direita
│   │   ├── ArticleCard.tsx
│   │   └── RightSidebar.tsx
│   └── layout/          # Componentes de layout
│       ├── Sidebar.tsx
│       ├── MainFeed.tsx
│       └── AIButton.tsx
├── types/               # Definições TypeScript
│   └── index.ts
├── utils/               # Utilitários e helpers
│   └── api.ts           # Cliente API preparado para backend
├── App.tsx              # Componente principal
└── main.tsx             # Entry point
```

## 🎨 Componentes Principais

### Componentes Base (UI)
- **Avatar** - Exibe foto de perfil do usuário
- **Button** - Botão reutilizável com variantes
- **Badge** - Badge para categorias/tags
- **Divider** - Separador visual
- **AvatarVerifiedIcon** - Ícone de verificação

### Componentes de Feed
- **InputFeed** - Campo de input para criar posts
- **CategoryBadges** - Lista de categorias clicáveis
- **PostCard** - Card de post com ações (like, comentar, compartilhar)
- **SuggestionCard** - Card de sugestão de usuário
- **SuggestionsList** - Lista de sugestões de usuários

### Componentes de Layout
- **Sidebar** - Barra lateral esquerda com navegação
- **MainFeed** - Feed principal centralizado
- **RightSidebar** - Sidebar direita com artigos recomendados
- **AIButton** - Botão flutuante de IA

## 🔌 Integração com Backend

O projeto está preparado para integração com backend através do arquivo `src/utils/api.ts`:

1. Configure a variável de ambiente `VITE_API_BASE_URL` no arquivo `.env`
2. Os endpoints estão definidos em `api.ts` e prontos para uso
3. Os handlers no `App.tsx` estão preparados para receber dados da API

### Exemplo de uso:

```typescript
import { postsApi } from './utils/api';

// Buscar posts
const response = await postsApi.getAll();
if (!response.error) {
  setPosts(response.data);
}

// Curtir post
await postsApi.like(postId);
```

## 🛠️ Scripts

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Storybook
npm run storybook
```

## 📝 Próximos Passos

1. **Backend Integration**
   - Substituir dados mock por chamadas de API reais
   - Implementar autenticação
   - Adicionar tratamento de erros

2. **Funcionalidades**
   - Sistema de comentários
   - Upload de imagens
   - Notificações em tempo real
   - Busca e filtros

3. **Melhorias**
   - Testes unitários
   - Otimização de performance
   - Acessibilidade (a11y)
   - Responsividade mobile

## 🎯 Design System

O projeto utiliza as cores e estilos definidos no design do Figma:

- **Primary**: `#8a38f5` (Roxo principal)
- **Gray Scale**: 0, 30, 40, 60, 80
- **Success**: `#22C55E`
- **Font**: Plus Jakarta Sans

## 📄 Licença

Este projeto é privado.

