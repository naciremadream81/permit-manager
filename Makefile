.PHONY: help build build-api build-web run run-api run-web stop clean logs shell test

# Default target
help:
	@echo "Permit Manager Docker Commands:"
	@echo ""
	@echo "Building:"
	@echo "  build        - Build all Docker images"
	@echo "  build-api    - Build only the API image"
	@echo "  build-web    - Build only the web image"
	@echo ""
	@echo "Running:"
	@echo "  run          - Run the full application (API + Web + DB)"
	@echo "  run-api      - Run only the API service"
	@echo "  run-web      - Run only the web service"
	@echo ""
	@echo "Management:"
	@echo "  stop         - Stop all services"
	@echo "  clean        - Remove all containers, images, and volumes"
	@echo "  logs         - Show logs for all services"
	@echo "  shell        - Open shell in the main container"
	@echo ""
	@echo "Development:"
	@echo "  dev          - Run in development mode"
	@echo "  test         - Run tests"

# Build all images
build:
	@echo "Building all Docker images..."
	docker-compose build

# Build only API
build-api:
	@echo "Building API image..."
	docker-compose build api

# Build only web
build-web:
	@echo "Building web image..."
	docker-compose build web

# Run the full application
run:
	@echo "Starting Permit Manager..."
	docker-compose up -d
	@echo "Application is starting..."
	@echo "API: http://localhost:8080"
	@echo "Web: http://localhost:3000"
	@echo "Database: localhost:5432"
	@echo ""
	@echo "Use 'make logs' to view logs"
	@echo "Use 'make stop' to stop services"

# Run only API
run-api:
	@echo "Starting API service..."
	docker-compose up -d api postgres
	@echo "API: http://localhost:8080"
	@echo "Database: localhost:5432"

# Run only web
run-web:
	@echo "Starting web service..."
	docker-compose up -d web
	@echo "Web: http://localhost:3000"

# Stop all services
stop:
	@echo "Stopping all services..."
	docker-compose down

# Clean everything
clean:
	@echo "Cleaning up Docker resources..."
	docker-compose down -v --rmi all --remove-orphans
	docker system prune -f

# Show logs
logs:
	docker-compose logs -f

# Open shell in container
shell:
	docker-compose exec permit-manager /bin/bash

# Development mode
dev:
	@echo "Starting development environment..."
	docker-compose -f docker-compose.dev.yml up -d

# Run tests
test:
	@echo "Running tests..."
	docker-compose exec permit-manager npm test

# Health check
health:
	@echo "Checking service health..."
	@curl -f http://localhost:8080/health && echo "API: OK" || echo "API: FAILED"
	@curl -f http://localhost:3000/ && echo "Web: OK" || echo "Web: FAILED"

# Database operations
db-reset:
	@echo "Resetting database..."
	docker-compose exec permit-manager npm run db:reset

db-seed:
	@echo "Seeding database..."
	docker-compose exec permit-manager npm run db:seed

# Production deployment
deploy:
	@echo "Deploying to production..."
	docker-compose -f docker-compose.prod.yml up -d

# Backup
backup:
	@echo "Creating backup..."
	docker-compose exec postgres pg_dump -U postgres permit_db > backup_$(date +%Y%m%d_%H%M%S).sql
