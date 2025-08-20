FROM node:20-bookworm-slim as build
WORKDIR /app
COPY package.json package-lock.json* ../../package.json ../../package-lock.json* /app/
RUN npm ci --include-workspace-root
WORKDIR /app/apps/web
COPY . .
RUN npm run build

FROM caddy:2
COPY --from=build /app/apps/web/dist /srv
# Not used if running under the top-level Caddy; this image is still handy for standalone previews.
