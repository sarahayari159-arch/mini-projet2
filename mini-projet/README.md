# Computer Repair Management API

## Description

A REST API developed with **NestJS** for managing an electronic device repair and reconditioning company.

The application allows administrators to manage users, devices, and spare-part inventory, while technicians can record repair interventions and update device progress.

## Features

- JWT authentication (registration and login).
- Role-based access control (`ADMIN` and `TECH`).
- Password hashing using bcrypt.
- User management by administrators.
- Device registration and tracking.
- Spare-part inventory management.
- Intervention recording and spare-part consumption.
- Request validation using DTOs.

## Technology Stack

- **NestJS 12** – Backend framework.
- **TypeScript** – Programming language.
- **TypeORM** – ORM for database operations.
- **MySQL** – Relational database.
- **JWT / Passport** – Authentication.
- **bcrypt** – Password hashing.
- **Vitest** – Testing framework.

## Prerequisites

Make sure you have installed:

- Node.js
- npm
- MySQL

The application uses port `3000` by default, unless overridden by the `PORT` environment variable.

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
JWT_SECRET=replace-with-a-secure-random-secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-this-password
```

| Variable | Description |
|---|---|
| `PORT` | Port used by the application. |
| `JWT_SECRET` | Secret used to sign and verify JWTs. |
| `ADMIN_EMAIL` | Email address of the administrator created by the seed script. |
| `ADMIN_PASSWORD` | Password of the administrator created by the seed script. |

**Security:** Never commit your `.env` file or publish real credentials. Use a strong, private JWT secret and a secure administrator password.

## MySQL Setup

1. Start your MySQL server.
2. Create the project database:

```sql
CREATE DATABASE reparation_db;
```

3. The database connection is configured in `app.module.ts`.

Current development settings:

| Setting | Value |
|---|---|
| Host | `localhost` |
| Port | `3306` |
| Username | `root` |
| Password | Empty |
| Database | `reparation_db` |

Update these settings if your local MySQL configuration is different.

## Installation and Startup

Install the project dependencies:

```bash
npm install
```

Start the application in development mode:

```bash
npm run start:dev
```

Other standard NestJS startup commands:

```bash
npm run start
npm run start:prod
```

The application runs on `http://localhost:3000` by default.

## Admin Seeding

The project includes a seed script (`src/scripts/seed-admin.ts`) to create the initial administrator account.

Before running it, configure `ADMIN_EMAIL` and `ADMIN_PASSWORD` in your `.env` file.

Run:

```bash
npm run seed:admin
```

The script creates an administrator account using the provided credentials. The password is hashed before being stored in the database.

If an account with the configured email already exists, the script does not create a duplicate account.

## API Endpoints

### Authentication

| Method | Route | Access |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public |

### Users

| Method | Route | Access |
|---|---|---|
| GET | `/users/profile` | Admin |
| GET | `/users` | Admin |
| POST | `/users` | Admin |
| PATCH | `/users/:id/role` | Admin |

### Devices

| Method | Route | Access |
|---|---|---|
| GET | `/devices` | Authenticated |
| POST | `/devices` | Authenticated |
| DELETE | `/devices/:id` | Admin |

### Spare Parts

| Method | Route | Access |
|---|---|---|
| GET | `/parts` | Authenticated |
| GET | `/parts/:id` | Authenticated |
| POST | `/parts` | Admin |
| PATCH | `/parts/:id` | Admin |
| DELETE | `/parts/:id` | Admin |

### Interventions

| Method | Route | Access |
|---|---|---|
| POST | `/interventions` | Technician |

### Authentication Header

Protected routes require a valid JWT access token in the request header:

```http
Authorization: Bearer <access_token>
```

Obtain the token through `/auth/login`.

## Roles and Data Rules

### User Roles

- `ADMIN`: Manages users, devices, and spare parts.
- `TECH`: Performs repair interventions and accesses authorized resources.

### Device Grades

- `A`
- `B`
- `C`
- `NONE` (default value)

### Device Statuses

- `PENDING`
- `REPAIRING`
- `READY`

### Validation Rules

- Passwords must contain at least 6 characters.
- Intervention creation requires:
  - `description`
  - `deviceId`
  - At least one `sparePartIds` entry.
- Spare-part IDs provided for an intervention must be unique.

## Testing

The project uses Vitest for unit testing and includes end-to-end tests.

Run the following commands:

```bash
npm run test
npm run test:e2e
npm run test:cov
npm run lint
npm run build
```

Test locations:

- Unit tests: `src/` (test files alongside the relevant modules).
- End-to-end tests: `test/`.

**Test status:** Run the commands above to verify the current test and build status before documenting them as passing.

## Project Structure

```text
src/
├── auth/
├── common/
├── devices/
├── interventions/
├── parts/
├── scripts/
└── users/

test/
```

Each module groups the files responsible for a specific application feature.

## Database Synchronization

The project currently uses TypeORM with:

```ts
synchronize: true
```

This automatically synchronizes database tables with the application's entities.

It is convenient during development, but **should not be used in production** because automatic schema changes can cause data loss.

For production environments, use TypeORM migrations to manage database schema changes safely.

## Team Members
Ameni Abidi
Mariem Abbessi
Sarah Ayari