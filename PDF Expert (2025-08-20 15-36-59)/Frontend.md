# Frontend (React 19 + MUI) – Notes

## Stack
React 19, React Router 7, TanStack Query v5, MUI + X DataGrid, react-pdf.

## Env
- VITE_API_BASE_URL=/api (Caddy/NGINX proxy to API)
- Cookie-based auth from /auth/login

## Structure
- src/lib: api client (zod-validated), queryClient, theme, types
- src/components: AppShell, PdfPreview, SignaturePad
- src/routes: Login, Dashboard, Packages, PackageDetail, AdminChecklists, PdfMapper

## Performance
- Query staleTime 60s; DataGrid virtualization; PDF preview lazy tab (optional).

## Testing
- Vitest + RTL; add MSW to mock /api for interaction tests.

## Roadmap
- Upload UI for PDF templates & mapping
- Attachments uploader with progress
- Role-based route guards for /admin/*
- Calendar dashboard

# run from repo root
chmod +x update_frontend.sh
./update_frontend.sh
# optional:
#   QUIET=1 ./update_frontend.sh
#   NO_INSTALL=1 ./update_frontend.sh   # skip npm ci (CI will run it)

# Update frontend (now working!)
./update_frontend.sh

# Build entire project
npm run build

# Build individual components
npm -w apps/api run build    # API only
npm -w apps/web run build    # Web only

# Development
npm run dev                  # Both API and web
cd apps/web && npm run dev   # Web only (port 5173)
cd apps/api && npm run dev   # API only (port 8080)

# Database operations
npm run seed                 # Seed database
npm -w apps/api run prisma:gen  # Generate Prisma client


cd apps/web
npm run dev         # dev server at http://localhost:5173
# with your API on :8080, try:
#  - /login (admin@local / admin123!)
#  - /packages (list)
#  - /packages/:id (detail)