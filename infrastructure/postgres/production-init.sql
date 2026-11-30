\getenv app_role DB_USER
\getenv app_password DB_PASSWORD

SELECT format('CREATE ROLE %I LOGIN PASSWORD %L', :'app_role', :'app_password')
\gexec

SELECT format('GRANT CONNECT, CREATE ON DATABASE %I TO %I', current_database(), :'app_role')
\gexec

GRANT USAGE, CREATE ON SCHEMA public TO :"app_role";
