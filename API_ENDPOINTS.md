# 🌐 GlucoSense - API Endpoints Documentation

## Base URLs

```
Production:  https://api.glucosense.app/v1
Staging:     https://staging-api.glucosense.app/v1
Development: http://localhost:3000/api/v1
```

---

## 🔐 Authentication

All authenticated endpoints require Bearer token:
```
Authorization: Bearer <access_token>
```

---

## 📋 API Endpoints

### Authentication APIs

#### POST /auth/register
Register new user account

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+998901234567",
  "diabetesType": "type1",
  "diagnosisDate": "2020-01-15",
  "birthDate": "1990-05-20"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "usr_123abc",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe"
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIs...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
      "expiresIn": 3600
    }
  }
}
```

#### POST /auth/login
Login with email/password

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Response:** `200 OK` (same as register)

#### POST /auth/refresh-token
Refresh access token

**Request:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

#### POST /auth/logout
Logout and invalidate tokens

#### POST /auth/forgot-password
Request password reset

**Request:**
```json
{
  "email": "user@example.com"
}
```

#### POST /auth/verify-otp
Verify OTP code

**Request:**
```json
{
  "email": "user@example.com",
  "otp": "123456"
}
```

#### POST /auth/reset-password
Reset password with OTP

**Request:**
```json
{
  "email": "user@example.com",
  "otp": "123456",
  "newPassword": "NewSecurePass123!"
}
```

---

### User APIs

#### GET /user/profile
Get current user profile

**Response:** `200 OK`
```json
{
  "id": "usr_123abc",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+998901234567",
  "avatar": "https://cdn.glucosense.app/avatars/usr_123abc.jpg",
  "diabetesType": "type1",
  "diagnosisDate": "2020-01-15",
  "settings": {
    "glucoseUnit": "mmol/L",
    "targetMin": 4.0,
    "targetMax": 7.8
  }
}
```

#### PUT /user/profile
Update user profile

#### DELETE /user/account
Delete user account

#### POST /user/avatar
Upload profile picture

---

### Glucose APIs

#### GET /glucose/current
Get latest glucose reading

**Response:** `200 OK`
```json
{
  "value": 5.5,
  "unit": "mmol/L",
  "timestamp": "2026-01-20T10:30:00Z",
  "source": "cgm",
  "trend": "stable"
}
```

#### GET /glucose/history
Get glucose history

**Query Parameters:**
- `from`: ISO 8601 datetime
- `to`: ISO 8601 datetime
- `limit`: Number (default: 100)
- `offset`: Number (default: 0)

**Response:** `200 OK`
```json
{
  "readings": [
    {
      "id": "glc_123",
      "value": 5.5,
      "unit": "mmol/L",
      "timestamp": "2026-01-20T10:30:00Z",
      "source": "cgm"
    }
  ],
  "pagination": {
    "total": 1000,
    "limit": 100,
    "offset": 0
  }
}
```

#### POST /glucose/manual-entry
Add manual glucose reading

**Request:**
```json
{
  "value": 6.2,
  "unit": "mmol/L",
  "timestamp": "2026-01-20T11:00:00Z",
  "notes": "Before lunch"
}
```

#### GET /glucose/statistics
Get glucose statistics

**Query:** `?period=week|month|3months`

**Response:** `200 OK`
```json
{
  "average": 6.1,
  "highest": 12.3,
  "lowest": 3.8,
  "standardDeviation": 2.1,
  "timeInRange": {
    "veryLow": 2.5,
    "low": 8.0,
    "target": 75.5,
    "high": 12.0,
    "veryHigh": 2.0
  },
  "gmi": 6.8,
  "coefficient": 35
}
```

#### GET /glucose/patterns
Get detected patterns

---

### Meal APIs

#### POST /meals
Log new meal

**Request:**
```json
{
  "name": "Breakfast - Oatmeal",
  "mealType": "breakfast",
  "timestamp": "2026-01-20T08:00:00Z",
  "nutrition": {
    "carbs": 45,
    "protein": 12,
    "fat": 8,
    "calories": 320
  },
  "photo": "base64_encoded_image",
  "notes": "With banana and honey"
}
```

**Response:** `201 Created`

#### GET /meals
Get meal history

**Query:** `?date=2026-01-20&type=breakfast`

#### PUT /meals/:id
Update meal

#### DELETE /meals/:id
Delete meal

#### POST /meals/photo-analysis
Analyze meal photo with AI

**Request:**
```json
{
  "photo": "base64_encoded_image"
}
```

**Response:** `200 OK`
```json
{
  "foodItems": [
    {
      "name": "Oatmeal",
      "confidence": 0.95,
      "nutrition": {
        "carbs": 30,
        "protein": 6,
        "fat": 3,
        "calories": 150
      }
    },
    {
      "name": "Banana",
      "confidence": 0.92,
      "nutrition": {
        "carbs": 27,
        "protein": 1,
        "fat": 0,
        "calories": 105
      }
    }
  ]
}
```

---

### Insulin APIs

#### POST /insulin
Log insulin dose

**Request:**
```json
{
  "insulinType": "rapid",
  "units": 8,
  "timestamp": "2026-01-20T12:00:00Z",
  "injectionSite": "abdomen-left",
  "notes": "Before lunch"
}
```

#### GET /insulin/history
Get insulin history

#### GET /insulin/calculator
Calculate insulin dose

**Query:**
```
?currentGlucose=8.5&targetGlucose=5.5&carbsToEat=60&carbRatio=10&correctionFactor=2
```

**Response:**
```json
{
  "correctionDose": 1.5,
  "mealDose": 6,
  "totalDose": 7.5,
  "recommendation": "Round to 8 units"
}
```

---

### Activity APIs

#### POST /activities
Log activity

**Request:**
```json
{
  "activityType": "running",
  "duration": 30,
  "intensity": "moderate",
  "timestamp": "2026-01-20T17:00:00Z",
  "caloriesBurned": 250
}
```

#### GET /activities/history
Get activity history

---

### Insights APIs

#### GET /insights/daily
Get daily insights

**Response:**
```json
{
  "date": "2026-01-20",
  "highlights": [
    "Great glucose control today! 85% time in range.",
    "Morning spike detected around 9 AM - consider earlier breakfast insulin."
  ],
  "patterns": [
    {
      "type": "morning_spike",
      "description": "Glucose rises 2-3 hours after waking",
      "recommendation": "Try earlier basal insulin or dawn phenomenon management"
    }
  ],
  "glucoScore": 82
}
```

#### GET /insights/weekly
Weekly summary

#### GET /insights/monthly
Monthly trends

#### GET /insights/recommendations
Personalized recommendations

---

### Reports APIs

#### GET /reports/provider
Generate provider report (AGP style)

**Query:** `?from=2026-01-01&to=2026-01-31&format=pdf`

**Response:** PDF file or JSON

#### GET /reports/weekly
Weekly report

#### GET /reports/monthly
Monthly report

#### POST /reports/share
Generate share code for provider

**Request:**
```json
{
  "reportType": "provider",
  "dateRange": {
    "from": "2026-01-01",
    "to": "2026-01-31"
  },
  "expiresIn": 86400
}
```

**Response:**
```json
{
  "shareCode": "ABC123",
  "expiresAt": "2026-01-21T10:00:00Z",
  "accessUrl": "https://provider.glucosense.app/report/ABC123"
}
```

---

### Notification APIs

#### GET /notifications
Get user notifications

#### PUT /notifications/:id/read
Mark as read

#### DELETE /notifications/:id
Delete notification

#### GET /notifications/settings
Get notification preferences

#### PUT /notifications/settings
Update notification preferences

---

### Admin APIs

#### POST /admin/login
Admin login

#### GET /admin/dashboard/stats
Dashboard statistics

**Response:**
```json
{
  "totalUsers": 10500,
  "activeUsers": 7800,
  "newUsersToday": 45,
  "premiumUsers": 2100,
  "totalGlucoseReadings": 5200000,
  "alertsTriggered": 12500
}
```

#### GET /admin/users
List all users

**Query:** `?page=1&limit=50&search=john&status=active`

#### GET /admin/users/:id
User details

#### PUT /admin/users/:id/status
Activate/deactivate user

**Request:**
```json
{
  "status": "active" // or "inactive"
}
```

#### POST /admin/users/:id/reset-password
Send password reset email

#### POST /admin/users/:id/notify
Send notification to user

#### GET /admin/analytics
Analytics data

#### POST /admin/content
Create content (tips, articles)

#### PUT /admin/content/:id
Update content

#### DELETE /admin/content/:id
Delete content

#### GET /admin/logs
System logs

---

## Error Responses

### Standard Error Format
```json
{
  "success": false,
  "error": {
    "code": "INVALID_INPUT",
    "message": "Email is required",
    "details": {
      "field": "email",
      "constraint": "required"
    }
  }
}
```

### Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `INVALID_INPUT` | 400 | Validation error |
| `UNAUTHORIZED` | 401 | Not authenticated |
| `FORBIDDEN` | 403 | Not authorized |
| `NOT_FOUND` | 404 | Resource not found |
| `CONFLICT` | 409 | Resource already exists |
| `RATE_LIMIT` | 429 | Too many requests |
| `SERVER_ERROR` | 500 | Internal server error |

---

## Rate Limiting

- **Anonymous:** 100 requests/hour
- **Authenticated:** 1000 requests/hour
- **Premium:** 5000 requests/hour

**Headers:**
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 997
X-RateLimit-Reset: 1674219600
```

---

## Pagination

List endpoints support pagination:

**Query Parameters:**
```
?page=1&limit=50
```

**Response:**
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 1000,
    "totalPages": 20
  }
}
```

---

## Webhooks (Future)

```
POST /webhooks/glucose-alert
POST /webhooks/new-reading
POST /webhooks/pattern-detected
```

---

**Last Updated:** January 20, 2026
