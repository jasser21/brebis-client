# Brebis API Endpoints - Quick Reference

## Base URL
```
http://localhost:5000/api
```

## Authentication

All authenticated requests require the `Authorization` header:
```
Authorization: Bearer <token>
```

### Public Endpoints

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "nom": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: {
  "success": true,
  "message": "Inscription réussie",
  "data": {
    "user": { ... },
    "token": "jwt_token"
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: {
  "success": true,
  "message": "Connexion réussie",
  "data": {
    "user": { ... },
    "token": "jwt_token"
  }
}
```

#### Super Admin Login
```javascript
Email: superadmin@brebisinvest.fr
Password: SuperAdmin@2025!
```

### Protected Endpoints (Require Authentication)

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>

Response: {
  "success": true,
  "data": {
    "user": { ... }
  }
}
```

#### Update Profile
```http
PUT /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "nom": "New Name"
}
```

#### Update Password
```http
PUT /auth/password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "old_password",
  "newPassword": "new_password"
}
```

## Brebis (Sheep)

### Public Routes

#### Get All Brebis
```http
GET /brebis?disponible=true&page=1&limit=10

Response: {
  "success": true,
  "count": 10,
  "total": 50,
  "totalPages": 5,
  "currentPage": 1,
  "data": {
    "brebis": [...]
  }
}
```

#### Get Brebis by ID
```http
GET /brebis/:id

Response: {
  "success": true,
  "data": {
    "brebis": { ... }
  }
}
```

#### Get Brebis Stats
```http
GET /brebis/stats

Response: {
  "success": true,
  "data": {
    "totalBrebis": 50,
    "disponibles": 30,
    "vendues": 20,
    "prixMoyen": 500
  }
}
```

### Admin Only Routes

#### Create Brebis
```http
POST /brebis
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "nom": "Brebis Blanche",
  "description": "Belle brebis de race...",
  "prix": 500,
  "image": "url_to_image",
  "age": 2,
  "race": "Mérinos"
}

Response: {
  "success": true,
  "message": "Brebis créée avec succès",
  "data": {
    "brebis": { ... }
  }
}
```

#### Update Brebis
```http
PUT /brebis/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "nom": "Nouveau nom",
  "prix": 600
}
```

#### Delete Brebis
```http
DELETE /brebis/:id
Authorization: Bearer <admin_token>

Response: {
  "success": true,
  "message": "Brebis supprimée avec succès"
}
```

## Investments

### User Routes (Protected)

#### Get My Investments
```http
GET /investments?page=1&limit=10&statut=confirme
Authorization: Bearer <token>

Response: {
  "success": true,
  "count": 5,
  "total": 15,
  "totalPages": 2,
  "currentPage": 1,
  "data": {
    "investments": [...]
  }
}
```

#### Get Investment by ID
```http
GET /investments/:id
Authorization: Bearer <token>

Response: {
  "success": true,
  "data": {
    "investment": { ... }
  }
}
```

#### Get Investment Stats
```http
GET /investments/stats
Authorization: Bearer <token>

Response: {
  "success": true,
  "data": {
    "nombreBrebis": 5,
    "montantTotalInvesti": 2500,
    "totalInvestissements": 5,
    "montantTotal": 2500,
    "gainsTotal": 375,
    "investissementsActifs": 5
  }
}
```

#### Get Recent Activities
```http
GET /investments/activities?limit=5
Authorization: Bearer <token>

Response: {
  "success": true,
  "count": 5,
  "data": {
    "activities": [...]
  }
}
```

## Payment (Stripe Integration)

### Protected Routes

#### Create Checkout Session
```http
POST /payment/create-checkout-session
Authorization: Bearer <token>
Content-Type: application/json

{
  "brebisId": "mongodb_object_id"
}

Response: {
  "success": true,
  "data": {
    "sessionId": "stripe_session_id",
    "url": "https://checkout.stripe.com/..."
  }
}
```

#### Get Session Status
```http
GET /payment/session/:sessionId
Authorization: Bearer <token>

Response: {
  "success": true,
  "data": {
    "status": "complete",
    "session": { ... }
  }
}
```

#### Get User Transactions
```http
GET /payment/transactions
Authorization: Bearer <token>

Response: {
  "success": true,
  "data": {
    "transactions": [...]
  }
}
```

## Admin Routes

All admin routes require authentication AND admin role.

### Dashboard

#### Get Dashboard Stats
```http
GET /admin/dashboard
Authorization: Bearer <admin_token>

Response: {
  "success": true,
  "data": {
    "totalUsers": 100,
    "totalBrebis": 50,
    "totalInvestissements": 200,
    "revenusTotal": 50000,
    "brebisDisponibles": 30,
    "brebisVendues": 20,
    "utilisateursActifs": 95
  }
}
```

### User Management

#### Get All Users
```http
GET /admin/users
Authorization: Bearer <admin_token>

Response: {
  "success": true,
  "data": {
    "users": [...]
  }
}
```

#### Get User by ID
```http
GET /admin/users/:id
Authorization: Bearer <admin_token>

Response: {
  "success": true,
  "data": {
    "user": { ... }
  }
}
```

#### Update User
```http
PUT /admin/users/:id
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "nom": "New Name",
  "role": "admin"
}
```

#### Delete User
```http
DELETE /admin/users/:id
Authorization: Bearer <admin_token>

Response: {
  "success": true,
  "message": "Utilisateur supprimé avec succès"
}
```

### Investment Management

#### Get All Investments
```http
GET /admin/investments
Authorization: Bearer <admin_token>

Response: {
  "success": true,
  "data": {
    "investments": [...]
  }
}
```

### Transaction Management

#### Get All Transactions
```http
GET /admin/transactions
Authorization: Bearer <admin_token>

Response: {
  "success": true,
  "data": {
    "transactions": [...]
  }
}
```

## Rate Limiting

- General API: 100 requests per 15 minutes per IP
- Auth endpoints: 50 requests per 15 minutes per IP

## Error Responses

All errors follow this format:
```json
{
  "success": false,
  "message": "Error message here",
  "errors": {
    "field_name": ["Error detail"]
  }
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `429` - Too Many Requests (rate limit exceeded)
- `500` - Internal Server Error

## Data Models

### User
```typescript
{
  _id: string,
  nom: string,
  email: string,
  role: 'user' | 'admin',
  nombreBrebis: number,
  montantTotalInvesti: number,
  isActive: boolean,
  createdAt: string,
  updatedAt: string
}
```

### Brebis
```typescript
{
  _id: string,
  nom: string,
  description: string,
  prix: number,
  image: string,
  age?: number,
  race?: string,
  disponible: boolean,
  vendue: boolean,
  achetePar?: string,
  dateAchat?: string,
  caracteristiques?: {
    poids?: number,
    sante?: 'Excellente' | 'Bonne' | 'Moyenne',
    reproduction?: boolean
  },
  createdAt: string,
  updatedAt: string
}
```

### Investment
```typescript
{
  _id: string,
  user: string | User,
  brebis: string | Brebis,
  montant: number,
  statut: 'en_attente' | 'confirme' | 'annule',
  transaction?: string,
  dateInvestissement: string,
  gains: number,
  actif: boolean,
  createdAt: string,
  updatedAt: string
}
```

### Transaction
```typescript
{
  _id: string,
  user: string | User,
  montant: number,
  type: 'achat' | 'retrait' | 'gain',
  statut: 'en_attente' | 'complete' | 'echoue',
  stripeSessionId?: string,
  stripePaymentIntentId?: string,
  description?: string,
  createdAt: string,
  updatedAt: string
}
```
