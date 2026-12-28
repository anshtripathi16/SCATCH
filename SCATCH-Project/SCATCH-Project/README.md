# SCATCH — Full-Stack Fashion E-Commerce Platform

A responsive, modern fashion storefront with 3D landing/authentication pages, strict password authentication (Express + MongoDB + JWT + bcryptjs), role-based Admin Panel, coupon engine (`SCATCH500`), and an interactive **SCATCH Secure Pay** sandbox checkout modal (UPI / QR / Card / Net Banking / COD).

## Folder Structure
See [structure.txt](./structure.txt) for the complete annotated file tree.

## Setup Instructions

### 1. Backend
```bash
cd backend
npm install
```
Create `backend/.env` based on `backend/.env.example`:
```env
MONGO_URI=mongodb://127.0.0.1:27017/scatch
JWT_SECRET=your_strong_random_secret
PORT=5000
```
Start the backend server:
```bash
node server.js
```

### 2. Frontend
From the `SCATCH-Project` root folder:
```bash
npm install
npm run dev
```

### 3. Create or Manage Admin Accounts
No default or hardcoded admin credentials exist in the code. Use the CLI script to create admins, promote existing users, or reset an admin password:
```bash
# Promote an existing user or create a new admin
node backend/setAdmin.js your-email@domain.com

# Reset an existing admin's password
node backend/setAdmin.js your-email@domain.com --set-password
```

## Key Features
- **3D Landing, Login & Register:** Animated perspective scene, mouse-reactive tilt cards, show/hide password toggle, and strict password validation (8+ chars, letter, number, special character).
- **Role-Based Admin Panel:** Strictly visible and accessible only to users with `role: "admin"`.
- **SCATCH Secure Pay Gateway (Sandbox):** Supports UPI ID, QR code view, formatted Card entry with live preview, Net Banking, and Cash on Delivery.
- **100% Mobile Responsive:** Slide-in mobile drawer navigation, flexible search header, 2-column phone product grid, scrollable admin tables, and stacked checkout/profile layouts.
- **Coupon Codes:** `SCATCH500` (₹500 off above ₹1,999), `FIRST100` (₹100 off above ₹499), `FASHION20` (20% off up to ₹400 above ₹999).

