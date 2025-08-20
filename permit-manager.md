# Permit Manager

A comprehensive permit management system built with modern web technologies.

## Database Setup

### Prisma Commands

```bash
# Generate Prisma client
npm -w apps/api run prisma:gen

# Run database migrations
npm -w apps/api run migrate

# Seed the database with initial data
npm run seed
# or
npm run db:seed

# Reset and reseed database
npm run db:reset
```

### Database Seeding

The system includes a comprehensive seed script that populates the database with:

- **Admin User**: `admin@local` / `admin123!`
- **67 Florida Counties**: Complete list of Florida counties
- **7 Permit Types**: Building, Electrical, Plumbing, Mechanical, Roofing, Mobile Home, Modular Home
- **Sample Checklists**: Example checklists for Duval and Miami-Dade counties

#### Seed Script Features

- **Idempotent**: Can be run multiple times safely
- **Upsert Operations**: Updates existing data instead of failing on duplicates
- **Comprehensive Logging**: Clear feedback on what's being created
- **Error Handling**: Graceful failure with detailed error messages
- **Environment Aware**: Automatically loads environment variables from root directory

#### Running the Seed Script

```bash
# From root directory
npm run seed
npm run db:seed

# From apps/api directory
npm run seed

# Using Prisma directly
npx prisma db seed --schema apps/api/prisma/schema.prisma
```

## Development Workflow

1. **Setup Database**: Run migrations to create schema
2. **Seed Data**: Populate with initial data using seed script
3. **Development**: Use the seeded data for testing and development
4. **Reset**: Use `npm run db:reset` to start fresh when needed

## Troubleshooting

### Common Issues

- **TypeScript Errors**: Ensure `@types/bcryptjs` is installed
- **Environment Variables**: Seed script automatically loads from root `.env` file
- **Duplicate Data**: Seed script handles duplicates gracefully using upsert operations
- **Database Connection**: Verify `DATABASE_URL` in `.env` file is correct

### Reset Database

If you need to start completely fresh:

```bash
# Reset database and regenerate client
npx prisma migrate reset --schema apps/api/prisma/schema.prisma

# Reseed with initial data
npm run seed

# Full project build
npm run build

# API only build
npm -w apps/api run build

# Web only build
npm -w apps/web run build

# Database operations
npm run seed
npm -w apps/api run prisma:gen
npm -w apps/api run migrate

# Development
npm run dev
