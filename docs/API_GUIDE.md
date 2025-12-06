# API Integration Guide

## Overview

Dynamic Dashboard menyediakan integrasi lengkap dengan backend API menggunakan Axios untuk menyimpan dan memuat konfigurasi dashboard.

## Setup

### 1. Konfigurasi Environment Variables

Buat file `.env` di root project:

```bash
VITE_API_URL=http://localhost:3000/api
```

### 2. Install Dependencies

```bash
npm install axios
```

## API Endpoints

### Save Dashboard Page

Simpan konfigurasi widget untuk halaman tertentu.

**Endpoint:** `POST /api/dashboard/save`

**Request Body:**
```json
{
  "pageId": "dashboard",
  "pageName": "Main Dashboard",
  "widgets": [
    {
      "id": "widget-1",
      "type": "chart",
      "chartType": "bar",
      "title": "Sales Data",
      "data": [
        { "name": "Jan", "value": 100 },
        { "name": "Feb", "value": 200 }
      ],
      "size": {
        "width": 400,
        "height": 300
      }
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Dashboard saved successfully",
  "data": {
    "id": "dashboard",
    "pageId": "dashboard",
    "savedAt": "2024-01-15T10:30:00Z"
  }
}
```

### Save Full Configuration

Simpan seluruh konfigurasi dashboard termasuk sidebar dan semua pages.

**Endpoint:** `POST /api/dashboard/save-config`

**Request Body:**
```json
{
  "sidebar": [
    {
      "id": "home",
      "label": "Home",
      "icon": "Home",
      "path": "/"
    }
  ],
  "pages": [
    {
      "id": "home",
      "title": "Home",
      "path": "/",
      "widgets": []
    }
  ]
}
```

### Load Configuration

Muat konfigurasi dashboard yang tersimpan.

**Endpoint:** `GET /api/dashboard/config`

**Response:**
```json
{
  "success": true,
  "data": {
    "sidebar": [...],
    "pages": [...]
  }
}
```

### Load Dashboard Page

Muat konfigurasi untuk halaman tertentu.

**Endpoint:** `GET /api/dashboard/page/:pageId`

**Response:**
```json
{
  "success": true,
  "data": {
    "pageId": "dashboard",
    "pageName": "Main Dashboard",
    "widgets": [...],
    "savedAt": "2024-01-15T10:30:00Z"
  }
}
```

### Delete Dashboard Page

Hapus konfigurasi halaman.

**Endpoint:** `DELETE /api/dashboard/page/:pageId`

**Response:**
```json
{
  "success": true,
  "message": "Dashboard page deleted successfully"
}
```

### List All Pages

Dapatkan daftar semua halaman yang tersimpan.

**Endpoint:** `GET /api/dashboard/pages`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "pageId": "dashboard",
      "pageName": "Main Dashboard",
      "widgetCount": 5,
      "savedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

## Menggunakan API Service

### Import API Service

```typescript
import { saveDashboardPage, loadDashboardConfig } from '@/services/api';
```

### Menyimpan Dashboard

```typescript
const handleSave = async () => {
  try {
    const response = await saveDashboardPage({
      pageId: page.id,
      pageName: page.title,
      widgets: widgets,
    });
    
    if (response.success) {
      console.log('Dashboard saved!');
    }
  } catch (error) {
    console.error('Error saving dashboard:', error);
  }
};
```

### Memuat Dashboard

```typescript
const handleLoad = async () => {
  try {
    const response = await loadDashboardConfig();
    
    if (response.success && response.data) {
      setConfig(response.data);
    }
  } catch (error) {
    console.error('Error loading dashboard:', error);
  }
};
```

## Running Backend Example

### Setup

1. Install dependencies untuk backend example:

```bash
npm install express cors body-parser
```

2. Jalankan server backend:

```bash
node backend-example.js
```

Server akan berjalan di `http://localhost:3000`

### Testing API

Gunakan curl atau Postman untuk testing:

```bash
# Save dashboard
curl -X POST http://localhost:3000/api/dashboard/save \
  -H "Content-Type: application/json" \
  -d '{
    "pageId": "test",
    "pageName": "Test Page",
    "widgets": []
  }'

# Load configuration
curl http://localhost:3000/api/dashboard/config

# Health check
curl http://localhost:3000/api/health
```

## Authentication

API service sudah dilengkapi dengan interceptor untuk authentication token.

### Menyimpan Token

```typescript
localStorage.setItem('auth_token', 'your_token_here');
```

Token akan otomatis ditambahkan ke header request:

```
Authorization: Bearer your_token_here
```

### Custom Headers

Edit `src/services/api.ts` untuk menambahkan custom headers:

```typescript
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'X-Custom-Header': 'value',
  },
});
```

## Error Handling

API service menangani error dengan baik:

```typescript
try {
  const response = await saveDashboardPage(payload);
} catch (error) {
  if (error instanceof Error) {
    // Handle specific error
    console.error(error.message);
  }
}
```

### Error Types

- **400 Bad Request**: Data tidak valid
- **401 Unauthorized**: Token tidak valid atau expired
- **404 Not Found**: Resource tidak ditemukan
- **500 Internal Server Error**: Error di server

## Production Deployment

### Backend Requirements

Untuk production, ganti in-memory storage dengan database:

1. **MongoDB**
```javascript
const mongoose = require('mongoose');

const DashboardSchema = new mongoose.Schema({
  pageId: String,
  pageName: String,
  widgets: Array,
  savedAt: Date
});

const Dashboard = mongoose.model('Dashboard', DashboardSchema);
```

2. **PostgreSQL**
```sql
CREATE TABLE dashboards (
  id SERIAL PRIMARY KEY,
  page_id VARCHAR(255) UNIQUE,
  page_name VARCHAR(255),
  widgets JSONB,
  saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Environment Variables

Set production environment variables:

```bash
# Production
VITE_API_URL=https://api.yourdomain.com/api
NODE_ENV=production
```

### CORS Configuration

Update CORS untuk production:

```javascript
app.use(cors({
  origin: ['https://yourdomain.com'],
  credentials: true
}));
```

## Advanced Features

### Request Interceptor

Tambahkan custom logic sebelum request:

```typescript
api.interceptors.request.use(
  (config) => {
    // Add timestamp
    config.headers['X-Request-Time'] = new Date().toISOString();
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
```

### Response Interceptor

Handle response secara global:

```typescript
api.interceptors.response.use(
  (response) => {
    // Log successful requests
    console.log('API call successful:', response.config.url);
    return response;
  },
  (error) => {
    // Handle errors globally
    if (error.response?.status === 401) {
      // Redirect to login
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### Retry Logic

Tambahkan retry untuk request yang gagal:

```typescript
import axios from 'axios';

const axiosRetry = require('axios-retry');

axiosRetry(api, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) => {
    return error.response?.status === 503;
  }
});
```

## Testing

### Unit Testing API Calls

```typescript
import { saveDashboardPage } from '@/services/api';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

test('should save dashboard successfully', async () => {
  mockedAxios.create.mockReturnThis();
  mockedAxios.post.mockResolvedValue({
    data: { success: true }
  });

  const result = await saveDashboardPage({
    pageId: 'test',
    pageName: 'Test',
    widgets: []
  });

  expect(result.success).toBe(true);
});
```

## Troubleshooting

### CORS Error

Jika mendapat CORS error, pastikan backend mengizinkan origin frontend:

```javascript
app.use(cors({
  origin: 'http://localhost:5173'
}));
```

### Connection Timeout

Increase timeout di axios config:

```typescript
const api = axios.create({
  timeout: 30000, // 30 seconds
});
```

### Network Error

Check apakah backend berjalan dan URL benar:

```bash
# Test backend health
curl http://localhost:3000/api/health
```

## Best Practices

1. **Gunakan TypeScript interfaces** untuk type safety
2. **Handle errors gracefully** dengan try-catch
3. **Show user feedback** menggunakan toast notifications
4. **Validate data** sebelum mengirim ke backend
5. **Use loading states** untuk UX yang lebih baik
6. **Implement retry logic** untuk request yang gagal
7. **Cache responses** untuk mengurangi API calls
8. **Use environment variables** untuk konfigurasi

## Support

Untuk pertanyaan atau issues, silakan buka issue di repository atau hubungi tim developer.