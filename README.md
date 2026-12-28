# Task 3: Basic Backend REST API

**Repository:** `saiket-task-3-basic-backend-api`  
**Program:** SaiKet Systems Full Stack Development Internship (`SKS/A2/C182200`)

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js (`^4.19.2`)
- **Middleware:** `cors`, `express.json()`, custom 404 & centralized error handler
- **Environment Config:** `dotenv`
- **Dev Tooling:** `nodemon`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/items` | Get all items (supports `?status=completed`) |
| `GET` | `/api/items/:id` | Get a single item by ID |
| `POST` | `/api/items` | Create a new item |
| `PUT` | `/api/items/:id` | Update an existing item |
| `DELETE` | `/api/items/:id` | Delete an item |

### Sample `POST /api/items` Payload
```json
{
  "title": "Deploy API",
  "description": "Push Task 3 API and test routes in Postman.",
  "status": "pending"
}
