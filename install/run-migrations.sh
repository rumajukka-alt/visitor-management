#!/usr/bin/env bash

set -euo pipefail

if [[ "${EUID}" -ne 0 ]]; then
    echo "Run migrations as root so the protected service environment can be read." >&2
    exit 1
fi

ENV_FILE="/etc/visitor-management/visitor-management.env"
APP_HOME="/opt/visitor-management"

if [[ ! -r "${ENV_FILE}" ]]; then
    echo "Database environment file is missing or unreadable: ${ENV_FILE}" >&2
    exit 1
fi

if [[ ! -x "${APP_HOME}/venv/bin/alembic" ]]; then
    echo "Alembic is not installed. Run install/install-debian13.sh first." >&2
    exit 1
fi

set -a
# The environment file is maintained by IT and contains shell-compatible KEY=value entries.
. "${ENV_FILE}"
set +a

: "${DB_HOST:?DB_HOST is required}"
: "${DB_PORT:?DB_PORT is required}"
: "${DB_NAME:?DB_NAME is required}"
: "${DB_USER:?DB_USER is required}"
: "${DB_PASSWORD:?DB_PASSWORD is required}"

cd "${APP_HOME}"
exec runuser -u visitor -- env \
    DB_HOST="${DB_HOST}" \
    DB_PORT="${DB_PORT}" \
    DB_NAME="${DB_NAME}" \
    DB_USER="${DB_USER}" \
    DB_PASSWORD="${DB_PASSWORD}" \
    "${APP_HOME}/venv/bin/alembic" upgrade head
