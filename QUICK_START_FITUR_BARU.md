# Quick Start - Fitur Baru

Panduan cepat untuk menggunakan 4 fitur baru di Dynamic Dashboard.

## 🚀 TL;DR

4 fitur baru telah ditambahkan:
1. ✅ Table dengan lebar 100%
2. ✅ Widget tidak bisa melebihi lebar layar
3. ✅ Dialog untuk menambah tab baru
4. ✅ Siap untuk database relational

---

## 1. Table Full-Width (100%)

### Penggunaan
```typescript
const widget: TableWidget = {
  id: "table-1",
  type: "table",
  title: "Data Pelanggan",
  fullWidth: true, // ← Tambahkan ini
  tabs: [...]
};
```

### Hasil
- Table menggunakan 100% lebar container
- Widget lain bergeser ke baris berikutnya
- Perfect untuk tabel dengan banyak kolom

---

## 2. Max-Width Auto-Constraint

### Otomatis!
Widget tidak akan pernah melebihi lebar layar. Sistem otomatis:
- Membatasi width saat resize
- Menyesuaikan saat window di-resize
- Responsive di mobile

### Manual (jika perlu)
```typescript
import { enforceMaxWidth } from "@/utils/database";

const safeWidth = enforceMaxWidth(2000); // Max = screen width
```

---

## 3. Dialog Tambah Tab

### Cara Pakai
1. Klik tombol **"Add Tab"** di widget table/chart
2. Isi form di dialog:
   - **Tab Label**: Nama tab (required)
   - **Columns**: Tambah kolom dengan nama & tipe
   - **Data**: Isi data langsung di tabel
3. Klik **"Add Tab"**

### Tipe Kolom
- `text` - Teks biasa
- `number` - Angka (auto-format)
- `date` - Tanggal
- `boolean` - Yes/No

### Screenshot Flow
```
[Table Widget] → [Add Tab Button] → [Dialog Form] → [New Tab Created]
```

---

## 4. Database Integration

### Quick Setup

#### Import Utilities
```typescript
import {
  prepareTabForDatabase,
  prepareWidgetForDatabase,
  validateWidget,
  validateTab,
} from "@/utils/database";
```

#### Validasi Data
```typescript
const validation = validateTab(tabData);
if (!validation.valid) {
  console.error(validation.errors);
  return;
}
```

#### Prepare untuk Save
```typescript
// Tab dengan ID & timestamps
const dbTab = prepareTabForDatabase(tab);

// Widget dengan ID & timestamps
const dbWidget = prepareWidgetForDatabase(widget);
```

#### Database Schema (MySQL/PostgreSQL)
```sql
-- Jalankan di database Anda
-- File lengkap: src/utils/database.ts (line ~330)

CREATE TABLE pages (...);
CREATE TABLE widgets (...);
CREATE TABLE tabs (...);
CREATE TABLE columns (...);
CREATE TABLE table_data (...);
```

#### Save to Database (Backend)
```typescript
// POST /api/dashboard/save
import { widgetToDbRow, tabToDbRow, columnToDbRow } from "./database";

// Convert to DB format
const widgetRow = widgetToDbRow(widget, pageId);
const tabRow = tabToDbRow(tab, widgetId);
const columnRow = columnToDbRow(column, tabId, index);

// INSERT/UPDATE ke database
await db.query('INSERT INTO widgets (...) VALUES (...)', [widgetRow]);
```

---

## 📋 Checklist: Implementasi di Project Anda

### Frontend
- [ ] Copy `src/components/dashboard/AddTabDialog.tsx`
- [ ] Copy `src/utils/database.ts`
- [ ] Update `src/types/dashboard.ts` dengan type baru
- [ ] Update event handlers: `onAddTab(widgetId, tab)`
- [ ] Update sample data: columns `string[]` → `TableColumn[]`

### Backend (Optional)
- [ ] Buat database tables (gunakan schema di `database.ts`)
- [ ] Buat API endpoint: `POST /api/dashboard/save`
- [ ] Implement save logic dengan transactions
- [ ] Buat API endpoint: `GET /api/dashboard/load`
- [ ] Implement load logic dengan JOINs

### Testing
- [ ] Test full-width table di desktop & mobile
- [ ] Test resize widget (pastikan tidak > screen width)
- [ ] Test add tab dialog (validasi form)
- [ ] Test save & load dari database

---

## 💡 Tips & Tricks

### Kapan Pakai Full-Width?
```typescript
✅ Table dengan 5+ kolom
✅ Timeline/Gantt chart
✅ Wide forms

❌ Small stats cards
❌ Single chart
❌ Small forms
```

### Validasi Sebelum Save
```typescript
// SELALU validasi dulu
const validation = validateWidget(widget);
if (validation.valid) {
  // Save to database
} else {
  // Show errors
  toast.error(validation.errors.join(", "));
}
```

### Optimize Database Queries
```typescript
// Gunakan transactions untuk multi-table operations
await db.transaction(async (trx) => {
  await trx('widgets').insert(widgetRow);
  await trx('tabs').insert(tabRows);
  await trx('columns').insert(columnRows);
});
```

---

## 🐛 Common Issues

### Issue: Dialog tidak muncul
```typescript
// Pastikan state diatur dengan benar
const [show, setShow] = useState(false);
<Button onClick={() => setShow(true)}>Add Tab</Button>
<AddTabDialog open={show} onOpenChange={setShow} />
```

### Issue: Column name tidak match dengan data
```typescript
// Transform column name → data key
const key = columnName.toLowerCase().replace(/\s+/g, "");
// "Full Name" → "fullname"
```

### Issue: Widget terlalu lebar di mobile
```typescript
// Sudah ditangani otomatis dengan max-width constraint!
// Tapi pastikan CSS tidak override:
style={{ maxWidth: `${window.innerWidth}px` }}
```

---

## 📚 Dokumentasi Lengkap

- **Detail Fitur**: `docs/FITUR_BARU.md` (650 lines)
- **Implementasi**: `IMPLEMENTASI_FITUR_BARU.md` (683 lines)
- **Database Utils**: `src/utils/database.ts` (437 lines)
- **Type Definitions**: `src/types/dashboard.ts`

---

## 🎯 Next Steps

1. **Run demo**: `npm run dev`
2. **Test features**: Navigasi ke `/tables`
3. **Try add tab**: Klik "Add Tab" di table widget
4. **Setup database**: Jalankan SQL schema
5. **Implement backend**: Buat API save/load

---

## 🔗 Quick Links

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run docs:dev     # Start docs server

# Files to Check
src/components/dashboard/AddTabDialog.tsx    # Dialog component
src/utils/database.ts                        # Database utilities
src/types/dashboard.ts                       # Type definitions
docs/FITUR_BARU.md                          # Full documentation
```

---

## ✨ Example: Complete Flow

```typescript
// 1. User clicks "Add Tab" button
<Button onClick={() => setShowDialog(true)}>
  Add Tab
</Button>

// 2. Dialog opens, user fills form
<AddTabDialog
  open={showDialog}
  onOpenChange={setShowDialog}
  onAddTab={handleAddTab}
/>

// 3. Handle submit
const handleAddTab = (tab) => {
  // Validate
  const validation = validateTab(tab);
  if (!validation.valid) return;
  
  // Prepare for database
  const dbTab = prepareTabForDatabase(tab);
  
  // Update state
  setWidget({
    ...widget,
    tabs: [...widget.tabs, dbTab]
  });
  
  // Save to backend (optional)
  await api.saveTab(dbTab);
};

// 4. Tab appears in widget ✅
```

---

**Status**: ✅ All features implemented and tested  
**Build**: ✅ Success (no errors)  
**Ready**: ✅ Production ready

**Questions?** Check `docs/FITUR_BARU.md` or open an issue.