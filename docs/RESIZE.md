---
layout: doc
---

# Panduan Resize Widget

Panduan lengkap untuk resize widget di Dynamic Dashboard.

## 🎯 Cara Resize Widget

### Via Dialog
1. Hover pada widget
2. Klik icon resize (⤢)
3. Masukkan width (px)
4. Masukkan height (px)
5. Klik "Terapkan"

## 📏 Batasan Ukuran

### Width
- **Minimum**: 200px
- **Maximum**: 2000px
- **Default**: Auto (sesuai layout)

### Height
- **Minimum**: 200px
- **Maximum**: 2000px
- **Default**: Auto (fit content)

## 🎨 Behavior Per Layout

### Grid Mode
- Width: Custom (200-2000px)
- Height: Custom (200-2000px)
- Responsive breakpoint aware

### Flex Mode
- Width: Full (100%)
- Height: Custom (200-2000px)
- Vertical stacking only

## 💻 Programmatically

```typescript
// Update widget size
const updatedWidget = {
  ...widget,
  size: {
    width: 600,
    height: 400
  }
}

// Apply to state
setWidgets(widgets.map(w => 
  w.id === widget.id ? updatedWidget : w
))
```

## ✅ Validasi

```typescript
function validateSize(width: number, height: number) {
  if (width < 200 || width > 2000) {
    return 'Width harus 200-2000px'
  }
  if (height < 200 || height > 2000) {
    return 'Height harus 200-2000px'
  }
  return null
}
```

---

**Terakhir Update**: 2024-01-16
