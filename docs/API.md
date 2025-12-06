---
layout: doc
---

# Panduan API

Panduan lengkap integrasi backend API untuk menyimpan dan memuat konfigurasi dashboard.

## 🚀 Setup Cepat

### 1. Konfigurasi Environment

Buat file `.env` di root project:

```bash
VITE_API_URL=http://localhost:3000/api
```

### 2. Install Dependencies

```bash
npm install axios
```

### 3. Jalankan Backend Example

```bash
# Install dependencies backend
npm install express cors body-parser

# Jalankan server
node backend-example.js
```

Server akan berjalan di `http://localhost:3000`

## 📡 API Endpoints

### Simpan Dashboard

**Endpoint:** `POST /api/dashboard/save`

**Request Body:**
```typescript
{
  pageId: string
  pageName: string
  widgets: Widget[]
  layoutMode?: 'grid' | 'flex'
}
```

**Response:**
```typescript
{
  success: true,
  message: "Dashboard berhasil disimpan",
  data: {
    pageId: string,
    savedAt: string
  }
}
```

**Contoh Penggunaan:**
```typescript
import { saveDashboardPage } from '@/services/api'

const response = await saveDashboardPage({
  pageId: 'dashboard',
  pageName: 'My Dashboard',
  widgets: widgets,
  layoutMode: 'grid'
})
```

### Load Dashboard

**Endpoint:** `GET /api/dashboard/load/:pageId`

**Parameters:**
- `pageId` - ID halaman dashboard

**Response:**
```typescript
{
  success: true,
  data: {
    pageId: string,
    pageName: string,
    widgets: Widget[],
    layoutMode: 'grid' | 'flex'
  }
}
```

**Contoh Penggunaan:**
```typescript
import { loadDashboardPage } from '@/services/api'

const dashboard = await loadDashboardPage('dashboard')
```

### Hapus Dashboard

**Endpoint:** `DELETE /api/dashboard/:pageId`

**Parameters:**
- `pageId` - ID halaman dashboard

**Response:**
```typescript
{
  success: true,
  message: "Dashboard berhasil dihapus"
}
```

### List Semua Pages

**Endpoint:** `GET /api/dashboard/pages`

**Response:**
```typescript
{
  success: true,
  data: [
    {
      pageId: string,
      pageName: string,
      updatedAt: string
    }
  ]
}
```

### Health Check

**Endpoint:** `GET /api/health`

**Response:**
```typescript
{
  status: "ok",
  timestamp: string
}
```

## 🔧 Service API

### API Client

File: `src/services/api.ts`

```typescript
import axios from 'axios'

// Axios instance dengan base config
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Tambah auth token jika ada
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle error global
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)
```

### Fungsi API

**saveDashboardPage**
```typescript
export async function saveDashboardPage(data: DashboardSaveRequest) {
  try {
    const response = await apiClient.post('/dashboard/save', data)
    return response.data
  } catch (error) {
    throw new Error('Gagal menyimpan dashboard')
  }
}
```

**loadDashboardPage**
```typescript
export async function loadDashboardPage(pageId: string) {
  try {
    const response = await apiClient.get(`/dashboard/load/${pageId}`)
    return response.data
  } catch (error) {
    throw new Error('Gagal memuat dashboard')
  }
}
```

**deleteDashboardPage**
```typescript
export async function deleteDashboardPage(pageId: string) {
  try {
    const response = await apiClient.delete(`/dashboard/${pageId}`)
    return response.data
  } catch (error) {
    throw new Error('Gagal menghapus dashboard')
  }
}
```

## 🔐 Authentication

### Token-Based Auth

Tambahkan token ke localStorage:

```typescript
// Login
const token = await login(username, password)
localStorage.setItem('token', token)

// Token otomatis ditambahkan ke setiap request
// via interceptor
```

### API dengan Auth

```typescript
// Request akan include header:
// Authorization: Bearer <token>

const response = await saveDashboardPage(data)
```

## 🌐 CORS Configuration

Backend harus enable CORS untuk frontend:

```javascript
// backend-example.js
const cors = require('cors')

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
```

## 📊 Error Handling

### Client-Side Error Handling

```typescript
try {
  await saveDashboardPage(data)
  toast.success('Dashboard berhasil disimpan!')
} catch (error) {
  toast.error('Gagal menyimpan dashboard')
  console.error(error)
}
```

### Server-Side Error Response

```typescript
{
  success: false,
  error: "Error message",
  statusCode: 400
}
```

## 🔄 Loading States

### Dengan React State

```typescript
const [loading, setLoading] = useState(false)
const [error, setError] = useState<string | null>(null)

async function handleSave() {
  setLoading(true)
  setError(null)
  
  try {
    await saveDashboardPage(data)
  } catch (err) {
    setError('Gagal menyimpan')
  } finally {
    setLoading(false)
  }
}
```

### UI Loading State

```typescript
<Button 
  onClick={handleSave} 
  disabled={loading}
>
  {loading ? 'Menyimpan...' : 'Simpan Dashboard'}
</Button>
```

## 🧪 Testing API

### Dengan cURL

```bash
# Simpan dashboard
curl -X POST http://localhost:3000/api/dashboard/save \
  -H "Content-Type: application/json" \
  -d '{
    "pageId": "dashboard",
    "pageName": "Test Dashboard",
    "widgets": []
  }'

# Load dashboard
curl http://localhost:3000/api/dashboard/load/dashboard
```

### Dengan Postman

1. Import collection dari `docs/postman/`
2. Set environment variable `API_URL`
3. Test semua endpoints

## 🚀 Production Deployment

### Environment Variables

```bash
# Production
VITE_API_URL=https://api.yourdomain.com/api
NODE_ENV=production
```

### Backend Requirements

- Node.js 18+
- Express.js
- Database (PostgreSQL/MongoDB)
- HTTPS enabled
- CORS configured
- Rate limiting
- Authentication

### API Monitoring

Monitor API dengan tools:
- Sentry - Error tracking
- New Relic - Performance monitoring
- Datadog - Infrastructure monitoring

## 📝 Best Practices

### 1. Error Handling
```typescript
// ✅ Good
try {
  const data = await api()
  return data
} catch (error) {
  logger.error(error)
  throw new ApiError('User friendly message')
}

// ❌ Bad
const data = await api() // No error handling
```

### 2. Loading States
```typescript
// ✅ Good
const [loading, setLoading] = useState(false)
if (loading) return <Spinner />

// ❌ Bad
// No loading indicator
```

### 3. Retry Logic
```typescript
// ✅ Good
const response = await retry(() => api(), { 
  retries: 3,
  delay: 1000 
})

// ❌ Bad
const response = await api() // Single attempt
```

## 🐛 Troubleshooting

### CORS Error

**Problem:** `Access-Control-Allow-Origin` error

**Solution:**
```javascript
// Backend
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}))
```

### Network Error

**Problem:** Request timeout atau network error

**Solution:**
1. Check backend server running
2. Check `VITE_API_URL` di `.env`
3. Check network tab di DevTools
4. Increase timeout: `timeout: 30000`

### 401 Unauthorized

**Problem:** Authentication gagal

**Solution:**
1. Check token valid
2. Check token di localStorage
3. Login ulang untuk refresh token

## 📚 Resources

- [Axios Documentation](https://axios-http.com/docs/intro)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [REST API Best Practices](https://restfulapi.net/)

---

**Terakhir Update:** 2024-01-16  
**Versi:** 1.2.0