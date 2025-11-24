# Chennai One - Book Tickets App - API Contracts & Implementation Plan

## Overview
This document outlines the API contracts, mock data replacement strategy, and backend implementation plan for the Chennai One app clone.

## Current Mock Data (mockData.js)
The following data is currently mocked in the frontend:
- Transport modes (Bus, Metro, Train, Auto, Cab)
- Popular routes
- Location suggestions (15 Chennai locations)
- Journey routes with multi-modal options
- Mock tickets (active and past)
- Live tracking data
- Smart city services
- Special offers

## API Contracts

### 1. Journey Planning APIs

#### POST /api/routes/search
Search for available routes between two locations.

**Request:**
```json
{
  "from": "Chennai Central",
  "to": "T Nagar",
  "date": "2025-01-24",
  "time": "10:30"
}
```

**Response:**
```json
{
  "routes": [
    {
      "id": "route_001",
      "modes": ["metro"],
      "duration": "25 min",
      "fare": 40,
      "steps": [
        {
          "mode": "metro",
          "from": "Chennai Central",
          "to": "T Nagar",
          "duration": "25 min",
          "fare": 40,
          "line": "Blue Line"
        }
      ],
      "recommended": true
    }
  ]
}
```

#### GET /api/locations
Get list of available locations for autocomplete.

**Response:**
```json
{
  "locations": ["Chennai Central", "Egmore", "T Nagar", ...]
}
```

### 2. Ticket Booking APIs

#### POST /api/tickets/book
Book a ticket for selected route.

**Request:**
```json
{
  "userId": "user_001",
  "routeId": "route_001",
  "from": "Chennai Central",
  "to": "T Nagar",
  "fare": 1,
  "paymentMethod": "upi",
  "date": "2025-01-24",
  "time": "10:30"
}
```

**Response:**
```json
{
  "ticketId": "TKT_20250124_001",
  "qrCode": "base64_encoded_qr_code",
  "status": "active",
  "bookingDetails": {
    "from": "Chennai Central",
    "to": "T Nagar",
    "mode": "metro",
    "fare": 1,
    "date": "2025-01-24",
    "time": "10:30"
  }
}
```

#### GET /api/tickets/user/:userId
Get all tickets for a user.

**Response:**
```json
{
  "tickets": [
    {
      "id": "TKT_20250124_001",
      "from": "Chennai Central",
      "to": "T Nagar",
      "mode": "metro",
      "fare": 40,
      "date": "2025-01-24",
      "time": "10:30",
      "status": "active",
      "qrCode": "base64_encoded_qr_code"
    }
  ]
}
```

#### GET /api/tickets/:ticketId
Get details of a specific ticket.

**Response:**
```json
{
  "id": "TKT_20250124_001",
  "from": "Chennai Central",
  "to": "T Nagar",
  "mode": "metro",
  "fare": 40,
  "date": "2025-01-24",
  "time": "10:30",
  "status": "active",
  "qrCode": "base64_encoded_qr_code"
}
```

### 3. Smart Services APIs

#### POST /api/smart-services/pay
Pay for smart city services (property tax, water bill, etc).

**Request:**
```json
{
  "userId": "user_001",
  "serviceType": "property_tax",
  "billNumber": "PT2025001234",
  "amount": 5000,
  "paymentMethod": "upi"
}
```

**Response:**
```json
{
  "paymentId": "PAY_20250124_001",
  "status": "success",
  "transactionId": "TXN_123456",
  "receipt": "receipt_url"
}
```

#### GET /api/smart-services/history/:userId
Get payment history for smart services.

**Response:**
```json
{
  "payments": [
    {
      "id": "PAY_20250124_001",
      "serviceType": "property_tax",
      "amount": 5000,
      "date": "2025-01-15",
      "status": "paid"
    }
  ]
}
```

### 4. User Profile APIs

#### GET /api/user/:userId
Get user profile.

**Response:**
```json
{
  "id": "user_001",
  "name": "Rajesh Kumar",
  "email": "rajesh.kumar@email.com",
  "phone": "+91 98765 43210",
  "stats": {
    "totalTrips": 24,
    "totalSpent": 840,
    "totalSaved": 120
  },
  "preferences": {
    "notifications": true,
    "language": "English"
  }
}
```

#### PUT /api/user/:userId
Update user profile.

**Request:**
```json
{
  "name": "Rajesh Kumar",
  "email": "rajesh.kumar@email.com",
  "phone": "+91 98765 43210"
}
```

### 5. Live Tracking API (Optional - can keep mocked)

#### GET /api/tracking/live
Get live tracking data for buses and trains.

**Response:**
```json
{
  "vehicles": [
    {
      "id": "BUS123",
      "type": "bus",
      "route": "21G",
      "currentStop": "Egmore",
      "nextStop": "Nungambakkam",
      "eta": "5 min",
      "occupancy": "moderate"
    }
  ]
}
```

## MongoDB Collections

### 1. users
```javascript
{
  _id: ObjectId,
  userId: String (unique),
  name: String,
  email: String,
  phone: String,
  stats: {
    totalTrips: Number,
    totalSpent: Number,
    totalSaved: Number
  },
  preferences: {
    notifications: Boolean,
    language: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

### 2. tickets
```javascript
{
  _id: ObjectId,
  ticketId: String (unique),
  userId: String,
  from: String,
  to: String,
  mode: String,
  fare: Number,
  date: String,
  time: String,
  status: String, // 'active', 'completed', 'cancelled'
  qrCode: String,
  routeDetails: Object,
  paymentMethod: String,
  createdAt: Date
}
```

### 3. routes
```javascript
{
  _id: ObjectId,
  routeId: String (unique),
  from: String,
  to: String,
  modes: [String],
  steps: [Object],
  duration: String,
  fare: Number,
  active: Boolean,
  createdAt: Date
}
```

### 4. smartServicePayments
```javascript
{
  _id: ObjectId,
  paymentId: String (unique),
  userId: String,
  serviceType: String,
  billNumber: String,
  amount: Number,
  paymentMethod: String,
  status: String,
  transactionId: String,
  date: String,
  createdAt: Date
}
```

### 5. locations
```javascript
{
  _id: ObjectId,
  name: String,
  latitude: Number,
  longitude: Number,
  type: String, // 'station', 'bus_stop', 'landmark'
  active: Boolean
}
```

## Frontend Integration Steps

1. **Create API service file** (`/app/frontend/src/services/api.js`)
   - Centralize all API calls
   - Handle authentication tokens
   - Error handling

2. **Replace mock data imports**
   - Remove `import { mockData } from '../mockData'`
   - Replace with API calls

3. **Update state management**
   - Add loading states
   - Add error states
   - Handle async operations

4. **Add authentication context**
   - Store user session
   - Manage tokens
   - Handle logout

## Backend Implementation Priority

### Phase 1: Core Booking Flow
1. User management (signup/login)
2. Location APIs
3. Route search API
4. Ticket booking API
5. My tickets API

### Phase 2: Additional Features
1. Smart services payment
2. Profile management
3. Payment history
4. QR code generation

### Phase 3: Enhancements (Optional)
1. Live tracking (can remain mocked)
2. Notifications
3. Analytics

## Notes
- All mock data in `mockData.js` will be replaced with real API calls
- QR codes will be generated server-side using a QR library
- Payment integration is currently mocked (can integrate Razorpay later)
- Live tracking can remain simulated for MVP
- Authentication will use JWT tokens
