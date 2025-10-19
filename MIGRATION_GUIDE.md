# Brebis Client - Migration from Laravel to Node.js Backend

## Summary of Changes

This document outlines all the changes made to migrate the Brebis Client (React/TypeScript frontend) from the Laravel backend to the Node.js/Express backend.

## 1. API Configuration Changes

### File: `src/services/api.ts`
- **Changed API Base URL**: Updated from `http://localhost:8000/api` (Laravel) to `http://localhost:5000/api` (Node.js)
- **Updated Response Interceptor**: Added logic to extract data from Node.js response structure
  - Node.js wraps responses in: `{ success: true, data: {...} }`
  - Interceptor now automatically unwraps the `data` property for easier handling

## 2. TypeScript Types/Interfaces

### File: `src/types/index.ts`
Complete rewrite to match Node.js/MongoDB data structures:

#### Key Changes:
- **User Interface**:
  - Changed `name` → `nom`
  - Changed `is_admin` → `role` ('user' | 'admin')
  - Added `nombreBrebis`, `montantTotalInvesti`
  - Changed `id` (number) → `id` (string) + `_id` (optional)
  
- **Brebis Interface**:
  - Changed `name` → `nom`
  - Changed `image_url` → `image`
  - Changed `price` (string/number) → `prix` (number)
  - Added `description`, `age`, `race`, `disponible`, `vendue`
  - Added `caracteristiques` object (poids, sante, reproduction)
  
- **Investment Interface**:
  - Changed from Laravel structure to Node.js structure
  - Changed `payment_status` → `statut` ('en_attente' | 'confirme' | 'annule')
  - Changed `user_id`, `brebis_id` → `user`, `brebis` (ObjectId references)
  - Added `montant`, `dateInvestissement`, `gains`, `actif`

- **New Interfaces**:
  - `Transaction`: For payment transactions
  - `DashboardStats`: For user dashboard statistics
  - `AdminDashboardStats`: For admin dashboard
  - `Activity`: For recent activities
  - `ApiResponse<T>`: Generic API response wrapper

## 3. Authentication Service

### File: `src/services/auth.ts`

#### Endpoint Changes:
- `POST /register` → `POST /auth/register`
- `POST /login` → `POST /auth/login`
- `GET /user` → `GET /auth/me`

#### Request/Response Changes:
- **Register**: 
  - Removed `password_confirmation` parameter
  - Changed `name` → `nom`
  - Response: `{ user: User, token: string }`
  
- **Login**: 
  - Response structure: `{ user: User, token: string }`
  - Token stored directly from `response.data.token`

- **isAdmin()**: Changed from `user.is_admin === true` to `user.role === 'admin'`

## 4. Brebis Service

### File: `src/services/brebis.ts`
Complete rewrite with all new Node.js endpoints:

#### Public Routes:
- `GET /brebis` - Get all brebis with pagination
- `GET /brebis/:id` - Get specific brebis
- `GET /brebis/stats` - Get brebis statistics

#### User Investment Routes:
- `GET /investments` - Get user investments
- `GET /investments/:id` - Get specific investment
- `GET /investments/stats` - Get investment statistics
- `GET /investments/activities` - Get recent activities

#### Admin Routes:
- `POST /brebis` - Create brebis
- `PUT /brebis/:id` - Update brebis
- `DELETE /brebis/:id` - Delete brebis
- `GET /admin/users` - Get all users
- `GET /admin/users/:id` - Get specific user
- `PUT /admin/users/:id` - Update user
- `DELETE /admin/users/:id` - Delete user
- `GET /admin/dashboard` - Get dashboard stats
- `GET /admin/investments` - Get all investments
- `GET /admin/transactions` - Get all transactions

#### Request Parameter Changes:
- Changed field names from Laravel to Node.js convention:
  - `name` → `nom`
  - `image_url` → `image`
  - `price` → `prix`

## 5. Payment Service (NEW)

### File: `src/services/payment.ts`
New service created for Stripe payment integration:

- `POST /payment/create-checkout-session` - Create Stripe checkout
- `GET /payment/session/:sessionId` - Get session status
- `GET /payment/transactions` - Get user transactions

## 6. Component Updates

### File: `src/components/Auth/Login.tsx`
- Updated to handle new User type
- Changed `response.user.is_admin` → `user.role === 'admin'`

### File: `src/components/Auth/Register.tsx`
- Changed minimum password length from 8 to 6 characters (to match Node.js validation)
- Removed `password_confirmation` parameter
- Changed `name` → `nom` parameter

### File: `src/components/Sheep/SheepList.tsx`
- Updated to use `getAllBrebis()` service function
- Updated field names:
  - `s.name` → `s.nom`
  - `s.imageUrl` → `s.image`
  - `s.available` → `s.disponible`
  - `s.price` → `s.prix`

### File: `src/components/User/Dashboard.tsx`
- Updated to use new `getUserInvestments()` return structure
- Changed field mappings:
  - `user.name` → `user.nom`
  - `investment.payment_status` → `investment.statut`
  - `investment.brebis.name` → `brebis.nom`
  - `investment.brebis.price` → `investment.montant`
  - `investment.created_at` → `investment.dateInvestissement`
- Added type guards for `investment.brebis` (can be string or Brebis object)
- Updated status labels:
  - 'completed' → 'confirme'
  - 'pending' → 'en_attente'
  - 'failed' → 'annule'

## 7. Backend API Structure Reference

### Response Format
All Node.js API responses follow this structure:
```typescript
{
  success: boolean,
  message?: string,
  data?: any,
  count?: number,      // For paginated results
  total?: number,      // Total items
  totalPages?: number, // Total pages
  currentPage?: number // Current page
}
```

### Authentication
- Uses JWT tokens in `Authorization: Bearer <token>` header
- Token stored in localStorage as 'token'
- User info stored in localStorage as 'user'

### Special Admin Account
The backend has a hardcoded super admin:
- Email: `superadmin@brebisinvest.fr`
- Password: `SuperAdmin@2025!`

## 8. Environment Configuration

### Required Environment Variable
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 9. Migration Checklist

- [x] Update API base URL
- [x] Update TypeScript types/interfaces
- [x] Update auth service
- [x] Update brebis service
- [x] Create payment service
- [x] Update API response interceptor
- [x] Update Login component
- [x] Update Register component
- [x] Update SheepList component
- [x] Update User Dashboard component
- [ ] Test all endpoints with running backend
- [ ] Update Admin Dashboard component (currently basic)
- [ ] Add error handling for new error formats
- [ ] Update any remaining components using old field names

## 10. Testing Recommendations

1. **Start Backend**: Ensure Node.js server is running on port 5000
2. **Test Authentication Flow**:
   - Register new user
   - Login with credentials
   - Verify token storage
   - Test admin login with super admin credentials

3. **Test Public Routes**:
   - View all brebis
   - View specific brebis details

4. **Test User Routes** (requires authentication):
   - Create investment
   - View investments
   - View investment stats
   - View recent activities

5. **Test Admin Routes** (requires admin role):
   - Create/update/delete brebis
   - View all users
   - View dashboard statistics

## 11. Known Issues & Future Work

1. Admin Dashboard component needs complete implementation
2. Payment flow integration with Stripe needs testing
3. Error messages may need localization/translation
4. Loading states could be improved
5. Consider adding refresh token mechanism
6. Add better error handling for network failures

## 12. Breaking Changes Summary

| Laravel Field | Node.js Field | Type Change |
|--------------|---------------|-------------|
| User.name | User.nom | - |
| User.is_admin | User.role | boolean → enum |
| User.id | User.id / User._id | number → string |
| Brebis.name | Brebis.nom | - |
| Brebis.image_url | Brebis.image | - |
| Brebis.price | Brebis.prix | string/number → number |
| Investment.payment_status | Investment.statut | different enum values |
| Investment.user_id | Investment.user | number → ObjectId |
| Investment.brebis_id | Investment.brebis | number → ObjectId |
| - | Investment.montant | NEW field |
| Investment.created_at | Investment.dateInvestissement | different field name |

---

**Migration Date**: Current
**Backend Version**: Node.js/Express with MongoDB
**Frontend Version**: React 18 with TypeScript
