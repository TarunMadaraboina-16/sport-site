# Sport Site
Sports team and player management platform.

## Getting Started

1. Clone and configure:
   ```bash
   git clone https://github.com/levelupsports/sports-site.git
   cd sport-site
   cp .env.example .env
   ```

2. Add your database URL to `.env`:
   ```bash
   DATABASE_URL=your-database-url-here
   ```

3. Start development server:
   ```bash
   # Install dependencies
   bun install

   # Push database schema
   bun run db:push

   # Start development
   bun run dev
   ```

## Tech Stack

- Next.js 15 with App Router
- TypeScript
- Drizzle ORM with PostgreSQL
- Better Auth for authentication
- Tailwind CSS
- Base UI components

## Scripts

```bash
bun run dev          # Start development server
bun run build        # Create production build
bun run lint         # Run ESLint
bun run db:push      # Push database schema
bun run db:studio    # Open Drizzle Studio
```

## License

All rights reserved.