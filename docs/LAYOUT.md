---
layout: doc
---

# Panduan Layout

Panduan lengkap sistem layout Grid dan Flex pada Dynamic Dashboard.

## 🎨 Grid Layout

### Karakteristik
- Responsive grid: 1-3 kolom otomatis
- Drag widget ke semua arah (2D)
- Custom width untuk setiap widget
- Auto-reflow saat resize

### Breakpoints
```
< 640px   → 1 kolom (mobile)
640-1024px → 2 kolom (tablet)
> 1024px  → 3 kolom (desktop)
```

### Kapan Menggunakan
- Dashboard dengan banyak widget kecil
- Monitoring metrics real-time
- Data visualization
- Analytics dashboard

### Contoh
```typescript
<GridLayoutContainer layoutMode="grid">
  {widgets.map(widget => (
    <DraggableWidget key={widget.id} {...widget} />
  ))}
</GridLayoutContainer>
```

## 📊 Flex Layout

### Karakteristik
- Full-width vertical stacking
- Drag hanya atas/bawah (1D)
- Semua widget lebar penuh
- Better untuk content panjang

### Kapan Menggunakan
- Form input panjang
- Tabel data lebar
- Reading flow penting
- Content-heavy pages

### Contoh
```typescript
<FlexLayoutContainer layoutMode="flex">
  {widgets.map(widget => (
    <DraggableWidget key={widget.id} {...widget} />
  ))}
</FlexLayoutContainer>
```

## 🔄 Beralih Antar Layout

### Via UI
Klik tombol di header:
```
[Grid] [Flex]
```

### Programmatically
```typescript
function handleLayoutChange(pageId: string, mode: 'grid' | 'flex') {
  setPages(pages.map(p => 
    p.id === pageId ? { ...p, layoutMode: mode } : p
  ))
}
```

## 🎯 Drag & Drop

### Grid Mode
- **Strategi**: `rectSortingStrategy`
- **Arah**: Up, Down, Left, Right
- **Collision**: Auto-resolve
- **Visual**: Drop indicator 2D

### Flex Mode
- **Strategi**: `verticalListSortingStrategy`
- **Arah**: Up, Down saja
- **Collision**: Simple swap
- **Visual**: Drop indicator horizontal line

### DnD Configuration
```typescript
import { DndContext, closestCenter } from '@dnd-kit/core'
import { SortableContext } from '@dnd-kit/sortable'

<DndContext 
  collisionDetection={closestCenter}
  onDragEnd={handleDragEnd}
>
  <SortableContext items={widgetIds} strategy={strategy}>
    {/* Widgets */}
  </SortableContext>
</DndContext>
```

## 📐 Responsive Behavior

### Mobile (< 640px)
- Force 1 kolom di Grid
- Flex tetap 1 kolom
- Touch-friendly drag handles
- Simplified controls

### Tablet (640-1024px)
- 2 kolom di Grid
- Flex tetap full-width
- Better spacing
- Optimized hit areas

### Desktop (> 1024px)
- 3 kolom di Grid
- Flex dengan max-width
- Full features
- Mouse hover states

## 🎨 Customization

### Grid Gap
```typescript
<div className="grid gap-4 md:gap-6 lg:gap-8">
  {/* Widgets */}
</div>
```

### Flex Spacing
```typescript
<div className="flex flex-col gap-4">
  {/* Widgets */}
</div>
```

### Widget Sizing
```typescript
// Grid mode
style={{ width: widget.size?.width }}

// Flex mode
className="w-full" // Force full width
```

---

**Terakhir Update**: 2024-01-16
