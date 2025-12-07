# Fitur Baru Dynamic Dashboard

Dokumentasi untuk fitur-fitur terbaru yang telah ditambahkan ke Dynamic Dashboard.

## 1. Table Widget dengan Lebar 100%

### Deskripsi
Table widget sekarang dapat menggunakan lebar penuh (100%) dari container, menyebabkan widget lain bergeser ke baris berikutnya.

### Cara Menggunakan

#### Menambahkan Table dengan Full Width
```typescript
const tableWidget: TableWidget = {
  id: "table-1",
  type: "table",
  title: "Data Pelanggan",
  fullWidth: true, // Set ke true untuk lebar 100%
  tabs: [
    {
      id: "tab-1",
      label: "Tab Pertama",
      columns: [
        { id: "col-1", name: "ID", type: "text" },
        { id: "col-2", name: "Nama", type: "text" },
        { id: "col-3", name: "Email", type: "text" }
      ],
      data: [...]
    }
  ]
};
```

### CSS Implementation
Widget dengan `fullWidth: true` akan otomatis menggunakan class `col-span-full` di grid layout, memastikan widget mengambil seluruh lebar yang tersedia.

### Kapan Menggunakan
- Untuk tabel dengan banyak kolom
- Untuk menampilkan data detail yang memerlukan ruang horizontal lebih
- Untuk komponen yang lebih baik ditampilkan full-width seperti timeline atau gantt chart

---

## 2. Pembatasan Lebar Maksimal Widget

### Deskripsi
Widget tidak dapat melebihi lebar layar, baik di desktop maupun mobile. Sistem otomatis membatasi lebar maksimal sesuai viewport.

### Fitur Utama

#### Auto-Constraint pada Resize
```typescript
import { enforceMaxWidth } from "@/utils/database";

// Saat resize widget
const constrainedSize = {
  width: enforceMaxWidth(newWidth), // Akan dibatasi ke window.innerWidth
  height: newHeight
};
```

#### Responsive Behavior
- **Desktop**: Maksimal lebar = lebar window
- **Tablet**: Maksimal lebar = lebar viewport
- **Mobile**: Widget otomatis menyesuaikan ke lebar layar

#### Dynamic Max-Width
```typescript
// DraggableWidget.tsx
const [maxWidth, setMaxWidth] = useState<number>(window.innerWidth);

useEffect(() => {
  const handleResize = () => {
    setMaxWidth(window.innerWidth);
  };
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);
```

### CSS Properties
```css
.widget {
  max-width: 100vw; /* Tidak pernah melebihi viewport */
  width: min(var(--widget-width), 100vw);
}
```

---

## 3. Dialog Form untuk Menambah Tab Baru

### Deskripsi
Saat menambahkan tab baru pada table widget, akan muncul dialog form interaktif untuk mengatur kolom dan data.

### Komponen: AddTabDialog

#### Fitur Dialog
1. **Input Tab Label**: Nama tab
2. **Dynamic Columns**: Tambah/hapus kolom dengan tipe data
3. **Data Grid**: Input data langsung dalam bentuk tabel
4. **Validation**: Validasi form sebelum submit

#### Cara Menggunakan

```typescript
import { AddTabDialog } from "@/components/dashboard/AddTabDialog";

// Dalam komponen
const [showDialog, setShowDialog] = useState(false);

const handleAddTab = (tab: Omit<TableTab, "id" | "createdAt" | "updatedAt">) => {
  // Tab akan memiliki struktur:
  // {
  //   label: "Tab Baru",
  //   columns: [
  //     { id: "col-1", name: "Kolom 1", type: "text" },
  //     { id: "col-2", name: "Kolom 2", type: "number" }
  //   ],
  //   data: [
  //     { "kolom1": "value1", "kolom2": 123 }
  //   ]
  // }
  
  // Proses dan simpan tab
};

<AddTabDialog
  open={showDialog}
  onOpenChange={setShowDialog}
  onAddTab={handleAddTab}
  widgetTitle="Nama Widget"
/>
```

#### Field Dialog

##### 1. Tab Label
- **Required**: Ya
- **Type**: Text
- **Contoh**: "Data Penjualan", "Detail Produk"

##### 2. Columns
- **Minimum**: 1 kolom
- **Fields**:
  - **Name** (required): Nama kolom
  - **Type**: text | number | date | boolean
- **Actions**: Add/Remove kolom

##### 3. Data Rows
- **Minimum**: 0 baris (opsional)
- **Dynamic**: Sesuai dengan kolom yang dibuat
- **Actions**: Add/Remove baris

#### Tipe Kolom

| Type | Description | Display Format |
|------|-------------|----------------|
| `text` | Teks biasa | String as-is |
| `number` | Angka | Formatted dengan locale |
| `date` | Tanggal | `toLocaleDateString()` |
| `boolean` | Boolean | "Yes" / "No" |

#### Validasi

```typescript
// Validasi otomatis sebelum submit:
1. Tab label tidak boleh kosong
2. Minimal 1 kolom dengan nama valid
3. Nama kolom tidak boleh kosong
```

### Integration dengan Widget

#### TableWidget
```typescript
<TableWidget
  widget={tableWidget}
  onAddTab={(widgetId, tab) => {
    // Handle add tab with dialog data
  }}
/>
```

#### ChartWithTableWidget
```typescript
<ChartWithTableWidget
  widget={chartWidget}
  onAddTab={(widgetId, tab) => {
    // Handle add tab to chart widget
  }}
/>
```

---

## 4. Integrasi Database Relational

### Deskripsi
Semua data widget, tab, dan kolom dirancang untuk disimpan di relational database dengan struktur normalized.

### Database Schema

#### Table: `pages`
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

#### Table: `widgets`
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
  data TEXT, -- JSON data untuk widget-specific fields
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (page_id) REFERENCES pages(id) ON DELETE CASCADE
);
```

#### Table: `tabs`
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

#### Table: `columns`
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

#### Table: `table_data`
```sql
CREATE TABLE table_data (
  id VARCHAR(255) PRIMARY KEY,
  tab_id VARCHAR(255) NOT NULL,
  data TEXT NOT NULL, -- JSON row data
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tab_id) REFERENCES tabs(id) ON DELETE CASCADE
);
```

### Utility Functions

#### 1. Prepare Data for Database
```typescript
import {
  prepareWidgetForDatabase,
  prepareTabForDatabase,
  widgetToDbRow,
  tabToDbRow,
  columnToDbRow
} from "@/utils/database";

// Widget
const dbWidget = prepareWidgetForDatabase(widget);
// Returns widget with id, createdAt, updatedAt

// Tab
const dbTab = prepareTabForDatabase(tabData);
// Returns tab with id, createdAt, updatedAt

// Convert to DB row format
const widgetRow = widgetToDbRow(widget, pageId);
const tabRow = tabToDbRow(tab, widgetId);
const columnRow = columnToDbRow(column, tabId, index);
```

#### 2. Validation
```typescript
import { validateWidget, validateTab } from "@/utils/database";

// Validate widget
const widgetValidation = validateWidget(widget);
if (!widgetValidation.valid) {
  console.error("Validation errors:", widgetValidation.errors);
}

// Validate tab
const tabValidation = validateTab(tabData);
if (!tabValidation.valid) {
  console.error("Validation errors:", tabValidation.errors);
}
```

#### 3. Helper Functions
```typescript
import {
  generateId,
  getCurrentTimestamp,
  enforceMaxWidth,
  shouldBeFullWidth,
  calculateOptimalDimensions
} from "@/utils/database";

// Generate unique ID
const newId = generateId(); // "1234567890-abc123def"

// Get timestamp
const timestamp = getCurrentTimestamp(); // ISO format

// Enforce constraints
const safeWidth = enforceMaxWidth(1920); // Won't exceed screen width

// Check if widget should be full width
if (shouldBeFullWidth(widget)) {
  widget.fullWidth = true;
}

// Calculate optimal size
const { width, height } = calculateOptimalDimensions("table", screenWidth);
```

### Data Flow

```
┌─────────────────┐
│   User Action   │
│  (Add/Edit Tab) │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  AddTabDialog   │
│  Collect Data   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Validation    │
│  validateTab()  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Prepare Data   │
│  prepareTab...  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  State Update   │
│  (React State)  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  API Call       │
│  Save to DB     │
└─────────────────┘
```

### API Integration

#### Save Dashboard
```typescript
import { saveDashboardPage } from "@/services/api";

const handleSave = async () => {
  const response = await saveDashboardPage({
    pageId: page.id,
    pageName: page.title,
    widgets: page.widgets
  });
  
  if (response.success) {
    // Success handling
  }
};
```

#### Backend Implementation Example (Node.js + MySQL)

```typescript
// POST /api/dashboard/save
app.post('/api/dashboard/save', async (req, res) => {
  const { pageId, pageName, widgets } = req.body;
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();
    
    // 1. Upsert page
    await connection.query(
      'INSERT INTO pages (id, title, path, updated_at) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE title = ?, updated_at = ?',
      [pageId, pageName, `/${pageId}`, new Date(), pageName, new Date()]
    );
    
    // 2. Process each widget
    for (const widget of widgets) {
      const widgetRow = widgetToDbRow(widget, pageId);
      
      // Upsert widget
      await connection.query(
        'INSERT INTO widgets (...) VALUES (...) ON DUPLICATE KEY UPDATE ...',
        [/* widget data */]
      );
      
      // 3. If table widget, process tabs
      if (widget.type === 'table') {
        for (const tab of widget.tabs) {
          const tabRow = tabToDbRow(tab, widget.id);
          
          // Upsert tab
          await connection.query(
            'INSERT INTO tabs (...) VALUES (...) ON DUPLICATE KEY UPDATE ...',
            [/* tab data */]
          );
          
          // 4. Process columns
          for (let i = 0; i < tab.columns.length; i++) {
            const column = tab.columns[i];
            const columnRow = columnToDbRow(column, tab.id, i);
            
            await connection.query(
              'INSERT INTO columns (...) VALUES (...) ON DUPLICATE KEY UPDATE ...',
              [/* column data */]
            );
          }
          
          // 5. Process table data
          for (const row of tab.data) {
            await connection.query(
              'INSERT INTO table_data (id, tab_id, data) VALUES (?, ?, ?)',
              [generateId(), tab.id, JSON.stringify(row)]
            );
          }
        }
      }
    }
    
    await connection.commit();
    res.json({ success: true, message: 'Dashboard saved successfully' });
    
  } catch (error) {
    await connection.rollback();
    console.error('Error saving dashboard:', error);
    res.status(500).json({ success: false, message: 'Failed to save dashboard' });
  } finally {
    connection.release();
  }
});
```

---

## Type Definitions

### TableColumn
```typescript
interface TableColumn {
  id: string;
  name: string;
  type?: "text" | "number" | "date" | "boolean";
  width?: number;
}
```

### TableTab
```typescript
interface TableTab {
  id: string;
  label: string;
  data: Array<Record<string, any>>;
  columns: TableColumn[];
  createdAt?: string;
  updatedAt?: string;
}
```

### Widget dengan Full Width
```typescript
interface TableWidget {
  id: string;
  type: "table";
  title: string;
  tabs: TableTab[];
  size?: { width: number; height: number };
  position?: WidgetPosition;
  fullWidth?: boolean; // NEW
  createdAt?: string;  // NEW
  updatedAt?: string;  // NEW
}
```

---

## Best Practices

### 1. Full Width Tables
- ✅ Gunakan untuk tabel dengan 5+ kolom
- ✅ Gunakan untuk data yang memerlukan horizontal scrolling
- ❌ Jangan gunakan untuk widget kecil atau statistik

### 2. Max Width Constraints
- ✅ Selalu gunakan `enforceMaxWidth()` saat resize
- ✅ Test di berbagai ukuran layar
- ✅ Pastikan responsive di mobile

### 3. Add Tab Dialog
- ✅ Validasi input sebelum submit
- ✅ Berikan feedback visual saat error
- ✅ Gunakan tipe kolom yang sesuai (number untuk angka, date untuk tanggal)

### 4. Database Integration
- ✅ Gunakan transactions untuk operasi multi-table
- ✅ Validasi data sebelum save ke database
- ✅ Handle errors dengan graceful fallback
- ✅ Implement proper indexes untuk performa

---

## Migration Guide

### Dari Versi Lama ke Versi Baru

#### 1. Update Type Definitions
```typescript
// OLD
interface TableTab {
  columns: string[];
}

// NEW
interface TableTab {
  columns: TableColumn[];
}
```

#### 2. Update Sample Data
```typescript
// OLD
columns: ["ID", "Name", "Email"]

// NEW
columns: [
  { id: "col-1", name: "ID", type: "text" },
  { id: "col-2", name: "Name", type: "text" },
  { id: "col-3", name: "Email", type: "text" }
]
```

#### 3. Update Event Handlers
```typescript
// OLD
onAddTab={(widgetId) => { ... }}

// NEW
onAddTab={(widgetId, tab) => {
  const preparedTab = prepareTabForDatabase(tab);
  // Save preparedTab
}}
```

---

## Troubleshooting

### Widget Melebihi Layar
**Problem**: Widget width melebihi viewport

**Solution**:
```typescript
import { enforceMaxWidth } from "@/utils/database";
const safeWidth = enforceMaxWidth(widget.size.width);
```

### Dialog Tidak Muncul
**Problem**: AddTabDialog tidak muncul saat klik tombol

**Solution**: Pastikan state `open` diatur dengan benar:
```typescript
const [showDialog, setShowDialog] = useState(false);
<Button onClick={() => setShowDialog(true)}>Add Tab</Button>
<AddTabDialog open={showDialog} onOpenChange={setShowDialog} />
```

### Data Tidak Tersimpan ke Database
**Problem**: Data hilang setelah refresh

**Solution**: 
1. Pastikan API endpoint tersedia
2. Validasi struktur data sesuai schema
3. Check console untuk error messages
4. Implement proper error handling

---

## Changelog

### Version 2.0.0

#### Added
- ✨ Full width support untuk table widgets
- ✨ Max-width constraints untuk semua widgets
- ✨ AddTabDialog untuk menambah tab dengan form
- ✨ Database utility functions
- ✨ Timestamps (createdAt, updatedAt) untuk semua entities
- ✨ TableColumn type dengan tipe data

#### Changed
- 🔄 TableTab.columns dari `string[]` ke `TableColumn[]`
- 🔄 onAddTab signature untuk menerima tab object

#### Fixed
- 🐛 Widget tidak responsive di mobile
- 🐛 Table overflow di layar kecil

---

## Resources

- [API Documentation](./API.md)
- [Database Schema](../src/utils/database.ts)
- [Component Examples](./WIDGETS.md)
- [Type Definitions](../src/types/dashboard.ts)

---

**Last Updated**: 2024
**Contributors**: Dynamic Dashboard Team