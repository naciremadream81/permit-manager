# Multi-stage build for the API
FROM node:20-bookworm-slim as deps

# Install dependencies for native modules
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy package files from API directory
COPY package.json ./
COPY package-lock.json* ./

# Install dependencies
RUN npm ci

# Generate Prisma client
RUN npx prisma generate

FROM node:20-bookworm-slim as build

WORKDIR /app

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=deps /app/node_modules/@prisma ./node_modules/@prisma

# Copy source code
COPY . .

# Build the API
RUN npm run build

FROM node:20-bookworm-slim as runtime

# Install runtime dependencies
RUN apt-get update && apt-get install -y \
    openssl \
    curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy built application
COPY --from=build /app/dist ./dist
COPY --from=build /app/package.json ./package.json

# Copy Prisma schema and generated client
COPY --from=build /app/prisma ./prisma
COPY --from=deps /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=deps /app/node_modules/@prisma ./node_modules/@prisma

# Copy production dependencies
COPY --from=deps /app/node_modules ./node_modules

# Create data directory
RUN mkdir -p /data

# Set environment variables
ENV NODE_ENV=production
ENV FILE_ROOT=/data

# Expose port
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8080/health || exit 1

# Start the application
CMD ["node", "dist/main.js"]
