#!/bin/bash

# --------------------------------
# Visitor Management System
# Version 0.1.6
# File: install-nginx.sh
# Copyright: BigJ @2026
# --------------------------------

set -e

echo "Installing Nginx configuration..."

sudo mkdir -p /etc/nginx/sites-available
sudo mkdir -p /etc/nginx/sites-enabled

sudo cp /opt/visitor-management/infrastructure/nginx/visitor-management.conf \
    /etc/nginx/sites-available/visitor-management.conf

sudo cp /opt/visitor-management/infrastructure/nginx/host-portal.conf \
    /etc/nginx/sites-available/host-portal.conf

sudo ln -sf \
    /etc/nginx/sites-available/visitor-management.conf \
    /etc/nginx/sites-enabled/visitor-management.conf

sudo ln -sf \
    /etc/nginx/sites-available/host-portal.conf \
    /etc/nginx/sites-enabled/host-portal.conf

echo "Testing Nginx configuration..."

sudo nginx -t

echo "Reloading Nginx..."

sudo systemctl reload nginx

echo
echo "Nginx installation complete."
echo
echo "Verify:"
echo "  https://visitor.company.fi"
echo "  https://host.company.fi"