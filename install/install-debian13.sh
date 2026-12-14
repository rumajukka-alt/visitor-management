#!/usr/bin/env bash

set -euo pipefail

if [[ "${EUID}" -ne 0 ]]; then
    echo "Run this installer as root: sudo bash install/install-debian13.sh" >&2
    exit 1
fi

PACKAGE_ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)"
APP_HOME="/opt/visitor-management"

for command in python3; do
    if ! command -v "${command}" >/dev/null 2>&1; then
        echo "Missing prerequisite: ${command}. Install python3 and python3-venv first." >&2
        exit 1
    fi
done

if ! python3 -m venv --help >/dev/null 2>&1; then
    echo "Python venv support is missing. Install the python3-venv package." >&2
    exit 1
fi

for path in \
    "${PACKAGE_ROOT}/backend" \
    "${PACKAGE_ROOT}/packages" \
    "${PACKAGE_ROOT}/database/alembic" \
    "${PACKAGE_ROOT}/database/schema" \
    "${PACKAGE_ROOT}/apps/visitor-kiosk/dist" \
    "${PACKAGE_ROOT}/apps/host-portal/dist"; do
    if [[ ! -d "${path}" ]]; then
        echo "Required package content is missing: ${path}" >&2
        exit 1
    fi
done

getent group visitor >/dev/null || groupadd --system visitor
id visitor >/dev/null 2>&1 || \
    useradd --system --gid visitor --home-dir "${APP_HOME}" \
        --no-create-home --shell /usr/sbin/nologin visitor

install -d -o root -g visitor -m 0750 "${APP_HOME}"
install -d -o root -g visitor -m 0750 "${APP_HOME}/backend"
install -d -o root -g visitor -m 0750 "${APP_HOME}/packages"
install -d -o root -g visitor -m 0750 "${APP_HOME}/database"
install -d -o root -g visitor -m 0750 "${APP_HOME}/database/alembic"
install -d -o root -g visitor -m 0750 "${APP_HOME}/database/schema"
install -d -o root -g visitor -m 0750 "${APP_HOME}/infrastructure/nginx"
install -d -o root -g visitor -m 0750 "${APP_HOME}/install"

cp -a "${PACKAGE_ROOT}/backend/." "${APP_HOME}/backend/"
cp -a "${PACKAGE_ROOT}/packages/." "${APP_HOME}/packages/"
cp -a "${PACKAGE_ROOT}/database/alembic/." "${APP_HOME}/database/alembic/"
cp -a "${PACKAGE_ROOT}/database/schema/." "${APP_HOME}/database/schema/"
cp -a "${PACKAGE_ROOT}/alembic.ini" "${APP_HOME}/alembic.ini"
cp -a "${PACKAGE_ROOT}/requirements.txt" "${APP_HOME}/requirements.txt"
cp -a "${PACKAGE_ROOT}/infrastructure/nginx/." \
    "${APP_HOME}/infrastructure/nginx/"
cp -a "${PACKAGE_ROOT}/install/." "${APP_HOME}/install/"
chown -R root:visitor "${APP_HOME}"

python3 -m venv "${APP_HOME}/venv"
"${APP_HOME}/venv/bin/pip" install -r "${APP_HOME}/requirements.txt"

install -d -o root -g visitor -m 0750 /etc/visitor-management
if [[ ! -e /etc/visitor-management/visitor-management.env ]]; then
    install -o root -g visitor -m 0640 \
        "${PACKAGE_ROOT}/install/visitor-management.env.example" \
        /etc/visitor-management/visitor-management.env
fi

install -d -o root -g root -m 0755 /var/www/visitor-kiosk
install -d -o root -g root -m 0755 /var/www/host-portal
cp -a "${PACKAGE_ROOT}/apps/visitor-kiosk/dist/." /var/www/visitor-kiosk/
cp -a "${PACKAGE_ROOT}/apps/host-portal/dist/." /var/www/host-portal/
chmod -R a+rX /var/www/visitor-kiosk /var/www/host-portal

install -o root -g root -m 0644 \
    "${PACKAGE_ROOT}/install/visitor-management.service" \
    /etc/systemd/system/visitor-management.service
systemctl daemon-reload

cat <<'EOF'
Application files and systemd service installed.
Next:
  1. Configure /etc/visitor-management/visitor-management.env
  2. Run: sudo bash /opt/visitor-management/install/run-migrations.sh
  3. Configure DNS/TLS and install the Nginx sites
  4. Start: sudo systemctl enable --now visitor-management
EOF
