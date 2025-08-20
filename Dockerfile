# Multi-stage build for the entire permit-manager project
FROM node:20-bookworm-slim as deps

# Install dependencies for native modules
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./
COPY apps/api/package.json ./apps/api/
COPY apps/web/package.json ./apps/web/

# Install dependencies
RUN npm ci --include-workspace-root

# Generate Prisma client
WORKDIR /app/apps/api
RUN npx prisma generate

FROM node:20-bookworm-slim as build

WORKDIR /app

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/api/node_modules ./apps/api/node_modules
COPY --from=deps /app/apps/web/node_modules ./apps/web/node_modules

# Copy source code
COPY . .

# Build the API
WORKDIR /app/apps/api
RUN npm run build

# Build the web application
WORKDIR /app/apps/web
RUN npm run build

FROM node:20-bookworm-slim as runtime

# Install runtime dependencies
RUN apt-get update && apt-get install -y \
    openssl \
    curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy built applications
COPY --from=build /app/apps/api/dist ./api/dist
COPY --from=build /app/apps/api/package.json ./api/package.json
COPY --from=build /app/apps/web/dist ./web/dist

# Copy Prisma schema and generated client
COPY --from=build /app/apps/api/prisma ./api/prisma
COPY --from=deps /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=deps /app/node_modules/@prisma ./node_modules/@prisma

# Copy production dependencies
COPY --from=deps /app/node_modules ./node_modules

# Create data directory
RUN mkdir -p /data

# Set environment variables
ENV NODE_ENV=production
ENV FILE_ROOT=/data
ENV PORT=8080

# Expose ports
EXPOSE 8080 3000

# Create startup script
RUN echo '#!/bin/bash\n\
echo "Starting Permit Manager..."\n\
echo "API: http://localhost:8080"\n\
echo "Web: http://localhost:3000"\n\
\n\
# Start API in background\n\
cd /app/api && node dist/main.js &\n\
API_PID=$!\n\
\n\
# Start web server in background\n\
cd /app/web && npx serve -s dist -l 3000 &\n\
WEB_PID=$!\n\
\n\
# Wait for both processes\n\
wait $API_PID $WEB_PID\n\
' > /app/start.sh && chmod +x /app/start.sh

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:8080/health && curl -f http://localhost:3000/ || exit 1

# Start the application
CMD ["/app/start.sh"]
