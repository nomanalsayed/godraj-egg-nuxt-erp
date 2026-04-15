# Project Refactoring Plan

This document outlines the plan to refactor the Godrej Egg Production Forecasting System. The goal is to simplify the project, improve its structure, and make it more maintainable.

## 1. Backend Refactoring

- **Discard the unused `backend` folder:** The current `backend` folder contains Python files that are not being used. This folder will be removed.
- **Create a new backend with Express.js and TypeScript:** A new, simplified backend will be created using Express.js and TypeScript. This will replace the Nuxt.js server routes.
- **Use Prisma for database management:** Prisma will be used as the ORM to manage the database schema and queries. This will provide a more robust and type-safe way to interact with the database.
- **Move database logic to the backend:** All database-related logic will be moved to the new backend.

## 2. Frontend Refactoring

- **Discard the unused `frontend` folder:** The current `frontend` folder contains a separate Vue project that is not being used. This folder will be removed.
- **Simplify the Nuxt.js code:** The existing Nuxt.js frontend will be simplified to remove any unnecessary complexity.
- **Connect the frontend to the new backend:** The frontend will be updated to communicate with the new Express.js backend via API calls.

## 3. Database Refactoring

- **Define the schema with Prisma:** A `schema.prisma` file will be created to define the database schema.
- **Create a new database initialization script:** A new script will be created to initialize the database using Prisma.
- **Create a database seeding script:** A script will be created to seed the database with data from the `weekly-data.csv` file.

## 4. API Refactoring

- **Create a new set of API endpoints:** A new set of API endpoints will be created in the Express.js backend to handle CRUD operations for all the tables.
- **Document the API:** The API endpoints will be well-documented to make them easy to use.

## Step-by-Step Implementation

The refactoring will be done in the following steps:

1.  **Set up the new Express.js backend:**
    -   Initialize a new Node.js project in a `new-backend` directory.
    -   Install Express.js, TypeScript, and other necessary dependencies.
    -   Set up a basic Express.js server.
2.  **Set up Prisma:**
    -   Initialize Prisma in the `new-backend` directory.
    -   Create the `schema.prisma` file and define the database schema.
    -   Create a script to initialize the database.
3.  **Create the API endpoints:**
    -   Create the API endpoints for all the tables.
    -   Test the API endpoints.
4.  **Seed the database:**
    -   Create a script to read the `weekly-data.csv` file and seed the database.
5.  **Update the frontend:**
    -   Update the frontend to use the new API endpoints.
    -   Remove the old Nuxt.js server routes.
6.  **Final cleanup:**
    -   Remove the old `backend` and `frontend` folders.
    -   Remove the old database-related files.
    -   Update the documentation.