# Acebook 

Django backed React application for social posting !

## Documentation

[More documentation of the codebase and its architecture can be found here.](./DOCUMENTATION.md)
It's recommended you all read the suggested docs _after making sure the whole
setup below worked for everyone_. Then work together on a diagram describing how
the application works.


## Setup Instructions

1. **Use this template**

   One person in your team should click on "Use this template" to create a copy of the codebase in their GitHub account.

3. **Add collaborators**

   Then, they should add all the other team members as collaborators on their repo.

5. **Clone the repository**

   Everyone in the team should now clone the repo to their machine.

   > NOTE: the code below is just an example – you'll need to edit it a little by changing <pre><githubuser></pre> to the username of whoever "owns" the copied template.
   
   ```bash
   git clone https://github.com/<githubuser>/acebook_django_react
   cd acebook_django
   ```

7. **Set up the Django Backend**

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
   createdb acebook_django
   ```

   **Configure database settings:**
   - Open `backend/backend/settings.py`
   - Find the `DATABASES` section
   - Update the `USER` field to match your PostgreSQL username:
      - (Run `psql` to see your username - normally just your machine user like `willoconnell`)
   ```python
   DATABASES = {
       'default': {
           'ENGINE': 'django.db.backends.postgresql',
           'NAME': 'acebook_django',
           'USER': 'your_postgres_username',  # ← Change this!
           'PASSWORD': '',
           'HOST': 'localhost',
           'PORT': '5432',
       }
   }
   ```

   **Run database migrations:**
   - Django uses migrations to seed the database, so no need for seed.sql files!
      - The same goes for all testing, and Django even makes its own DB copy for testing each time - helpful!
      - Find out more [about django migrations and the ORM here](./docs/database_migrations_vs_seeds.md)
   ```bash
   cd backend
   # you should be in the same folder as manage.py run ls to check
   python manage.py migrate
   ```
   

4. **Set up the React Frontend**

   **Install Node.js dependencies:**
   ```bash
   cd frontend
   npm install
   ```

   **Install an ESLint plugin for your editor**, for example
   [ESLint for VSCode](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)

5. **Set up environment variables**

   **Frontend** - Create a file `frontend/.env` with:
   ```
   VITE_BACKEND_URL="http://localhost:8000/api"
   ```

   **Backend** - Create a file `backend/.env` with:
   ```
   JWT_SECRET_KEY="your-team-name-key"
   DEBUG=True
   ```

6. **Start the applications**

   **Start the Django backend server:**
   ```bash
   cd backend
   python manage.py runserver
   ```

   **Start the React frontend** (in a new terminal):
   ```bash
   cd frontend
   npm run dev
   ```

7. **Visit the application**
   - Backend API: http://localhost:8000/api
   - Frontend: http://localhost:5174

## Project Structure

This repo contains two applications:

- **Backend**: Django API server (Python)
- **Frontend**: React application (JavaScript)

These two applications communicate through HTTP requests and need to be run separately.

```
acebook_django/
├── backend/                 # Django backend
│   ├── api/                # Main Django app
│   │   ├── models/         # Database models
│   │   ├── views/          # Request handlers
│   │   ├── tests/          # Test files
│   │   └── lib/            # Utility functions
│   ├── backend/            # Django project settings
│   │   ├── settings.py     # Project configuration
│   │   └── urls.py         # Main URL routing
│   └── manage.py           # Django management script
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   └── services/       # API communication
│   └── package.json
└── requirements.txt        # Python dependencies
```

