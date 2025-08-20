#!/usr/bin/env bash
set -e
TS=$(date +%F_%H%M%S)
mkdir -p /backups
pg_dump --dbname="$DATABASE_URL" > "/backups/permit_${TS}.sql"
tar -czf "/backups/data_${TS}.tgz" -C / srv/permit-data
echo "Backup complete in /backups"
