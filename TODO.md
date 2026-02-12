# Fix All Project Errors - TODO List

## Backend Fixes

### 1. Fix server.ts - Remove Duplicate Route Imports
- **File:** `backend/src/server.ts`
- **Issue:** Duplicate imports and app.use statements (repeated 3 times)
- **Fix:** Remove duplicate route imports and app.use calls

### 2. Fix env.ts - ParseInt Error Handling
- **File:** `backend/src/config/env.ts`
- **Issue:** parseInt with potentially empty string for SMTP_PORT
- **Fix:** Add proper validation before parseInt

### 3. Fix auth.routes.ts - Missing bcryptjs Import
- **File:** `backend/src/modules/auth/auth.routes.ts`
- **Issue:** Uses bcrypt but import not found in the file
- **Fix:** Add missing bcrypt import

## Frontend Fixes

### 4. Fix globals.css - Create Missing File
- **File:** `frontend/src/app/globals.css`
- **Issue:** File not found
- **Fix:** Create globals.css with Tailwind directives and custom styles

### 5. Fix tailwind.config.ts - Color Theme Issues
- **File:** `frontend/tailwind.config.ts`
- **Issue:** Colors defined but not accessible as primary-600
- **Fix:** Fix color theme configuration

### 6. Fix Button.tsx - Variant Color References
- **File:** `frontend/src/components/ui/Button.tsx`
- **Issue:** Uses `bg-primary-600` but theme uses `primary` object
- **Fix:** Update to use correct color tokens

## Progress
- [x] Backend: Fix server.ts duplicate routes
- [x] Backend: Fix env.ts parseInt error
- [x] Backend: Fix auth.routes.ts missing import
- [x] Frontend: Create globals.css
- [x] Frontend: Fix tailwind.config.ts colors
- [x] Frontend: Fix Button.tsx color references
- [x] Frontend: Fix Card.tsx color references
- [x] Frontend: Fix Input.tsx color references
- [x] Frontend: Fix page.tsx color references

