# Widget Resize Guide

## Overview

Dynamic Dashboard menyediakan fitur untuk mengatur ukuran (resize) widget secara manual menggunakan dialog input. Setiap widget dapat memiliki ukuran custom untuk width dan height.

## Fitur Resize Widget

### 1. Manual Resize via Dialog

Setiap widget memiliki button resize yang muncul saat hover:

- **Icon**: Tombol dengan icon Maximize (⤢)
- **Posisi**: Pojok kanan atas widget (muncul saat hover)
- **Warna**: Secondary variant (abu-abu)

### 2. Dialog Resize

Dialog resize menyediakan input untuk:
- **Width**: Lebar widget dalam pixels (200-2000px)
- **Height**: Tinggi widget dalam pixels (200-2000px)
- **Info**: Menampilkan ukuran saat ini

## Cara Menggunakan

### Basic Usage

1. **Hover pada widget** yang ingin diubah ukurannya
2. **Klik tombol resize** (icon Maximize) di pojok kanan atas
3. **Input width dan height** yang diinginkan
4. **Klik "Apply Size"** untuk menerapkan perubahan

### Dari Kode

```typescript
// Widget dengan ukuran custom
const widget: Widget = {
  id: 'widget-1',
  type: 'chart',
  title: 'Sales Chart',
  // ... other properties
  size: {
    width: 600,
    height: 400
  }
};

// Fungsi untuk resize widget
const handleResizeWidget = (
  pageId: string,
  widgetId: string,
  size: { width: number; height: number }
) => {
  // Update widget size
  setConfig({
    ...config,
    pages: config.pages.map((page) =>
      page.id === pageId
        ? {
            ...page,
            widgets: page.widgets.map((widget) =>
              widget.id === widgetId ? { ...widget, size } : widget
            ),
          }
        : page
    ),
  });
};
```

## Size Constraints

### Default Values
- **Default Width**: 400px (jika tidak diset)
- **Default Height**: 300px (jika tidak diset)
- **Minimum Width**: 200px
- **Maximum Width**: 2000px
- **Minimum Height**: 200px
- **Maximum Height**: 2000px

### Grid Layout Behavior

Widget menggunakan CSS Grid dengan responsive breakpoints:

```css
/* Mobile */
grid-cols-1

/* Tablet (md) */
md:grid-cols-2

/* Desktop (lg) */
lg:grid-cols-3
```

Custom width akan diterapkan dalam batasan grid cell.

## Component Structure

### ResizeDialog Component

```typescript
interface ResizeDialogProps {
  widget: Widget;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (size: { width: number; height: number }) => void;
}
```

### DraggableWidget Integration

```typescript
// Resize button
<Button
  variant="secondary"
  size="icon"
  className="h-6 w-6 rounded-full shadow-md"
  onClick={() => setShowResizeDialog(true)}
  title="Resize widget"
>
  <Maximize className="h-3 w-3" />
</Button>

// Dialog
<ResizeDialog
  widget={widget}
  open={showResizeDialog}
  onOpenChange={setShowResizeDialog}
  onConfirm={handleResizeConfirm}
/>
```

## Styling & CSS

### Widget Container

Widget container menerapkan size yang diset:

```typescript
const style = {
  width: widget.size?.width ? `${widget.size.width}px` : undefined,
  height: widget.size?.height ? `${widget.size.height}px` : undefined,
};
```

### Responsive Behavior

```typescript
const containerStyle: React.CSSProperties = {
  minHeight: "300px",
  height: widget.size?.height ? `${widget.size.height}px` : "100%",
};
```

## Advanced Usage

### Programmatic Resize

```typescript
import { useState } from 'react';

function MyDashboard() {
  const [widgets, setWidgets] = useState<Widget[]>([]);
  
  // Resize widget programmatically
  const resizeWidget = (widgetId: string, width: number, height: number) => {
    setWidgets(prev =>
      prev.map(w =>
        w.id === widgetId
          ? { ...w, size: { width, height } }
          : w
      )
    );
  };
  
  // Reset widget size to default
  const resetWidgetSize = (widgetId: string) => {
    setWidgets(prev =>
      prev.map(w =>
        w.id === widgetId
          ? { ...w, size: undefined }
          : w
      )
    );
  };
  
  return (
    <DashboardPage
      widgets={widgets}
      onResizeWidget={resizeWidget}
    />
  );
}
```

### Batch Resize

```typescript
// Resize semua widgets ke ukuran yang sama
const resizeAllWidgets = (width: number, height: number) => {
  setWidgets(prev =>
    prev.map(w => ({
      ...w,
      size: { width, height }
    }))
  );
};

// Resize widgets by type
const resizeWidgetsByType = (
  type: Widget['type'],
  width: number,
  height: number
) => {
  setWidgets(prev =>
    prev.map(w =>
      w.type === type
        ? { ...w, size: { width, height } }
        : w
    )
  );
};
```

### Aspect Ratio Lock

```typescript
const [aspectRatioLocked, setAspectRatioLocked] = useState(false);
const [aspectRatio, setAspectRatio] = useState(4/3);

const handleWidthChange = (newWidth: number) => {
  setWidth(newWidth);
  if (aspectRatioLocked) {
    setHeight(Math.round(newWidth / aspectRatio));
  }
};

const handleHeightChange = (newHeight: number) => {
  setHeight(newHeight);
  if (aspectRatioLocked) {
    setWidth(Math.round(newHeight * aspectRatio));
  }
};
```

## Persistence

### Save to Backend

Widget size otomatis tersimpan saat menggunakan save button:

```typescript
const handleSaveDashboard = async () => {
  const response = await saveDashboardPage({
    pageId: page.id,
    pageName: page.title,
    widgets: widgets, // includes size property
  });
};
```

### LocalStorage

```typescript
// Save to localStorage
const saveToLocalStorage = (pageId: string, widgets: Widget[]) => {
  localStorage.setItem(
    `dashboard_${pageId}`,
    JSON.stringify(widgets)
  );
};

// Load from localStorage
const loadFromLocalStorage = (pageId: string): Widget[] => {
  const stored = localStorage.getItem(`dashboard_${pageId}`);
  return stored ? JSON.parse(stored) : [];
};
```

## Best Practices

### 1. Responsive Design
```typescript
// Gunakan max-width untuk responsiveness
const containerStyle = {
  width: widget.size?.width ? `${widget.size.width}px` : '100%',
  maxWidth: '100%', // Prevent overflow on mobile
  height: widget.size?.height ? `${widget.size.height}px` : 'auto',
};
```

### 2. Validation
```typescript
const validateSize = (width: number, height: number) => {
  if (width < 200 || width > 2000) {
    throw new Error('Width must be between 200 and 2000');
  }
  if (height < 200 || height > 2000) {
    throw new Error('Height must be between 200 and 2000');
  }
};
```

### 3. User Feedback
```typescript
const handleResizeConfirm = (size: { width: number; height: number }) => {
  try {
    validateSize(size.width, size.height);
    onResize(widget.id, size);
    toast({
      title: "Size Updated",
      description: `Widget resized to ${size.width}×${size.height}px`,
    });
  } catch (error) {
    toast({
      title: "Invalid Size",
      description: error.message,
      variant: "destructive",
    });
  }
};
```

### 4. Default Sizes by Widget Type
```typescript
const getDefaultSize = (type: Widget['type']) => {
  switch (type) {
    case 'chart':
      return { width: 500, height: 400 };
    case 'table':
      return { width: 600, height: 450 };
    case 'form':
      return { width: 400, height: 500 };
    case 'stats':
      return { width: 350, height: 200 };
    default:
      return { width: 400, height: 300 };
  }
};
```

## Keyboard Shortcuts (Future Feature)

Rencana untuk keyboard shortcuts:

- `Ctrl + =`: Increase size
- `Ctrl + -`: Decrease size
- `Ctrl + 0`: Reset to default size
- `Ctrl + Shift + R`: Open resize dialog

## Accessibility

### ARIA Labels
```typescript
<Button
  aria-label={`Resize ${widget.title}`}
  title="Resize widget"
  onClick={() => setShowResizeDialog(true)}
>
  <Maximize className="h-3 w-3" />
</Button>
```

### Keyboard Navigation
- Tab untuk fokus ke resize button
- Enter/Space untuk membuka dialog
- Tab dalam dialog untuk navigasi input
- Esc untuk menutup dialog

## Troubleshooting

### Size Not Applied

**Problem**: Ukuran tidak berubah setelah apply

**Solution**:
```typescript
// Pastikan style diterapkan dengan benar
const style = {
  width: widget.size?.width ? `${widget.size.width}px` : undefined,
  height: widget.size?.height ? `${widget.size.height}px` : undefined,
};

// Gunakan !important jika perlu
<div style={{ ...style, minHeight: '300px !important' }}>
```

### Overflow Issues

**Problem**: Widget overflow dari container

**Solution**:
```css
.widget-container {
  max-width: 100%;
  overflow: hidden;
}
```

### Performance

**Problem**: Banyak widget dengan size custom lambat

**Solution**:
```typescript
// Use React.memo untuk optimization
const ResizeDialog = React.memo(({ widget, open, onConfirm }) => {
  // ... component logic
});

// Debounce resize updates
import { debounce } from 'lodash';

const debouncedResize = debounce((widgetId, size) => {
  onResize(widgetId, size);
}, 300);
```

## Examples

### Example 1: Dashboard dengan Mixed Sizes

```typescript
const widgets: Widget[] = [
  {
    id: '1',
    type: 'chart',
    title: 'Large Chart',
    size: { width: 800, height: 500 }
  },
  {
    id: '2',
    type: 'stats',
    title: 'Small Stats',
    size: { width: 300, height: 150 }
  },
  {
    id: '3',
    type: 'table',
    title: 'Wide Table',
    size: { width: 1000, height: 400 }
  }
];
```

### Example 2: Auto-resize Based on Content

```typescript
const autoResize = (widget: Widget, contentHeight: number) => {
  const padding = 60; // Header + padding
  const newHeight = contentHeight + padding;
  
  onResize(widget.id, {
    width: widget.size?.width || 400,
    height: Math.min(Math.max(newHeight, 200), 2000)
  });
};
```

## Future Enhancements

1. **Drag-to-resize**: Resize dengan drag handles
2. **Snap-to-grid**: Snap ke grid saat resize
3. **Preset sizes**: Quick size presets (Small, Medium, Large)
4. **Responsive presets**: Berbeda untuk mobile/tablet/desktop
5. **Size templates**: Save dan reuse size templates
6. **Undo/Redo**: History untuk size changes

## Support

Untuk pertanyaan atau issues terkait resize feature:
- Buka issue di repository
- Check existing documentation
- Hubungi tim developer