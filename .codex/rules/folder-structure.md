# Folder Structure

These rules define the expected project folder structure for `frontend/` and `backend/`.

## Frontend

The frontend must use the following directory structure:

```text
frontend/
└── src/
    ├── assets/      Static assets such as images, icons, fonts, and other media files.
    ├── components/  Reusable React components shared across views.
    ├── constants/   Application constants and configuration values that do not change at runtime.
    ├── hooks/       Reusable React hooks that encapsulate stateful UI or application behavior.
    ├── services/    API clients, external integrations, and frontend service abstractions.
    ├── types/       Individual TypeScript types, interfaces, and type aliases. (each type must have it's file)
    ├── utils/       Pure utility functions and reusable helpers.
    └── views/       Page-level or route-level React components.
```

## Backend

The backend must use the following directory structure:

```text
backend/
└── src/
    ├── routes/    Express route definitions and HTTP endpoint wiring.
    ├── services/  Business logic and application use cases used by routes.
    ├── types/     Individual TypeScript types, interfaces, and type aliases. (each type must have it's file)
    └── data/      Integrations with external APIs, dcata access, in-memory datasets, repositories, and persistence-related code.
```

## Rules

- Place new files in the directory that matches their responsibility.
- Do not create additional top-level source directories unless the project structure rule is updated first.
- Keep route/page-level code in `views/` for the frontend and `routes/` for the backend.
- Keep business logic out of route handlers and React view components when it belongs in `services/`, `hooks/`, `utils/`, or `data/`.
