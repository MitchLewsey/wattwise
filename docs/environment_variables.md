# Environment Variables

Environment variables store configuration values that change between environments (development, testing, production).

## How to Use

### Setting Variables
Create a `.env` file in your project directory:
```
JWT_SECRET_KEY=your-secret-key-here
DEBUG=True
VITE_BACKEND_URL=http://localhost:8000/api
```

### Reading Variables

**Backend (Python/Django):**
```python
import os
from dotenv import load_dotenv

load_dotenv()  # Load .env file
SECRET_KEY = os.getenv('JWT_SECRET_KEY')
DEBUG = os.getenv('DEBUG', 'False').lower() == 'true'
```

**Frontend (React/Vite):**
```javascript
const backendUrl = import.meta.env.VITE_BACKEND_URL;
```

## Key Variables

### Backend
- **JWT_SECRET_KEY**: Secret for signing JWT tokens
- **DEBUG**: Enable/disable Django debug mode
- **DATABASE_URL**: PostgreSQL connection string (optional)

### Frontend
- **VITE_BACKEND_URL**: URL of the Django API server

## Security

- **Never commit `.env` files** to version control
- **Use strong, unique values** for secret keys
- **Different values** for development and production

## Testing

Create a `.env.test` file for test-specific values:
```
JWT_SECRET_KEY=test-secret-key
DEBUG=True
```
