
# Code Fixes TODO List - COMPLETED

## Backend Fixes ✅

### 1. Fix auth.routes.ts - JWT Type Issue ✅
- Fixed jwt.sign() type mismatch by using TOKEN_EXPIRES_IN constant

### 2. Fix next.config.js - CommonJS/ESM Conflict ✅
- Converted module.exports to ESM export syntax

## Frontend Fixes ✅

### 3. Fix Navbar.tsx - Unused Import ✅
- Removed duplicate UsersIcon import

### 4. Fix api.ts - Unused Import ✅
- Removed unused next/navigation import

### 5. Fix FlightsPage.tsx - Date Input Issue ✅
- Added getMinDate() helper function
- Added min attribute to prevent past dates
- Added accessibility labels

### 6. Fix globals.css - Scrollbar Syntax ✅
- Fixed custom scrollbar @apply directives
- Replaced with direct CSS values

### 7. Fix Login Page - Missing API Call ✅
- Connected form to actual API endpoint
- Added proper error handling
- Added typed interfaces

### 8. Fix Register Page - Missing API Call ✅
- Connected form to actual API endpoint
- Added proper error handling
- Added typed interfaces

---

## Summary of Changes

### Backend:
- `backend/src/modules/auth/auth.routes.ts` - Fixed JWT type issue with constant
- `frontend/next.config.js` - Changed to ESM export

### Frontend:
- `frontend/src/components/layout/Navbar.tsx` - Removed unused import
- `frontend/src/services/api.ts` - Removed unused import
- `frontend/src/app/flights/page.tsx` - Fixed date inputs with min attribute
- `frontend/src/app/globals.css` - Fixed scrollbar CSS
- `frontend/src/app/auth/login/page.tsx` - Connected to real API
- `frontend/src/app/auth/register/page.tsx` - Connected to real API


