# Phase 2 — Auth API Testing Guide

Import `Postman_Collection.json` into Postman, or use the `curl` examples below.
Base URL: `http://localhost:5000/api`

---

## 1. Register
`POST /api/auth/register`

**Request**
```json
{
  "name": "Jordan Rivera",
  "email": "jordan@example.com",
  "phone": "+91 98765 43210",
  "password": "SuperSecret123"
}
```

**Response `201 Created`**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "665f1c2e...",
    "name": "Jordan Rivera",
    "email": "jordan@example.com",
    "phone": "+91 98765 43210",
    "role": "user",
    "isActive": true,
    "createdAt": "2026-07-03T10:00:00.000Z",
    "updatedAt": "2026-07-03T10:00:00.000Z"
  }
}
```

**Validation error `400`** (e.g. short password / bad email)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": "Please provide a valid email",
    "password": "Password must be at least 8 characters long"
  }
}
```

**Duplicate email `409`**
```json
{ "success": false, "message": "An account with this email already exists" }
```

---

## 2. Login
`POST /api/auth/login`

**Request**
```json
{ "email": "jordan@example.com", "password": "SuperSecret123" }
```

**Response `200 OK`** — same shape as register (`token` + `user`).

**Wrong credentials `401`**
```json
{ "success": false, "message": "Invalid email or password" }
```

---

## 3. Get Profile (protected)
`GET /api/auth/profile`
Header: `Authorization: Bearer <token>`

**Response `200 OK`**
```json
{ "success": true, "user": { "_id": "...", "name": "Jordan Rivera", "email": "jordan@example.com", "...": "..." } }
```

**No/invalid token `401`**
```json
{ "success": false, "message": "Not authorized — no token provided" }
```

---

## 4. Update Profile (protected)
`PUT /api/auth/profile`
Header: `Authorization: Bearer <token>`

**Request** (all fields optional — only send what changed)
```json
{ "name": "Jordan A. Rivera", "phone": "+91 90000 11111" }
```

**Response `200 OK`** — updated `user` object.

Note: `email`, `password`, and `role` are intentionally NOT updatable through this
endpoint — they're not in the whitelist in `updateProfile()`, so sending them is
silently ignored rather than erroring.

---

## 5. Logout (protected)
`POST /api/auth/logout`
Header: `Authorization: Bearer <token>`

**Response `200 OK`**
```json
{ "success": true, "message": "Logged out successfully" }
```

---

## curl Quick Reference

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jordan Rivera","email":"jordan@example.com","phone":"+919876543210","password":"SuperSecret123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jordan@example.com","password":"SuperSecret123"}'

# Profile (replace TOKEN)
curl http://localhost:5000/api/auth/profile -H "Authorization: Bearer TOKEN"

# Update profile
curl -X PUT http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" \
  -d '{"name":"Jordan A. Rivera"}'

# Logout
curl -X POST http://localhost:5000/api/auth/logout -H "Authorization: Bearer TOKEN"
```

## Rate Limiting
`/api/auth/register` and `/api/auth/login` are limited to 20 requests per 15
minutes per IP (see `src/middleware/authLimiter.js`). Repeated testing may hit
this — restart the server or wait out the window if you see:
```json
{ "success": false, "message": "Too many auth attempts. Please try again in a few minutes." }
```
