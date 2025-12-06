---
layout: doc
---

# Panduan Lengkap Dynamic Dashboard

Panduan lengkap penggunaan Dynamic Dashboard dengan fitur drag-and-drop, resizable widgets, dan multiple layout modes.

## 🚀 Quick Start

### Instalasi

```bash
# Clone repository
git clone https://github.com/yourusername/dynamic-dashboard.git
cd dynamic-dashboard

# Install dependencies
npm install

# Jalankan development server
npm run dev
# Buka http://localhost:5173
```

### Penggunaan Pertama Kali

1. **Buka aplikasi** di browser Anda
2. **Navigasi ke halaman Dashboard** menggunakan sidebar
3. **Pilih mode layout** dengan tombol `[Grid]` atau `[Flex]`
4. **Tambah widget** dengan klik tombol `+ Tambah Widget`
5. **Atur widget** dengan drag & drop atau resize
6. **Simpan perubahan** dengan tombol `Simpan Dashboard`

## 📐 Layout Modes

### Grid Layout

Layout grid cocok untuk dashboard dengan multiple widget kecil.

**Karakteristik:**
- 1 kolom (mobile) → 2 kolom (tablet) → 3 kolom (desktop)
- Drag widget ke semua arah (2D)
- Custom width untuk setiap widget
- Responsive otomatis

**Kapan Menggunakan:**
- Dashboard dengan banyak widget
- Monitoring metrics
- Data visualization

### Flex Layout

Layout flex cocok untuk form dan tabel lebar.

**Karakteristik:**
- Full-width vertical stacking
- Drag hanya atas/bawah (1D)
- Semua widget lebar penuh
- Better reading flow

**Kapan Menggunakan:**
- Form input panjang
- Tabel data lebar
- Content-heavy pages

### Beralih Antar Layout

```typescript
// Klik tombol di header
[Grid] [Flex]

// Atau programmatically
handleLayoutChange(pageId, 'flex')
```

## 🎨 Widget Management

### Menambah Widget

1. Klik tombol `+ Tambah Widget`
2. Pilih tipe widget:
   - 📊 Chart - Visualisasi data
   - 📋 Table - Data tabular
   - 📝 Form - Input form
   - 🔘 Button - Action buttons
   - 💬 Dialog - Modal popup
   - 📄 Text - Rich content
   - 📈 Stats - Metric cards

3. Widget akan muncul di dashboard
4. Atur posisi dan ukuran sesuai kebutuhan

### Resize Widget

**Via Dialog:**
1. Hover pada widget
2. Klik icon resize (⤢)
3. Masukkan width (200-2000px)
4. Masukkan height (200-2000px)
5. Klik "Terapkan"

**Batasan:**
- Min width: 200px
- Max width: 2000px
- Min height: 200px
- Max height: 2000px
- Grid mode: width custom, height custom
- Flex mode: width full (100%), height custom

### Reorder Widget

**Drag & Drop:**
1. Hover pada widget
2. Klik dan drag handle (⋮⋮)
3. Pindahkan ke posisi yang diinginkan
4. Drop untuk menempatkan

**Grid Mode:**
- Drag ke semua arah
- Widget otomatis reflow
- Responsive layout maintained

**Flex Mode:**
- Drag hanya vertikal (atas/bawah)
- Order matters untuk reading flow

### Menghapus Widget

1. Hover pada widget
2. Klik icon hapus (✕)
3. Widget langsung dihapus
4. Tidak ada undo (simpan jika penting)

## 💾 Menyimpan & Loading

### Simpan Dashboard

```typescript
// Klik tombol "Simpan Dashboard"
// Atau programmatically:
import { saveDashboardPage } from '@/services/api'

await saveDashboardPage({
  pageId: 'dashboard',
  pageName: 'My Dashboard',
  widgets: widgets,
  layoutMode: 'grid'
})
```

**Response:**
- ✅ Success toast: "Dashboard berhasil disimpan!"
- ❌ Error toast: "Gagal menyimpan dashboard"

### Loading Dashboard

Dashboard otomatis di-load saat aplikasi start. Data tersimpan di:

1. **LocalStorage** - Untuk development
2. **Backend API** - Untuk production
3. **Default State** - Jika tidak ada data tersimpan

## 🎯 Widget Types

### 1. Chart Widget

Visualisasi data dengan berbagai tipe chart.

**Tipe Chart:**
- Line Chart - Trend data
- Bar Chart - Perbandingan nilai
- Pie Chart - Proporsi data
- Area Chart - Volume data

**Contoh:**
```typescript
{
  type: 'chart',
  chartType: 'bar',
  title: 'Sales Overview',
  data: [
    { name: 'Jan', value: 100 },
    { name: 'Feb', value: 200 },
    { name: 'Mar', value: 150 }
  ]
}
```

### 2. Table Widget

Tabel dengan multiple tabs dan data dinamis.

**Fitur:**
- Multiple tabs
- Sortable columns
- Responsive design

**Contoh:**
```typescript
{
  type: 'table',
  title: 'User Data',
  tabs: ['Active', 'Inactive'],
  data: {
    Active: [
      { id: 1, name: 'John', status: 'Active' }
    ]
  }
}
```

### 3. Form Widget

Form input dengan berbagai tipe field.

**Field Types:**
- Text input
- Email input
- Select dropdown
- Checkbox
- Switch toggle
- Slider
- Radio buttons

**Contoh:**
```typescript
{
  type: 'form',
  title: 'User Settings',
  fields: [
    { type: 'text', label: 'Name', value: '' },
    { type: 'email', label: 'Email', value: '' }
  ]
}
```

### 4. Button Widget

Action buttons dengan multiple variants.

**Variants:**
- Default - Button standar
- Destructive - Action berbahaya
- Outline - Outline style
- Secondary - Action sekunder
- Ghost - Minimal style
- Link - Link style

### 5. Dialog Widget

Modal popup dengan konten custom.

**Fitur:**
- Customizable content
- Close button
- Overlay backdrop
- Keyboard accessible (ESC to close)

### 6. Text Widget

Rich text content dengan variants.

**Variants:**
- Default - Text biasa
- Success - Pesan sukses (hijau)
- Warning - Peringatan (kuning)
- Error - Error message (merah)

### 7. Stats Widget

Metric cards dengan trends dan icons.

**Fitur:**
- Large number display
- Trend indicator (↑ naik / ↓ turun)
- Custom icons
- Color coding

## 🔧 Konfigurasi

### Environment Variables

Buat file `.env` di root project:

```bash
VITE_API_URL=http://localhost:3000/api
```

### Backend API

Jalankan backend example:

```bash
# Install dependencies backend
npm install express cors body-parser

# Jalankan server
node backend-example.js
# Server berjalan di http://localhost:3000
```

**Endpoints:**
- `POST /api/dashboard/save` - Simpan dashboard
- `GET /api/dashboard/load/:pageId` - Load dashboard
- `DELETE /api/dashboard/:pageId` - Hapus dashboard
- `GET /api/dashboard/pages` - List semua pages

## 🎨 Customization

### Custom Widget

Buat widget custom sendiri:

```typescript
// src/components/dashboard/widgets/CustomWidget.tsx
interface CustomWidgetProps {
  title: string
  data: any
}

export function CustomWidget({ title, data }: CustomWidgetProps) {
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div>{/* Custom content */}</div>
    </div>
  )
}
```

Register di widget factory:

```typescript
// src/components/dashboard/WidgetFactory.tsx
case 'custom':
  return <CustomWidget {...widget} />
```

### Custom Styling

Gunakan Tailwind classes atau CSS custom:

```typescript
<div className="bg-blue-500 text-white p-4 rounded-lg">
  Custom styled widget
</div>
```

## 📱 Responsive Design

Dashboard otomatis responsive di semua device:

**Breakpoints:**
- Mobile: < 640px (1 kolom)
- Tablet: 640px - 1024px (2 kolom)
- Desktop: > 1024px (3 kolom)

**Tips:**
- Gunakan Grid untuk desktop
- Gunakan Flex untuk mobile forms
- Test di berbagai ukuran layar

## 🐛 Troubleshooting

### Layout Tidak Berubah

**Solusi:**
1. Clear browser cache
2. Restart dev server
3. Check console untuk error

### Drag & Drop Tidak Bekerja

**Solusi:**
1. Pastikan hover pada widget untuk melihat handle (⋮⋮)
2. Pastikan widget ID unik
3. Check DnD Kit version compatibility

### Tombol Simpan Error

**Solusi:**
1. Jalankan backend: `node backend-example.js`
2. Check file `.env` sudah configured
3. Check network tab di browser DevTools
4. Pastikan CORS enabled di backend

### Widget Tidak Muncul

**Solusi:**
1. Check widget type terdaftar di WidgetFactory
2. Check props widget sudah benar
3. Check console untuk error
4. Pastikan import statement benar

## 🚀 Performance Tips

### Optimasi Rendering

```typescript
// Gunakan React.memo untuk widget
export const ChartWidget = React.memo(({ data }) => {
  // ...
})

// Gunakan useMemo untuk data heavy
const processedData = useMemo(() => {
  return processData(rawData)
}, [rawData])
```

### Code Splitting

```typescript
// Lazy load widget yang jarang digunakan
const HeavyWidget = lazy(() => import('./HeavyWidget'))

<Suspense fallback={<Loading />}>
  <HeavyWidget />
</Suspense>
```

## 📚 Resources

- [API Reference](/API) - Dokumentasi API lengkap
- [Layout Guide](/LAYOUT) - Detail sistem layout
- [Widget Guide](/WIDGETS) - Referensi semua widget
- [Customization](/KUSTOMISASI) - Panduan kustomisasi

## 🤝 Kontribusi

Tertarik berkontribusi? Ikuti langkah berikut:

1. Fork repository
2. Buat branch fitur (`git checkout -b fitur-baru`)
3. Commit perubahan (`git commit -m 'Tambah fitur baru'`)
4. Push ke branch (`git push origin fitur-baru`)
5. Buat Pull Request

## 📄 Lisensi

MIT License - Bebas digunakan untuk project Anda!

---

**Versi:** 1.2.0  
**Terakhir Update:** 2024-01-16  
**Status:** Production Ready ✅