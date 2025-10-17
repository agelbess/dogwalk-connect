I need to have an application that will be used as a template for future applications.

The stack is

database: mongodb
backend: nodejs
frontend: react, vite
css: tailwind


I need to have the backend and frontend in separate folders.
/backend
/frontend

Another requirement is have authentication with jwts.
The users will login with a passwordless flow.
Here are the settings
# SMTP Configuration
SMTP_HOST=mail.trex.gr
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USERNAME=alexandros@trex.gr
SMTP_PASSWORD=k1m88?T3f
SMTP_FROM=alexandros@trex.gr

Also, add nodemon, prettier and logging.
The error logs must travel from the BE to the FE.

Go search the internet for the latest versions (today is 17 Oct 2025) and bootstrap a simple application with

1. Welcome page
2. Login page
3. Hello user page

The logged in users should be persisted in mongo
NB: do NOT use mongoose or other ODM, just the plain mongo driver