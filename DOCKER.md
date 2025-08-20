# Docker Setup for Permit Manager

This document explains how to build and run the Permit Manager application using Docker.

## 🚀 Quick Start

### Option 1: Automated Build and Docker (Recommended)

```bash
# Make sure you're in the project root
cd /path/to/permit-manager

# Run the automated build script
./build-and-docker.sh

# Start the application with database

```

### Option 2: Manual Build and Docker

```bash
# 1. Build the applications locally
npm run build

# 2. Generate Prisma client
cd apps/api && npx prisma generate && cd ../..

# 3. Build Docker image
docker build -t permit-manager .

# 4. Run with docker-compose
docker-compose up
```

## 🐳 Docker Commands

### Build the Image

```bash
# Build with default tag
docker build -t permit-manager .

# Build with specific tag
docker build -t permit-manager:v1.0.0 .

# Build without cache (force rebuild)
docker build --no-cache -t permit-manager .
```

### Run the Container

```bash
# Run with port mapping
docker run -p 8080:8080 -p 3000:3000 permit-manager

# Run with environment variables
docker run -p 8080:8080 -p 3000:3000 \
  -e DATABASE_URL="postgresql://user:pass@host:5432/db" \
  -e JWT_SECRET="your-secret" \
  permit-manager

# Run in detached mode
docker run -d -p 8080:8080 -p 3000:3000 --name permit-manager permit-manager
```

### Docker Compose

```bash
# Start all services
docker-compose up

# Start in detached mode
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

## 🔧 Configuration

### Environment Variables

The application supports the following environment variables:

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | `production` | Node.js environment |
| `DATABASE_URL` | `postgresql://postgres:postgres@postgres:5432/permit_db?schema=public` | PostgreSQL connection string |
| `JWT_SECRET` | `6d8a59d8dc04d081a2cdd2c21611d13c4f5da13441c452756e38a20e5c7ae26b` | JWT signing secret |
| `FILE_ROOT` | `/data` | File storage directory |
| `PORT` | `8080` | API server port |
| `SMTP_HOST` | `smtp.gmail.com` | SMTP server host |
| `SMTP_PORT` | `587` | SMTP server port |
| `SMTP_USER` | - | SMTP username |
| `SMTP_PASS` | - | SMTP password |
| `SMTP_FROM` | - | SMTP from address |

### Ports

- **8080**: API server
- **3000**: Web application
- **5432**: PostgreSQL database

## 📁 File Structure

```
permit-manager/
├── Dockerfile                 # Main Dockerfile
├── docker-compose.yml         # Docker Compose configuration
├── .dockerignore             # Docker build context exclusions
├── build-and-docker.sh       # Automated build script
├── apps/
│   ├── api/
│   │   ├── dist/             # Built API (copied to Docker)
│   │   └── prisma/           # Prisma schema and migrations
│   └── web/
│       └── dist/             # Built web app (copied to Docker)
└── node_modules/             # Dependencies (installed in Docker)
```

## 🏗️ Build Process

The Dockerfile uses a multi-stage build approach:

1. **Dependencies Stage**: Installs npm packages and generates Prisma client
2. **Runtime Stage**: Copies pre-built applications and sets up the runtime environment

### Why Pre-built?

- **Faster builds**: No compilation in Docker
- **Consistent builds**: Uses locally tested build process
- **Smaller images**: No build tools in final image
- **Better caching**: Dependencies are cached separately

## 🚨 Troubleshooting

### Build Issues

```bash
# Clean Docker cache
docker system prune -a

# Rebuild without cache
docker build --no-cache -t permit-manager .

# Check Docker logs
docker logs <container-id>
```

### Runtime Issues

```bash
# Check container status
docker ps -a

# View container logs
docker logs <container-id>

# Access container shell
docker exec -it <container-id> /bin/bash

# Check health status
docker inspect <container-id> | grep Health -A 10
```

### Database Issues

```bash
# Check PostgreSQL logs
docker-compose logs postgres

# Access PostgreSQL
docker-compose exec postgres psql -U postgres -d permit_db

# Reset database
docker-compose down -v
docker-compose up
```

## 🔄 Development Workflow

1. **Make changes** to source code
2. **Build locally** with `npm run build`
3. **Rebuild Docker** with `./build-and-docker.sh`
4. **Test** with `docker-compose up`
5. **Iterate** as needed

## 📝 Notes

- The Docker image expects pre-built applications in `apps/*/dist/`
- Always run `npm run build` before building Docker image
- The Prisma client is generated during Docker build
- Health checks are configured for both API and web services
- Data persistence is handled through Docker volumes

## 🆘 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Verify all prerequisites are met
3. Check Docker and Docker Compose versions
4. Review the application logs
5. Ensure the local build works before Docker
