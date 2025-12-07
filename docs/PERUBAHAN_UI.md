---
layout: doc
---

# Perubahan UI/UX

Dokumentasi perubahan UI/UX terbaru pada Dynamic Dashboard.

## ✨ Perubahan Terbaru

### 1. Placeholder Widget dengan Border Dashed

**Fitur Baru**: Kotak placeholder dengan border garis-garis dan icon plus (+) di tengah.

**Lokasi**: Muncul di setiap halaman dashboard sebagai slot terakhir di grid/flex layout.

**Cara Kerja**:
- Kotak dengan border dashed (garis putus-putus)
- Icon plus (+) besar di tengah
- Text "Tambah Widget"
- Hover effect untuk visual feedback

**Klik untuk menampilkan menu pilihan widget**:
- Chart - Visualisasi data
- Table - Tabel data
- Form - Input form
- Buttons - Action buttons
- Dialog - Modal popup
- Text - Rich content
- Stats - Metric cards

### 2. Chart dengan Table di Bawah

**Fitur Baru**: Widget chart sekarang bisa menampilkan table data di bawah diagram.

**Struktur**:
```
┌─────────────────────────┐
│     Chart (Diagram)     │
│                         │
│    [Visualisasi Data]   │
│                         │
├─────────────────────────┤
│     Table (Tabel)       │
│                         │
│  Tab 1 │ Tab 2 │ Tab 3 │
│  ─────────────────────  │
│  │ Col 1 │ Col 2 │      │
│  │ Data  │ Data  │      │
│  └───────┴───────┘      │
└─────────────────────────┘
```

**Kapan Digunakan**:
- Chart widget yang memiliki property `tabs`
- Menampilkan detail data yang divisualisasikan
- Multi-tab untuk berbagai perspektif data

### 3. Menu Pilih Widget yang Lebih Baik

**Perbaikan**:
- Modal popup centered di tengah layar
- Backdrop overlay untuk fokus
- Deskripsi singkat setiap widget
- Icon yang jelas untuk setiap tipe
- Hover effect yang smooth

## 🎨 UI Components Baru

### AddWidgetPlaceholder

**File**: `src/components/dashboard/AddWidgetPlaceholder.tsx`

**Props**:
```typescript
interface AddWidgetPlaceholderProps {
  onAddWidget: (type: WidgetType) => void;
}
```

**Penggunaan**:
```typescript
<AddWidgetPlaceholder onAddWidget={handleAddWidget} />
```

### ChartWithTableWidget

**File**: `src/components/dashboard/ChartWithTableWidget.tsx`

**Props**:
```typescript
interface ChartWithTableWidgetProps {
  widget: ChartWidget & {
    tabs?: TableTab[];
  };
  onAddTab?: (widgetId: string) => void;
}
```

**Penggunaan**:
```typescript
<ChartWithTableWidget 
  widget={chartWithTableData} 
  onAddTab={handleAddTab} 
/>
```

## 📊 Contoh Data

### Chart dengan Table

```typescript
{
  id: "chart-1",
  type: "chart",
  chartType: "bar",
  title: "Monthly Sales",
  data: [
    { name: "Jan", value: 4000 },
    { name: "Feb", value: 3000 },
    // ...
  ],
  tabs: [
    {
      id: "details",
      label: "Detail Penjualan",
      columns: ["Bulan", "Target", "Aktual", "Persentase"],
      data: [
        { bulan: "Jan", target: "5000", aktual: "4000", persentase: "80%" },
        // ...
      ]
    },
    {
      id: "summary",
      label: "Ringkasan",
      columns: ["Metrik", "Nilai"],
      data: [
        { metrik: "Total Penjualan", nilai: "27,500" },
        // ...
      ]
    }
  ]
}
```

## 🎯 Interaksi User

### Menambah Widget Baru

1. Lihat placeholder box dengan border dashed
2. Klik pada box
3. Menu popup muncul di tengah
4. Pilih tipe widget
5. Widget langsung ditambahkan

### Melihat Chart dengan Table

1. Chart ditampilkan di bagian atas
2. Scroll ke bawah untuk lihat table
3. Switch antara tabs untuk melihat data berbeda
4. Klik "Tambah Tab" untuk menambah tab baru (jika tersedia)

## 🎨 Styling

### Placeholder Box

```css
/* Border dashed dengan hover effect */
border: 2px dashed border-muted-foreground/30
hover:border-muted-foreground/50
hover:bg-accent/5

/* Icon plus dengan efek scale */
group-hover:scale-110
```

### Menu Popup

```css
/* Centered dengan backdrop */
position: fixed
left: 50%
top: 50%
transform: translate(-50%, -50%)

/* Shadow dan border */
shadow-xl
border
rounded-lg
```

## 📱 Responsive Behavior

### Mobile (< 640px)
- Placeholder full width
- Menu popup centered dengan max-width
- Chart dan table stacked vertically

### Tablet (640-1024px)
- Placeholder 50% width di grid mode
- Menu popup tetap centered

### Desktop (> 1024px)
- Placeholder 33% width di grid mode
- Menu popup dengan width optimal

## 🔧 Customization

### Ubah Border Style

```typescript
// Di AddWidgetPlaceholder.tsx
className="border-2 border-dashed border-primary/50"
```

### Ubah Icon Size

```typescript
// Di AddWidgetPlaceholder.tsx
<Plus className="h-12 w-12" /> // Ubah dari h-8 w-8
```

### Tambah Widget Type Baru

```typescript
// Di widgetTypes array
{
  type: "newtype" as const,
  label: "New Widget",
  icon: NewIcon,
}

// Tambah description
function getWidgetDescription(type) {
  const descriptions = {
    // ...
    newtype: "Description here",
  };
  return descriptions[type];
}
```

## ✅ Benefits

### User Experience
- ✅ Lebih intuitif untuk menambah widget
- ✅ Visual feedback yang jelas
- ✅ Tidak perlu cari tombol "Add Widget"
- ✅ Context-aware (selalu ada slot untuk widget baru)

### Data Visualization
- ✅ Chart dan table terintegrasi
- ✅ Detail data langsung tersedia
- ✅ Multi-tab untuk berbagai perspektif
- ✅ Space-efficient

### Developer Experience
- ✅ Komponen reusable
- ✅ Type-safe dengan TypeScript
- ✅ Easy to extend
- ✅ Clean separation of concerns

---

**Tanggal**: 2024-01-16  
**Versi**: 1.3.0  
**Status**: ✅ Implemented
