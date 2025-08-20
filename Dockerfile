# Multi-stage build for the permit-manager project
FROM node:20-bookworm-slim AS deps

# Install dependencies for native modules
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy package files for better layer caching
COPY package*.json ./
COPY apps/api/package*.json ./apps/api/
COPY apps/web/package*.json ./apps/web/

# Install dependencies with better error handling and network resilience
RUN npm config set registry https://registry.npmjs.org/ && \
    npm ci --include-workspace-root --prefer-offline --no-audit --no-fund || \
    (npm cache clean --force && npm ci --include-workspace-root --prefer-offline --no-audit --no-fund)

# Copy Prisma schema before generating client
COPY apps/api/prisma ./apps/api/prisma

# Generate Prisma client
WORKDIR /app/apps/api
RUN npx prisma generate

FROM node:20-bookworm-slim AS runtime

# Install runtime dependencies
RUN apt-get update && apt-get install -y \
    openssl \
    curl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy dependencies from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=deps /app/node_modules/@prisma ./node_modules/@prisma

# Copy pre-built applications (assuming they're built locally)
COPY apps/api/dist ./api/dist
COPY apps/api/package.json ./api/package.json
COPY apps/web/dist ./web/dist

# Copy Prisma schema
COPY apps/api/prisma ./api/prisma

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
