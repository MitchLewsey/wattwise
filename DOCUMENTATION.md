# Documentation

This repo contains documentation to help you understand how this Django + React project works, which can be found in the `docs` folder.

## Suggested Docs:

We recommend you look through these docs together.

| Title                                                | Summary                        |
| ---------------------------------------------------- | ------------------------------ |
| [Full-Stack Overview](./docs/full-stack_overview.md) | Django + React communication |
| [Authentication](./docs/authentication.md)           | JWT Token system                |


## Reference Docs:

You do not need to read all of these docs, but they can be useful if you
come across something in the project you don't understand.

| Title                                                     | Summary                                       |
| --------------------------------------------------------- | --------------------------------------------- |
| [Backend Structure](./docs/backend_structure.md)          | Django models, views, URLs, migrations        |
| [Frontend Structure](./docs/frontend_structure.md)        | React components, pages, services          |
| [Environment Variables](./docs/environment_variables.md)  | Python `os.getenv`, Vite `import.meta.env` |
| [Modules](./docs/modules.md)                              | Python imports and Django app structure |

## 🏗️ Architecture Overview

This project follows a **Django + React** architecture:

### Backend (Django)
- **Framework**: Django with REST API endpoints
- **Database**: PostgreSQL with Django ORM
- **Authentication**: JWT tokens
- **Testing**: pytest with Django integration

### Frontend (React)
- **Framework**: React with Vite
- **Routing**: React Router
- **State Management**: React hooks
- **Testing**: React Testing Library

### Communication
- Frontend makes HTTP requests to Django API
- JSON responses for data exchange
- JWT tokens for authentication

## 🔧 Key Technologies

### Backend Stack
- **Django**: Web framework
- **PostgreSQL**: Database
- **PyJWT**: JWT token handling
- **pytest**: Testing framework

### Frontend Stack
- **React**: UI framework
- **Vite**: Build tool
- **React Router**: Navigation
- **Vitest**: Testing framework

## 📁 Project Structure

```
acebook_django/
├── backend/                 # Django backend
│   ├── api/                # Main Django app
│   │   ├── models/         # Database models
│   │   ├── views/          # Request handlers
│   │   ├── tests/          # Test files
│   │   └── lib/            # Utility functions
│   ├── backend/            # Django project settings
│   └── manage.py           # Django management script
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   └── services/       # API communication
│   └── package.json
└── docs/                   # Documentation
```

