# [Prisma CLI](https://www.prisma.io/docs/orm/reference/prisma-cli-reference)

## Prisma db

### [db pull](https://www.prisma.io/docs/orm/reference/prisma-cli-reference#db-pull)

The ```db pull``` command connects to your database and adds Prisma models to your Prisma schema that reflect the current database schema.

```bash
prisma db pull
```

### [db push](https://www.prisma.io/docs/orm/reference/prisma-cli-reference#db-push)

The ```db push``` command pushes the state of your Prisma schema file to the database without using migrations. It creates the database if the database does not exist.

```bash
prisma db push
```

### [db seed](https://www.prisma.io/docs/orm/reference/prisma-cli-reference#db-seed)

This command applies a SQL script to the database without interacting with the Prisma migrations table.

[Workflows](https://www.prisma.io/docs/orm/prisma-migrate/workflows/seeding)

```bash
prisma db seed
```

## Prisma migration

### Create a migration file

[Prisma migrate](https://www.prisma.io/docs/concepts/components/prisma-migrate)

Create a migration file that corresponds to the change of the prisma.schema file on the local.

[Flags](https://www.prisma.io/docs/reference/api-reference/command-reference#options-6)

```bash
prisma migrate dev
```

### Check prisma migration status

[Migration status](https://www.prisma.io/docs/reference/api-reference/command-reference#migrate-status)

Results:

- a database connection error occurs
- there are migration files in the migrations directory that have not been applied to the database
- the migration history in the migrations directory has diverged from the state of the database
- no migration table is found
- failed migrations are found

```bash
prisma migrate status
```

### Deploy

[Migrate deploy](https://www.prisma.io/docs/reference/api-reference/command-reference#migrate-deploy)

Applies all pending migrations, and creates the database if it does not exist.

```bash
prisma migrate deploy
```

### Create/Run custom SQL script file

#### Create an empty migration file

```bash
yarn prisma migrate dev --create-only
```

#### Write custom sql script

Example:

```bash
INSERT INTO `Role` (`email`, `role`)
VALUES ('xxx', 1);
```

#### Run script file

```bash
prisma migrate dev
```

#### Run script again

```bash
yarn prisma db execute --file /path/to/migration/sql
```

## Prisma CRUD

[Documentation](https://www.prisma.io/docs/orm/prisma-client/queries/crud)
