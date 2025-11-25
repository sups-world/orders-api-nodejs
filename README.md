# Installation/Operation

Fill up the variables in the .env file from the .env.example file. Then follow the following steps:

1. ## Docker services

   Run postgresql and redis services from docker from the project folder

   ```bash
   docker compose up -d
   ```

2. ## Init.sql file is run manually as follows

   ```bash
   psql -h <hostUrl> -U <username> -d <databaseName> -f src/db/init.sql
   ```

3. ## Install the packages as

   ```bash
   npm install
   ```

## Seed file is run as follows:

```bash
npm run seed
```
