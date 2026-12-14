<!--
--------------------------------
Visitor Management System
Version 0.1.7
File: enable.md
Copyright: BigJ @2026
--------------------------------
-->

sudo cp install/visitor-management.service /etc/systemd/system/

sudo systemctl daemon-reload

sudo systemctl enable visitor-management

sudo systemctl start visitor-management

sudo systemctl status visitor-management