# Full-Stack Overview

This project uses a **Django + React** architecture where the frontend and backend are separate applications that communicate via HTTP requests.

## Architecture

```
┌─────────────────┐    HTTP Requests    ┌─────────────────┐
│   React App     │ ──────────────────► │  Django API     │
│   (Frontend)    │                     │   (Backend)     │
│                 │ ◄────────────────── │                 │
└─────────────────┘   JSON Responses    └─────────────────┘
```

## Technologies

### Backend
- **Django**: Python web framework
- **PostgreSQL**: Database
- **JWT**: Authentication tokens

### Frontend  
- **React**: JavaScript UI framework
- **Vite**: Build tool
- **React Router**: Navigation

## How It Works

1. **React frontend** sends HTTP requests to Django API
2. **Django backend** processes requests and returns JSON responses
3. **Frontend** uses the JSON data to update the UI

### Example Request
```javascript
// Frontend sends request
fetch('/api/posts', {
  method: 'GET',
  headers: { 'Authorization': `Bearer ${token}` }
})
```

### Example Response
```json
{
  "posts": [
    {
      "id": 1,
      "title": "Hello Acebook!",
      "message": "My first post"
    }
  ]
}
```

## Key Benefits

- **Separation of concerns**: Frontend and backend are independent
- **Scalability**: Can build multiple frontends (web, mobile) using same API
- **Team collaboration**: Frontend and backend teams can work independently
- **Technology flexibility**: Can change frontend or backend without affecting the other

## Development Workflow

1. **Backend**: Add new API endpoints in Django
2. **Frontend**: Update React components to use new endpoints
3. **Testing**: Test both applications independently
4. **Deployment**: Deploy frontend and backend separately
