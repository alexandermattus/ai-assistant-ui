# AI Assistant (دستیار هوشمند)

A local-first AI chat application built with a modern monorepo architecture, featuring both Desktop (Electron) and Web (Next.js) applications.

## 🏗️ Architecture

This project uses a **pnpm + Turborepo** monorepo structure with the following applications and packages:

### Applications

- **`apps/web`** - Next.js 14 web application with App Router
- **`apps/desktop`** - Electron + Vite + React desktop application

### Shared Packages

- **`packages/shared`** - Shared business logic, stores (Zustand), types, utilities, permissions, and analytics
- **`packages/ui`** - Shared UI components built with Tailwind CSS and shadcn/ui principles
- **`packages/i18n`** - Internationalization with react-i18next (Persian RTL default, English)

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### Installation

```bash
# Install dependencies
pnpm install
```

### Development

```bash
# Run all apps in development mode
pnpm dev

# Run only the web app
pnpm dev:web

# Run only the desktop app
pnpm dev:desktop
```

### Building

```bash
# Build all packages and apps
pnpm build

# Type check all packages
pnpm type-check

# Lint all packages
pnpm lint
```

## 🎨 Design System

The project includes a comprehensive design system with CSS variables for theming:

### Themes

- **Mono** (Default) - Ollama-inspired minimalist theme
- **Dark** - Linear-inspired dark theme
- **Light** - Vercel-inspired light theme with blue accents

### CSS Variables

All themes use CSS custom properties for consistent styling:

```css
--bg-primary, --bg-secondary, --bg-tertiary, --bg-quaternary
--fg-primary, --fg-secondary, --fg-tertiary, --fg-placeholder
--border-subtle, --border-default, --border-strong
--interactive-default, --interactive-hover, --interactive-active
--success-fg, --warning-fg, --error-fg, --info-fg
```

## 🌐 Internationalization

The app supports Persian (RTL) and English (LTR) with full bidirectional text support:

- **Persian (فارسی)** - Default language, RTL layout
- **English** - Secondary language, LTR layout

Translations are managed in `packages/i18n/src/locales/`.

## 🧩 Key Features

### State Management

- **Zustand** with persist middleware for UI state (theme, locale, sidebar)
- Type-safe stores with TypeScript

### UI Components

Reusable components following shadcn/ui patterns:
- Button (variants: default, outline, ghost)
- Input
- Card (with Header, Title, Content)

### Permission System

Component-based permission control:
```tsx
<ProtectedElement permission="chat:create">
  <Button>New Chat</Button>
</ProtectedElement>
```

### Analytics

Built-in analytics tracking with TrackedButton component:
```tsx
<TrackedButton trackId="submit-chat" trackAction="click">
  Send
</TrackedButton>
```

## 📁 Project Structure

```
ai-assistant-ui/
├── apps/
│   ├── desktop/          # Electron + Vite + React
│   └── web/              # Next.js 14 App Router
├── packages/
│   ├── shared/           # Shared logic and stores
│   ├── ui/               # UI components
│   └── i18n/             # Translations
├── package.json          # Root workspace
├── pnpm-workspace.yaml   # Workspace definition
├── turbo.json            # Turborepo config
└── tsconfig.base.json    # Base TypeScript config
```

## 🛠️ Tech Stack

- **Monorepo:** pnpm 8 + Turborepo 1
- **Desktop:** Electron 29+ + Vite 5 + React 18
- **Web:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS 3.4+
- **State:** Zustand with persist middleware
- **Language:** TypeScript (strict mode)
- **i18n:** react-i18next

## 📝 Scripts

```json
{
  "dev": "turbo dev",
  "dev:web": "turbo dev --filter=@ai-assistant/web",
  "dev:desktop": "turbo dev --filter=@ai-assistant/desktop",
  "build": "turbo build",
  "lint": "turbo lint",
  "type-check": "turbo type-check",
  "clean": "turbo clean && rm -rf node_modules"
}
```

## 🤝 Contributing

This is a monorepo project. When making changes:

1. Make sure to run `pnpm type-check` before committing
2. Run `pnpm build` to ensure all packages build successfully
3. Test both web and desktop apps when making shared package changes

## 📄 License

MIT
