# Full-Stack Workspace Template

A modern monorepo workspace template with Next.js frontend and Express backend.

## 🚀 Tech Stack

### Frontend (Client)

- **Framework:** Next.js 16 (App Router)
- **UI Components:** shadcn
- **Styling:** Tailwind CSS v4
- **Form Handling:** Zod validation
- **Icons:** Lucide React

### Backend (Server)

- **Runtime:** Bun
- **Framework:** Express 5
- **Database:** PostgreSQL (Neon)
- **ORM:** Prisma 7 with Neon adapter
- **Validation:** Zod

### Development Tools

- **Package Manager:** Bun workspaces
- **Code Formatting:** Prettier
- **Git Hooks:** Husky + lint-staged
- **Process Management:** Concurrently
- **Language:** TypeScript

## 📁 Project Structure

```
my-app/
├── packages/
│   ├── client/          # Next.js frontend
│   │   ├── app/         # App router pages
│   │   ├── components/  # UI components (shadcn/ui)
│   │   └── public/      # Static assets
│   └── server/          # Express backend
│       ├── controllers/ # Route controllers
│       ├── routes/      # API routes
│       ├── services/    # Business logic
│       ├── prisma/      # Database schema & migrations
│       └── utils/       # Utility functions
├── index.ts             # Concurrent dev server launcher
└── package.json         # Root workspace config
```

## 🛠️ Setup

### Prerequisites

- [Bun](https://bun.sh) v1.3.2 or higher
- PostgreSQL database (or Neon account)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/forhadreza43/workspace-template.git
   cd my-app
   ```

2. **Install dependencies:**
   ```bash
   bun install
   ```

3. **Configure environment variables:**
   
   Create `.env` file in `packages/server/`:
   ```env
   # Pooled connection for application runtime
   DATABASE_URL=postgresql://user:password@host-pooler.region.aws.neon.tech/db?sslmode=require
   
   # Direct connection for Prisma migrations
   DIRECT_URL=postgresql://user:password@host.region.aws.neon.tech/db?sslmode=require
   ```

4. **Run database migrations:**
   ```bash
   cd packages/server
   bunx prisma migrate dev
   ```

## 🚀 Development

### Run both client and server concurrently:
```bash
bun run dev
```

This starts:
- **Client:** http://localhost:3000
- **Server:** http://localhost:3001 (or your configured port)

### Run individually:

**Client only:**
```bash
cd packages/client
bun run dev
```

**Server only:**
```bash
cd packages/server
bun run dev
```

## 📝 Available Scripts

### Root workspace:
- `bun run dev` - Start both client and server
- `bun run format` - Format code with Prettier
- `bun run prepare` - Setup Husky git hooks

### Client (`packages/client`):
- `bun run dev` - Start Next.js dev server
- `bun run build` - Build for production
- `bun run start` - Start production server
- `bun run lint` - Run ESLint

### Server (`packages/server`):
- `bun run dev` - Start Express with hot reload
- `bun run start` - Start Express server

## 🗄️ Database

This template uses Prisma 7 with Neon PostgreSQL:

- **Schema:** `packages/server/prisma/schema.prisma`
- **Migrations:** `packages/server/prisma/migrations/`
- **Generated Client:** `packages/server/generated/prisma/`

### Common Prisma commands:
```bash
cd packages/server

# Create a migration
bunx prisma migrate dev --name migration_name

# Reset database
bunx prisma migrate reset

# Open Prisma Studio
bunx prisma studio

# Generate Prisma Client
bunx prisma generate
```

## 🎨 UI Components

This template includes pre-installed shadcn/ui components:
- Accordion, Avatar, Badge, Button
- Calendar, Card, Carousel, Checkbox
- Command, Dialog, Dropdown Menu
- Form, Input, Label, Popover
- Progress, Select, Separator, Sheet
- Table, Tabs, Textarea, Toast (Sonner)

### Add more components:

```bash
cd packages/client
bunx shadcn@latest add [component-name]
```

## 🔧 Code Quality

### Pre-commit hooks (via Husky + lint-staged):

- Automatically formats staged files with Prettier
- Configured in `.lintstagedrc`

### Prettier configuration:

```json
{
  "singleQuote": true,
  "semi": true,
  "trailingComma": "es5",
  "printWidth": 80,
  "tabWidth": 3
}
```

## 📦 Workspace Configuration

This monorepo uses Bun workspaces for dependency management:

- Shared dependencies in root `package.json`
- Package-specific dependencies in respective `package.json` files
- Single `bun.lock` for the entire workspace

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Prisma](https://www.prisma.io/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Bun](https://bun.sh/)
- [Neon](https://neon.tech/)
