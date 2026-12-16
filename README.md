# WattWise

Django-backed React application that shows how carbon-intensive the UK electricity grid is in your area, using the [Carbon Intensity API](https://carbonintensity.org.uk/).

## Documentation

[More documentation of the codebase and its architecture can be found here.](./DOCUMENTATION.md)
It's recommended you all read the suggested docs _after making sure the whole
setup below worked for everyone_. Then work together on a diagram describing how
the application works.


## Setup Instructions

Run each command block from the repo root (the `wattwise` folder) unless it says otherwise.

1. **Clone the repository**

   ```bash
   git clone https://github.com/MitchLewsey/wattwise.git
   cd wattwise
   ```

2. **Set up the Django Backend**

   **Create and activate virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  
   ```

   **Install Python dependencies:**
   ```bash
   pip install -r backend/requirements.txt
   ```

   **Set up PostgreSQL database:**
   ```bash
   createdb wattwise_django
   ```

   **Configure the backend environment:**
   - Create a file `backend/.env` with:
   ```
   JWT_SECRET_KEY="your-team-name-key"
   DEBUG=True
   POSTGRES_USER=your_postgres_username
   ```
   - Replace `your_postgres_username` with your PostgreSQL username. This is normally your machine username (run `whoami`, e.g. `willoconnell`). If unsure, `psql -d postgres -c '\du'` lists the users that exist.
   - You don't need to edit `backend/backend/settings.py`: it reads the database connection from `backend/.env`. If you skip `POSTGRES_USER`, Django tries a user called `default.user` and fails with `FATAL: role "default.user" does not exist`.
   - Optional, only if your setup differs from the defaults: `POSTGRES_DB` (default `wattwise_django`), `POSTGRES_PASSWORD` (default empty), `POSTGRES_HOST` (default `localhost`), `POSTGRES_PORT` (default `5432`).

   **Run database migrations:**
   - Django uses migrations to seed the database, so no need for seed.sql files!
      - The same goes for all testing, and Django even makes its own DB copy for testing each time - helpful!
      - Find out more [about django migrations and the ORM here](./docs/database_migrations_vs_seeds.md)
   ```bash
   cd backend
   # you should be in the same folder as manage.py run ls to check
   python manage.py migrate
   cd ..
   ```

3. **Set up the React Frontend**

   **Install Node.js dependencies:**
   ```bash
   cd frontend
   npm install
   ```

   **Configure the frontend environment** - Create a file `frontend/.env` with:
   ```
   VITE_BACKEND_URL="http://localhost:8000/api"
   ```

   **Install an ESLint plugin for your editor**, for example
   [ESLint for VSCode](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)

4. **Start the applications**

   **Start the Django backend server** (with the virtual environment activated):
   ```bash
   source venv/bin/activate
   cd backend
   python manage.py runserver
   ```

   **Start the React frontend** (in a new terminal, from the repo root):
   ```bash
   cd frontend
   npm run dev
   ```

5. **Visit the application**
   - Backend API: http://localhost:8000/api
   - Frontend: http://localhost:5173

## Project Structure

This repo contains two applications:

- **Backend**: Django API server (Python)
- **Frontend**: React application (JavaScript)

These two applications communicate through HTTP requests and need to be run separately.

```
wattwise/
├── backend/                 # Django backend
│   ├── api/                # Main Django app
│   │   ├── models/         # Database models
│   │   ├── views/          # Request handlers
│   │   ├── tests/          # Test files
│   │   └── lib/            # Utility functions
│   ├── backend/            # Django project settings
│   │   ├── settings.py     # Project configuration
│   │   └── urls.py         # Main URL routing
│   ├── manage.py           # Django management script
│   └── requirements.txt    # Python dependencies
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   └── services/       # API communication
│   └── package.json
└── docs/                   # Project documentation
```
