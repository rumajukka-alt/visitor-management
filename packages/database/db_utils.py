# --------------------------------
# Visitor Management System
# Version 2.2.4
# File: db_utils.py
# Copyright: BigJ @2026
# --------------------------------

from dotenv import load_dotenv

import os
import psycopg2
import psycopg2.extras

load_dotenv()

def get_connection():
    return psycopg2.connect(
        dbname=os.getenv("DB_NAME"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        host=os.getenv("DB_HOST"),
        port=os.getenv("DB_PORT"),
        client_encoding="UTF8",
    )