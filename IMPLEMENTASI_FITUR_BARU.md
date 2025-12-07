# Implementasi Fitur Baru - Dynamic Dashboard

## Overview

Dokumen ini merangkum implementasi 4 fitur baru yang telah ditambahkan ke Dynamic Dashboard:

1. ✅ Table widget dengan lebar 100% (full-width)
2. ✅ Pembatasan lebar maksimal widget (tidak melebihi layar)
3. ✅ Dialog form untuk menambah tab baru
4. ✅ Struktur data dinamis untuk relational database

---

## 🎯 Fitur 1: Table Widget Full-Width (100%)

### Apa yang Diimplementasikan

- Property `fullWidth` ditambahkan ke semua tipe widget
- Table widget secara default menggunakan `fullWidth: true`
- Widget full-width menggunakan CSS class `col-span-full` untuk mengambil seluruh lebar grid
- Widget lain akan bergeser ke baris berikutnya

### File yang Diubah

- `src/types/dashboard.ts` - Tambah property `fullWidth?: boolean`
- `src/components/dashboard/DraggableWidget.tsx` - Logic untuk handle full-width
- `src/data/sampleData.ts` - Update sample data dengan `fullWidth: true`

### Contoh Penggunaan

```typescript
const tableWidget: TableWidget = {
  id: "table-1",
  type: "table",
  title: "Customer Data",
  fullWidth: true, // Widget akan mengambil 100% lebar
  tabs: [...]
};
```

### CSS Implementation

```typescript
// DraggableWidget.tsx
const containerClassName = cn(
  "relative group h-full",
  isFullWidth && "col-span-full w-full", // Full width styling
  layoutMode === "flex" && "w-full",
  isDragging && "z-50 shadow-2xl ring-2 ring-primary",
);
```

---

## 🎯 Fitur 2: Pembatasan Lebar Maksimal Widget

### Apa yang Diimplementasikan

- Widget tidak dapat melebihi lebar viewport/layar
- Auto-resize saat window di-resize
- Constraint otomatis saat resize widget
- Responsive di semua ukuran layar (desktop, tablet, mobile)

### File yang Diubah

- `src/components/dashboard/DraggableWidget.tsx` - Max-width logic & resize listener
- `src/App.tsx` - Constraint pada resize handler
- `src/utils/database.ts` - Helper function `enforceMaxWidth()`

### Implementation Detail

```typescript
// DraggableWidget.tsx - Dynamic max-width tracking
const [maxWidth, setMaxWidth] = useState<number>(window.innerWidth);

useEffect(() => {
  const handleResize = () => {
    setMaxWidth(window.innerWidth);
  };
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);

// Apply max-width to style
const style = {
  width: isFullWidth
    ? "100%"
    : layoutMode === "grid" && widget.size?.width
      ? `${Math.min(widget.size.width, maxWidth)}px`
      : undefined,
  maxWidth: `${maxWidth}px`,
  height: widget.size?.height ? `${widget.size.height}px` : undefined,
};
```

```typescript
// App.tsx - Constraint saat resize
const handleResizeWidget = (pageId, widgetId, size) => {
  const constrainedSize = {
    width: enforceMaxWidth(size.width), // Tidak akan melebihi screen width
    height: size.height,
  };
  // Save constrained size...
};
```

### Utility Function

```typescript
// utils/database.ts
export const enforceMaxWidth = (width: number): number => {
  const maxWidth = typeof window !== "undefined" ? window.innerWidth : 1920;
  return Math.min(width, maxWidth);
};
```

---

## 🎯 Fitur 3: Dialog Form untuk Menambah Tab

### Apa yang Diimplementasikan

- Komponen `AddTabDialog` baru
- Form interaktif untuk membuat tab dengan:
  - Input nama tab
  - Dynamic columns (add/remove)
  - Tipe data per kolom (text, number, date, boolean)
  - Data grid untuk input data langsung
  - Validasi form
- Integrasi dengan `TableWidget` dan `ChartWithTableWidget`

### File yang Dibuat/Diubah

**Baru:**
- `src/components/dashboard/AddTabDialog.tsx` - Dialog component utama

**Diubah:**
- `src/components/dashboard/TableWidget.tsx` - Integrasi dialog
- `src/components/dashboard/ChartWithTableWidget.tsx` - Integrasi dialog
- `src/components/dashboard/DashboardPage.tsx` - Update handler signature
- `src/components/dashboard/DraggableWidget.tsx` - Update prop types
- `src/App.tsx` - Update add tab handler

### Dialog Features

#### 1. Tab Label Input
```typescript
<Input
  id="tab-label"
  value={tabLabel}
  onChange={(e) => setTabLabel(e.target.value)}
  placeholder="e.g., Sales Data, Details, Summary"
/>
```

#### 2. Dynamic Columns
```typescript
// Add column
const handleAddColumn = () => {
  const newColumn = {
    id: `col-${Date.now()}`,
    name: "",
    type: "text" as const,
  };
  setColumns([...columns, newColumn]);
};

// Remove column
const handleRemoveColumn = (columnId: string) => {
  setColumns(columns.filter((col) => col.id !== columnId));
};
```

#### 3. Column Types
- `text` - Teks biasa
- `number` - Angka (dengan format locale)
- `date` - Tanggal (dengan date picker)
- `boolean` - Yes/No

#### 4. Data Grid
```typescript
<table className="w-full">
  <thead>
    <tr>
      {columns.filter((col) => col.name.trim()).map((column) => (
        <th key={column.id}>{column.name || "Unnamed"}</th>
      ))}
    </tr>
  </thead>
  <tbody>
    {rows.map((row, rowIndex) => (
      <tr key={row.id}>
        {columns.filter((col) => col.name.trim()).map((column) => (
          <td key={column.id}>
            <Input
              type={column.type === "number" ? "number" : "text"}
              value={row[column.id] || ""}
              onChange={(e) => handleCellChange(rowIndex, column.id, e.target.value)}
            />
          </td>
        ))}
      </tr>
    ))}
  </tbody>
</table>
```

#### 5. Validation
```typescript
const handleSubmit = () => {
  if (!tabLabel.trim()) {
    alert("Tab label is required");
    return;
  }

  const validColumns = columns.filter((col) => col.name.trim() !== "");
  if (validColumns.length === 0) {
    alert("At least one column is required");
    return;
  }

  // Transform and submit...
};
```

### Integration Example

```typescript
// TableWidget.tsx
<AddTabDialog
  open={showAddTabDialog}
  onOpenChange={setShowAddTabDialog}
  onAddTab={handleAddTab}
  widgetTitle={widget.title}
/>

// Handler
const handleAddTab = (tab: Omit<TableTab, "id" | "createdAt" | "updatedAt">) => {
  onAddTab?.(widget.id, tab);
};
```

---

## 🎯 Fitur 4: Integrasi Database Relational

### Apa yang Diimplementasikan

- Struktur data normalized untuk relational database
- Timestamps (`createdAt`, `updatedAt`) untuk semua entities
- Utility functions untuk database operations
- SQL schema dan query templates
- Validation functions
- Type-safe database row conversions

### File yang Dibuat/Diubah

**Baru:**
- `src/utils/database.ts` - Complete database utilities (437 lines)

**Diubah:**
- `src/types/dashboard.ts` - Tambah timestamps dan update TableColumn structure
- `src/data/sampleData.ts` - Update ke struktur column baru

### Database Schema

#### 1. Pages Table
```sql
CREATE TABLE pages (
  id VARCHAR(255) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  path VARCHAR(255) NOT NULL UNIQUE,
  layout_mode VARCHAR(50) DEFAULT 'grid',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### 2. Widgets Table
```sql
CREATE TABLE widgets (
  id VARCHAR(255) PRIMARY KEY,
  page_id VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  size_width INT,
  size_height INT,
  position_x INT,
  position_y INT,
  position_order INT,
  full_width BOOLEAN DEFAULT FALSE,
  data TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (page_id) REFERENCES pages(id) ON DELETE CASCADE
);
```

#### 3. Tabs Table
```sql
CREATE TABLE tabs (
  id VARCHAR(255) PRIMARY KEY,
  widget_id VARCHAR(255) NOT NULL,
  label VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (widget_id) REFERENCES widgets(id) ON DELETE CASCADE
);
```

#### 4. Columns Table
```sql
CREATE TABLE columns (
  id VARCHAR(255) PRIMARY KEY,
  tab_id VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) DEFAULT 'text',
  width INT,
  order_index INT NOT NULL,
  FOREIGN KEY (tab_id) REFERENCES tabs(id) ON DELETE CASCADE
);
```

#### 5. Table Data
```sql
CREATE TABLE table_data (
  id VARCHAR(255) PRIMARY KEY,
  tab_id VARCHAR(255) NOT NULL,
  data TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tab_id) REFERENCES tabs(id) ON DELETE CASCADE
);
```

### Utility Functions

#### Generate IDs
```typescript
const newId = generateId(); // "1234567890-abc123def"
```

#### Prepare Data
```typescript
// Widget with timestamps
const dbWidget = prepareWidgetForDatabase(widget);

// Tab with timestamps
const dbTab = prepareTabForDatabase(tabData);
```

#### Convert to DB Rows
```typescript
const widgetRow = widgetToDbRow(widget, pageId);
const tabRow = tabToDbRow(tab, widgetId);
const columnRow = columnToDbRow(column, tabId, orderIndex);
```

#### Validation
```typescript
const widgetValidation = validateWidget(widget);
if (!widgetValidation.valid) {
  console.error(widgetValidation.errors);
}

const tabValidation = validateTab(tabData);
if (!tabValidation.valid) {
  console.error(tabValidation.errors);
}
```

### Type Updates

#### Old Structure
```typescript
interface TableTab {
  columns: string[];
}
```

#### New Structure
```typescript
interface TableColumn {
  id: string;
  name: string;
  type?: "text" | "number" | "date" | "boolean";
  width?: number;
}

interface TableTab {
  id: string;
  label: string;
  data: Array<Record<string, any>>;
  columns: TableColumn[]; // Changed from string[]
  createdAt?: string;
  updatedAt?: string;
}
```

---

## 📦 File Structure

```
dynamic-dashboard/
├── src/
│   ├── components/
│   │   └── dashboard/
│   │       ├── AddTabDialog.tsx          ✨ NEW
│   │       ├── DraggableWidget.tsx       📝 UPDATED
│   │       ├── TableWidget.tsx           📝 UPDATED
│   │       ├── ChartWithTableWidget.tsx  📝 UPDATED
│   │       └── DashboardPage.tsx         📝 UPDATED
│   ├── types/
│   │   └── dashboard.ts                  📝 UPDATED
│   ├── utils/
│   │   └── database.ts                   ✨ NEW
│   ├── data/
│   │   └── sampleData.ts                 📝 UPDATED
│   └── App.tsx                           📝 UPDATED
├── docs/
│   └── FITUR_BARU.md                     ✨ NEW
└── IMPLEMENTASI_FITUR_BARU.md            ✨ NEW (this file)
```

---

## 🚀 Cara Testing

### 1. Build Project
```bash
npm run build
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Test Fitur Full-Width
1. Buka dashboard
2. Navigasi ke halaman "Tables"
3. Perhatikan table widget mengambil 100% lebar
4. Widget lain berada di baris berikutnya

### 4. Test Max-Width Constraint
1. Klik tombol resize pada widget
2. Coba set width > screen width (misal 3000px)
3. Widget akan dibatasi ke max screen width
4. Resize browser window, widget akan menyesuaikan

### 5. Test Add Tab Dialog
1. Buka widget table atau chart+table
2. Klik tombol "Add Tab"
3. Isi form:
   - Tab label: "Test Tab"
   - Add 3 columns: ID (text), Name (text), Value (number)
   - Add 2 rows data
4. Klik "Add Tab"
5. Tab baru muncul dengan data yang diinput

### 6. Test Database Structure
```typescript
import { prepareTabForDatabase, validateTab } from "@/utils/database";

const tab = {
  label: "Test",
  columns: [
    { id: "col-1", name: "ID", type: "text" },
    { id: "col-2", name: "Value", type: "number" }
  ],
  data: [{ id: "1", value: 100 }]
};

// Validate
const validation = validateTab(tab);
console.log(validation); // { valid: true, errors: [] }

// Prepare for DB
const dbTab = prepareTabForDatabase(tab);
console.log(dbTab);
// {
//   id: "1234567890-abc123def",
//   label: "Test",
//   columns: [...],
//   data: [...],
//   createdAt: "2024-01-01T00:00:00.000Z",
//   updatedAt: "2024-01-01T00:00:00.000Z"
// }
```

---

## 📊 Data Flow Diagram

```
User Interaction
       ↓
┌──────────────────┐
│  AddTabDialog    │
│  - Collect data  │
│  - Validate      │
└────────┬─────────┘
         ↓
┌──────────────────┐
│  prepareTab...() │
│  Add ID + TS     │
└────────┬─────────┘
         ↓
┌──────────────────┐
│  React State     │
│  setConfig()     │
└────────┬─────────┘
         ↓
┌──────────────────┐
│  API Call        │
│  saveDashboard() │
└────────┬─────────┘
         ↓
┌──────────────────┐
│  Backend         │
│  - Transactions  │
│  - Insert/Update │
│  - Validation    │
└────────┬─────────┘
         ↓
┌──────────────────┐
│  Database        │
│  - pages         │
│  - widgets       │
│  - tabs          │
│  - columns       │
│  - table_data    │
└──────────────────┘
```

---

## 🔧 Migration dari Versi Lama

### Step 1: Update Type Imports
```typescript
// Pastikan import TableColumn
import type { TableTab, TableColumn } from "@/types/dashboard";
```

### Step 2: Update Data Structure
```typescript
// OLD
const tab = {
  columns: ["ID", "Name", "Email"]
};

// NEW
const tab = {
  columns: [
    { id: "col-1", name: "ID", type: "text" },
    { id: "col-2", name: "Name", type: "text" },
    { id: "col-3", name: "Email", type: "text" }
  ]
};
```

### Step 3: Update Event Handlers
```typescript
// OLD
onAddTab={(widgetId) => {
  // Handle add tab
}}

// NEW
onAddTab={(widgetId, tab) => {
  const preparedTab = prepareTabForDatabase(tab);
  // Save preparedTab
}}
```

---

## 📝 Best Practices

### 1. Full-Width Widgets
- ✅ Gunakan untuk table dengan banyak kolom
- ✅ Gunakan untuk content yang butuh horizontal space
- ❌ Jangan gunakan untuk widget kecil (stats, small charts)

### 2. Widget Sizing
- ✅ Selalu gunakan `enforceMaxWidth()` saat manual resize
- ✅ Test di berbagai ukuran layar
- ✅ Pastikan responsive di mobile (< 768px)

### 3. Add Tab Dialog
- ✅ Validasi input sebelum submit
- ✅ Berikan clear error messages
- ✅ Gunakan tipe kolom yang sesuai dengan data

### 4. Database Operations
- ✅ Gunakan transactions untuk multi-table operations
- ✅ Validate data sebelum save
- ✅ Handle errors gracefully
- ✅ Implement proper database indexes

---

## 🐛 Known Issues & Solutions

### Issue 1: Widget Overflow di Mobile
**Problem**: Widget terlalu lebar di mobile

**Solution**: 
```typescript
// Sudah ditangani dengan max-width constraint
maxWidth: `${maxWidth}px` // maxWidth = window.innerWidth
```

### Issue 2: Dialog Tidak Scrollable
**Problem**: Dialog content terlalu panjang

**Solution**:
```typescript
// AddTabDialog.tsx sudah menggunakan:
<DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
```

### Issue 3: Column Name dengan Spasi
**Problem**: Column name dengan spasi tidak match dengan data key

**Solution**:
```typescript
// Transform column name to key
const key = column.name.toLowerCase().replace(/\s+/g, "");
const value = row[key] || row[column.id] || "-";
```

---

## 📚 Resources

- [Full Documentation](docs/FITUR_BARU.md)
- [Database Schema](src/utils/database.ts)
- [API Documentation](docs/API.md)
- [Type Definitions](src/types/dashboard.ts)

---

## ✅ Checklist Implementasi

- [x] Type definitions updated (dashboard.ts)
- [x] AddTabDialog component created
- [x] TableWidget updated with dialog
- [x] ChartWithTableWidget updated with dialog
- [x] DraggableWidget supports fullWidth
- [x] DraggableWidget supports max-width constraint
- [x] Database utilities created
- [x] Sample data updated
- [x] App.tsx handlers updated
- [x] Build successful (no TypeScript errors)
- [x] Documentation created
- [x] Migration guide provided

---

## 🎉 Summary

Semua 4 fitur telah berhasil diimplementasikan:

1. ✅ **Full-Width Tables**: Table widget dapat menggunakan 100% lebar dengan `fullWidth: true`
2. ✅ **Max-Width Constraint**: Widget tidak dapat melebihi lebar layar, responsive di semua device
3. ✅ **Add Tab Dialog**: Dialog interaktif untuk menambah tab dengan form lengkap (columns, types, data)
4. ✅ **Database Ready**: Struktur data normalized, utilities lengkap, siap untuk relational database

**Build Status**: ✅ Success (No errors)

**Next Steps**:
- Implement backend API untuk save to database
- Add tests untuk new components
- Optimize bundle size (consider code splitting)
- Add i18n support untuk dialog messages

---

**Created**: 2024
**Version**: 2.0.0
**Author**: Dynamic Dashboard Team