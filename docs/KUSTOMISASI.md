---
layout: doc
---

# Panduan Kustomisasi

Panduan extend dan customize Dynamic Dashboard.

## 🎨 Custom Widget

### Buat Widget Baru

```typescript
// src/components/dashboard/widgets/CustomWidget.tsx
interface CustomWidgetProps {
  title: string
  data: any
}

export function CustomWidget({ title, data }: CustomWidgetProps) {
  return (
    <div className="p-4 border rounded-lg">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div>{/* Custom content di sini */}</div>
    </div>
  )
}
```

### Register Widget

```typescript
// src/components/dashboard/WidgetFactory.tsx
function renderWidget(widget: Widget) {
  switch (widget.type) {
    case 'custom':
      return <CustomWidget {...widget} />
    // ... cases lainnya
  }
}
```

## 🎯 Custom Styling

### Dengan Tailwind

```typescript
<div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 rounded-xl shadow-lg">
  Custom styled widget
</div>
```

### Dengan CSS Module

```css
/* Widget.module.css */
.customWidget {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 24px;
  border-radius: 12px;
}
```

## 🔌 Custom API Integration

```typescript
// src/services/customApi.ts
import { apiClient } from './api'

export async function fetchCustomData() {
  const response = await apiClient.get('/custom/endpoint')
  return response.data
}
```

## 🎨 Custom Theme

```typescript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
        secondary: '#your-color'
      }
    }
  }
}
```

## 📦 Custom Hooks

```typescript
// src/hooks/useCustomHook.ts
export function useCustomHook() {
  const [state, setState] = useState()
  
  // Custom logic here
  
  return { state, setState }
}
```

---

**Terakhir Update**: 2024-01-16
