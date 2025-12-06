---
layout: doc
---

# Panduan Widget

Referensi lengkap semua tipe widget yang tersedia.

## 📊 Chart Widget

### Tipe Chart
- **Line Chart**: Trend data overtime
- **Bar Chart**: Perbandingan nilai
- **Pie Chart**: Proporsi data
- **Area Chart**: Volume data

### Contoh
```typescript
{
  type: 'chart',
  chartType: 'bar',
  title: 'Penjualan Bulanan',
  data: [
    { name: 'Jan', value: 4000 },
    { name: 'Feb', value: 3000 },
    { name: 'Mar', value: 5000 }
  ]
}
```

## 📋 Table Widget

### Fitur
- Multiple tabs
- Sortable columns
- Responsive design
- Custom styling

### Contoh
```typescript
{
  type: 'table',
  title: 'Data Pengguna',
  tabs: ['Aktif', 'Tidak Aktif'],
  data: {
    'Aktif': [
      { id: 1, nama: 'John', status: 'Aktif' }
    ]
  }
}
```

## 📝 Form Widget

### Field Types
- Text input
- Email input
- Select dropdown
- Checkbox
- Switch toggle
- Slider
- Radio buttons

### Contoh
```typescript
{
  type: 'form',
  title: 'Pengaturan User',
  fields: [
    { type: 'text', label: 'Nama', value: '' },
    { type: 'email', label: 'Email', value: '' },
    { type: 'checkbox', label: 'Subscribe', checked: false }
  ]
}
```

## 🔘 Button Widget

### Variants
- `default`: Button standar
- `destructive`: Action berbahaya (merah)
- `outline`: Outline style
- `secondary`: Action sekunder
- `ghost`: Minimal style
- `link`: Link style

### Contoh
```typescript
{
  type: 'button',
  title: 'Action Buttons',
  buttons: [
    { label: 'Simpan', variant: 'default' },
    { label: 'Hapus', variant: 'destructive' }
  ]
}
```

## 💬 Dialog Widget

### Fitur
- Modal popup
- Custom content
- Close button
- Keyboard accessible (ESC)

### Contoh
```typescript
{
  type: 'dialog',
  title: 'Konfirmasi',
  content: 'Apakah Anda yakin?',
  actions: ['Batal', 'Ya']
}
```

## 📄 Text Widget

### Variants
- `default`: Text biasa
- `success`: Hijau (sukses)
- `warning`: Kuning (peringatan)
- `error`: Merah (error)

### Contoh
```typescript
{
  type: 'text',
  variant: 'success',
  content: 'Operasi berhasil!'
}
```

## 📈 Stats Widget

### Fitur
- Large number display
- Trend indicator (↑↓)
- Custom icons
- Color coding

### Contoh
```typescript
{
  type: 'stats',
  title: 'Total Pengguna',
  value: '12,345',
  trend: '+12%',
  icon: 'users'
}
```

---

**Total Widget Types**: 7  
**Terakhir Update**: 2024-01-16
