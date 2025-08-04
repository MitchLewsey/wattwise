# Acebook 

Django backed React application for social posting !

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/makersacademy/acebook_django_react
   cd acebook_django
   ```

2. **Set up the Django Backend**

   **Create and activate virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  
   ```

   **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

   **Set up PostgreSQL database:**
   ```bash
   createdb acebook_django
   ```

   **Configure database settings:**
   - Open `backend/backend/settings.py`
   - Find the `DATABASES` section
   - Update the `USER` field to match your PostgreSQL username:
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
   ```bash
   cd backend
   python manage.py migrate
   ```

3. **Set up the React Frontend**

   **Install Node.js dependencies:**
   ```bash
   cd frontend
   npm install
   ```

   **Install an ESLint plugin for your editor**, for example
   [ESLint for VSCode](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)

4. **Set up environment variables**

   **Frontend** - Create a file `frontend/.env` with:
   ```
   VITE_BACKEND_URL="http://localhost:8000/api"
   ```

   **Backend** - Create a file `backend/.env` with:
   ```
   JWT_SECRET_KEY="your-secret-key-here"
   DEBUG=True
   ```

5. **Start the applications**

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

6. **Visit the application**
   - Backend API: http://localhost:8000/api
   - Frontend: http://localhost:5174

## 🏗️ Project Structure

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

## 📚 Documentation

[More documentation of the codebase and its architecture can be found here.](./DOCUMENTATION.md)
It's recommended you all read the suggested docs _after making sure the whole
setup below worked for everyone_. Then work together on a diagram describing how
the application works.

## 🧪 Testing

### Backend Testing (Django)
```bash
cd backend
pytest                    # Run all tests
pytest api/tests/         # Run specific test directory
pytest -v                 # Verbose output
```

### Frontend Testing (React)
```bash
cd frontend
npm test                  # Run tests
npm run test:watch        # Run tests in watch mode
```

## 🔧 Development Workflow

### Making Changes
1. Edit your code
2. Run tests: `pytest` (backend) or `npm test` (frontend)
3. Test manually with both servers running
4. Commit your changes

### Adding New Features
1. **Backend**: Define models, create views, add URLs, write tests
2. **Frontend**: Create components, add pages, update services

## 🐛 Common Issues

### Database Connection
- **Error**: `connection to server failed`
- **Solution**: Check PostgreSQL is running and credentials are correct

### Import Errors
- **Error**: `ModuleNotFoundError`
- **Solution**: Make sure virtual environment is activated

### Frontend Build Issues
- **Error**: `npm install` fails
- **Solution**: Check Node.js version and clear npm cache

## 📡 API Endpoints

### Authentication
- `POST /api/tokens` - Login (returns JWT token)
- `POST /api/users` - Create new user account

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post

### Protected Routes
- All endpoints require valid JWT token in Authorization header

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:
- Tokens expire after 10 minutes
- Stored in browser localStorage
- Required for accessing protected endpoints

## 🚀 Deployment

### Backend (Django)
- Set `DEBUG=False` in production
- Use environment variables for secrets
- Configure production database

### Frontend (React)
- Build for production: `npm run build`
- Serve static files from web server

## 📝 License

This project is for educational purposes.
