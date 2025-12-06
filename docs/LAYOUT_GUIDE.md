# Layout & Drag-Drop Guide

## Overview

Dynamic Dashboard mendukung **dua mode layout** yang dapat dipilih secara dinamis:
1. **Grid Layout** - Widget disusun dalam grid responsif (1-3 kolom)
2. **Flex Layout** - Widget disusun secara vertikal dengan full width

Setiap mode mendukung **drag & drop** untuk reorder widget dengan mudah.

---

## 🎨 Layout Modes

### Grid Layout

Widget disusun dalam grid responsif:
- **Mobile** (xs): 1 kolom
- **Tablet** (md): 2 kolom  
- **Desktop** (lg): 3 kolom

**Karakteristik:**
- ✅ Compact & efisien untuk banyak widget
- ✅ Widget bisa berbeda ukuran (custom width/height)
- ✅ Drag & drop untuk reorder dalam grid
- ✅ Ideal untuk dashboard overview

**Best For:**
- Dashboards dengan banyak widget kecil
- Charts, stats, dan metrics
- Overview pages

### Flex Layout

Widget disusun vertikal dengan full width:
- Setiap widget menggunakan **full width container**
- Widget ditampilkan dari **atas ke bawah**
- Spacing konsisten antar widget

**Karakteristik:**
- ✅ Focus pada satu widget per baris
- ✅ Ideal untuk forms dan tables lebar
- ✅ Drag & drop vertikal (up/down)
- ✅ Lebih mudah dibaca untuk content panjang

**Best For:**
- Forms dengan banyak fields
- Wide tables
- Detailed content pages
- Step-by-step workflows

---

## 🔄 Switching Layout Modes

### Via UI

1. **Locate Layout Selector** di header dashboard (sebelah kiri tombol Save)
2. **Click mode yang diinginkan:**
   - 🔲 **Grid** - Grid layout
   - ☰ **Flex** - Flex layout
3. **Layout berubah instantly** dengan smooth transition

```
┌─────────────────────────────────────────────────┐
│  📊 Dashboard                                   │
│                                                 │
│  [Grid][Flex]  [💾 Save]  [+ Add Widget]      │
└─────────────────────────────────────────────────┘
```

### Programmatically

```typescript
import { LayoutMode } from '@/types/dashboard';

// Change layout mode
const handleLayoutChange = (pageId: string, mode: LayoutMode) => {
  setConfig({
    ...config,
    pages: config.pages.map((page) =>
      page.id === pageId 
        ? { ...page, layoutMode: mode } 
        : page
    ),
  });
};

// Usage
handleLayoutChange('dashboard', 'flex');
handleLayoutChange('analytics', 'grid');
```

### Per Page Configuration

Setiap page dapat memiliki layout mode berbeda:

```typescript
const pages: DashboardPage[] = [
  {
    id: 'home',
    title: 'Dashboard',
    path: '/',
    layoutMode: 'grid',  // Grid layout
    widgets: [...]
  },
  {
    id: 'forms',
    title: 'Forms',
    path: '/forms',
    layoutMode: 'flex',  // Flex layout
    widgets: [...]
  }
];
```

---

## 🖱️ Drag & Drop Features

### How Drag & Drop Works

**Grid Layout:**
- Drag widget ke **any direction** (up, down, left, right)
- Widget akan **reorder** dalam grid
- Menggunakan `rectSortingStrategy` untuk 2D sorting

**Flex Layout:**
- Drag widget **up or down** only
- Widget akan bergeser posisi vertikal
- Menggunakan `verticalListSortingStrategy`

### Visual Feedback

**Saat Dragging:**
- Widget yang di-drag menjadi **semi-transparent** (opacity 50%)
- **Shadow & ring effect** muncul
- Cursor berubah menjadi **grabbing hand**

**Drop Indicators:**
- Border glow pada drop target
- Tooltip "Drop here" muncul
- Smooth animation saat widget berpindah

### Drag Handle

**Location:** Pojok kiri atas widget
**Icon:** ⋮⋮ (GripVertical)
**Behavior:**
- Muncul saat **hover** pada widget
- Background blur dengan backdrop
- Hover effect untuk feedback

```
┌─────────────────────────────────────┐
│ ⋮⋮ Chart Widget          [⤢] [✕]  │
│                                     │
│     📊 Chart content                │
│                                     │
└─────────────────────────────────────┘
```

---

## 💻 Implementation Details

### DashboardPage Component

```typescript
interface DashboardPageProps {
  page: DashboardPageType;
  onLayoutChange?: (pageId: string, layoutMode: LayoutMode) => void;
  // ... other props
}

// Layout selector
<LayoutSelector 
  mode={layoutMode} 
  onChange={handleLayoutChange} 
/>

// Dynamic container classes
const getLayoutContainerClass = () => {
  if (layoutMode === 'grid') {
    return 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';
  } else {
    return 'flex flex-col gap-6';
  }
};

// Dynamic sorting strategy
const getSortingStrategy = () => {
  return layoutMode === 'grid'
    ? rectSortingStrategy
    : verticalListSortingStrategy;
};
```

### DraggableWidget Component

```typescript
interface DraggableWidgetProps {
  widget: Widget;
  layoutMode?: LayoutMode;
  // ... other props
}

// Widget styling based on layout
const style = {
  width: layoutMode === 'grid' && widget.size?.width
    ? `${widget.size.width}px`
    : undefined, // Full width in flex mode
  height: widget.size?.height 
    ? `${widget.size.height}px` 
    : undefined,
};
```

### LayoutSelector Component

```typescript
<div className="flex items-center gap-1 border rounded-md p-1">
  <Button
    variant={mode === 'grid' ? 'default' : 'ghost'}
    onClick={() => onChange('grid')}
  >
    <LayoutGrid className="h-4 w-4 mr-1.5" />
    Grid
  </Button>
  <Button
    variant={mode === 'flex' ? 'default' : 'ghost'}
    onClick={() => onChange('flex')}
  >
    <LayoutList className="h-4 w-4 mr-1.5" />
    Flex
  </Button>
</div>
```

---

## 📐 Layout Behavior

### Grid Layout Behavior

**Responsive Breakpoints:**
```css
/* Mobile First */
.grid-container {
  grid-template-columns: 1fr;              /* 1 column */
}

/* Tablet */
@media (min-width: 768px) {
  .grid-container {
    grid-template-columns: repeat(2, 1fr); /* 2 columns */
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .grid-container {
    grid-template-columns: repeat(3, 1fr); /* 3 columns */
  }
}
```

**Widget Sizing:**
- Custom width **respected** (if set)
- Height **always respected**
- Min height: 300px
- Max width: container width

**Drag Behavior:**
- Widgets can be dropped in any grid cell
- Auto-reflow when widget moved
- Maintains grid structure

### Flex Layout Behavior

**Width:**
- All widgets use **100% width**
- Custom width ignored in flex mode
- Consistent width untuk semua widget

**Height:**
- Custom height **respected**
- Default height if not set
- Min height: 300px

**Drag Behavior:**
- Vertical drag only (up/down)
- Insert between widgets
- Smooth reorder animation

---

## 🎯 Use Cases

### Grid Layout Examples

#### 1. Metrics Dashboard
```typescript
// Ideal: Banyak small widgets
const widgets = [
  { type: 'stats', size: { width: 350, height: 150 } },
  { type: 'chart', size: { width: 500, height: 300 } },
  { type: 'stats', size: { width: 350, height: 150 } },
  { type: 'table', size: { width: 600, height: 400 } },
];
```

#### 2. Analytics Dashboard
```typescript
// Mix of charts dan stats
const widgets = [
  { type: 'chart', chartType: 'line' },
  { type: 'chart', chartType: 'bar' },
  { type: 'chart', chartType: 'pie' },
  { type: 'stats' },
  { type: 'stats' },
  { type: 'table' },
];
```

### Flex Layout Examples

#### 1. Form Page
```typescript
// Long forms work better vertically
const widgets = [
  { type: 'form', fields: [...] },
  { type: 'form', fields: [...] },
  { type: 'button' },
];
```

#### 2. Data Entry
```typescript
// Full width for better UX
const widgets = [
  { type: 'text', content: 'Instructions...' },
  { type: 'form', fields: [...] },
  { type: 'table', tabs: [...] },
  { type: 'button' },
];
```

#### 3. Report Page
```typescript
// Sequential content
const widgets = [
  { type: 'text', variant: 'info' },
  { type: 'chart', size: { height: 400 } },
  { type: 'table' },
  { type: 'stats' },
  { type: 'text', variant: 'success' },
];
```

---

## 🎨 Styling & CSS

### Grid Layout Styles

```typescript
// Container
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"

// Widget
style={{
  width: widget.size?.width ? `${widget.size.width}px` : undefined,
  height: widget.size?.height ? `${widget.size.height}px` : undefined,
}}
```

### Flex Layout Styles

```typescript
// Container
className="flex flex-col gap-6"

// Widget
className="w-full" // Force full width
style={{
  height: widget.size?.height ? `${widget.size.height}px` : undefined,
}}
```

### Drag States

```typescript
// Dragging
className={cn(
  "relative group h-full",
  isDragging && "z-50 shadow-2xl ring-2 ring-primary"
)}

// Drag Handle
className="cursor-grab active:cursor-grabbing 
           opacity-0 group-hover:opacity-100
           bg-background/80 backdrop-blur-sm"
```

---

## 📱 Responsive Behavior

### Grid Layout Responsive

**Desktop (lg):**
```
┌─────────┬─────────┬─────────┐
│ Widget1 │ Widget2 │ Widget3 │
├─────────┼─────────┼─────────┤
│ Widget4 │ Widget5 │ Widget6 │
└─────────┴─────────┴─────────┘
```

**Tablet (md):**
```
┌─────────┬─────────┐
│ Widget1 │ Widget2 │
├─────────┼─────────┤
│ Widget3 │ Widget4 │
├─────────┼─────────┤
│ Widget5 │ Widget6 │
└─────────┴─────────┘
```

**Mobile (xs):**
```
┌─────────────┐
│  Widget1    │
├─────────────┤
│  Widget2    │
├─────────────┤
│  Widget3    │
└─────────────┘
```

### Flex Layout Responsive

**All Breakpoints:**
```
┌─────────────────┐
│    Widget1      │
├─────────────────┤
│    Widget2      │
├─────────────────┤
│    Widget3      │
└─────────────────┘
```

---

## 🔧 Advanced Features

### Custom Layout Strategy

```typescript
// Create custom sorting strategy
import { SortingStrategy } from '@dnd-kit/sortable';

const customStrategy: SortingStrategy = (items, activeIndex, overIndex) => {
  // Custom logic here
  return items;
};

// Use in DndContext
<SortableContext strategy={customStrategy}>
  {/* widgets */}
</SortableContext>
```

### Layout Constraints

```typescript
// Limit widget placement
const canDropWidget = (
  widget: Widget, 
  position: number, 
  layoutMode: LayoutMode
) => {
  if (layoutMode === 'flex') {
    // Only allow certain types in flex
    return ['form', 'table', 'text'].includes(widget.type);
  }
  return true;
};
```

### Auto-Layout Selection

```typescript
// Auto-select layout based on widget types
const getOptimalLayout = (widgets: Widget[]): LayoutMode => {
  const hasLargeForms = widgets.some(
    w => w.type === 'form' && w.fields?.length > 5
  );
  
  const hasWideTables = widgets.some(
    w => w.type === 'table' && w.tabs?.length > 1
  );
  
  return hasLargeForms || hasWideTables ? 'flex' : 'grid';
};
```

---

## 💾 Persistence

### Save Layout Preference

Layout mode disimpan per page:

```typescript
// Save to backend
await saveDashboardPage({
  pageId: page.id,
  pageName: page.title,
  widgets: widgets,
  layoutMode: 'flex', // ✅ Saved!
});

// Response includes layoutMode
{
  "pageId": "dashboard",
  "layoutMode": "flex",
  "widgets": [...]
}
```

### Load Saved Layout

```typescript
// Layout mode loaded automatically
const page = await loadDashboardPage('dashboard');

// Apply to state
setLayoutMode(page.layoutMode || 'grid');
```

---

## 🎯 Best Practices

### When to Use Grid

✅ **Use Grid When:**
- Dashboard has 4+ widgets
- Widgets are similar size
- Quick overview needed
- Screen space limited
- Mix of charts and stats

❌ **Avoid Grid When:**
- Forms with many fields
- Very wide tables
- Sequential workflow
- Single focus needed

### When to Use Flex

✅ **Use Flex When:**
- Forms are primary content
- Wide tables needed
- Step-by-step process
- Reading flow important
- Mobile-first design

❌ **Avoid Flex When:**
- Many small widgets
- Overview dashboard
- Limited vertical space
- Scanning multiple metrics

### Layout Switching

**Do:**
- ✅ Test both layouts during design
- ✅ Use appropriate layout per page
- ✅ Provide easy toggle for users
- ✅ Save user preference
- ✅ Maintain widget order

**Don't:**
- ❌ Switch layout mid-workflow
- ❌ Force one layout everywhere
- ❌ Ignore responsive behavior
- ❌ Reset widget positions
- ❌ Lose user customization

---

## 🐛 Troubleshooting

### Widgets Not Reordering

**Problem:** Drag & drop not working

**Solutions:**
1. Check sensors configured properly
2. Verify `id` unique per widget
3. Ensure DndContext wrapping widgets
4. Check console for errors

```typescript
// Proper sensor setup
const sensors = useSensors(
  useSensor(PointerSensor, {
    activationConstraint: { distance: 8 }
  }),
  useSensor(KeyboardSensor)
);
```

### Layout Not Switching

**Problem:** Toggle tidak mengubah layout

**Solutions:**
1. Verify `onLayoutChange` prop passed
2. Check state update in parent
3. Ensure re-render triggered
4. Clear browser cache

### Widget Sizes Wrong

**Problem:** Widget sizing tidak sesuai

**Solutions:**
1. **Grid mode:** Custom width applied
2. **Flex mode:** Width ignored (100%)
3. Check `widget.size` property
4. Verify CSS not conflicting

### Drag Handle Not Showing

**Problem:** Grip icon tidak muncul

**Solutions:**
1. Hover on widget (opacity transition)
2. Check z-index conflicts
3. Verify group-hover working
4. Inspect CSS classes

---

## 📚 Examples

### Complete Grid Dashboard

```typescript
const GridDashboard = () => {
  const widgets: Widget[] = [
    {
      id: '1',
      type: 'stats',
      title: 'Total Sales',
      stats: [{ label: 'Revenue', value: '$12,345' }],
      size: { width: 400, height: 200 }
    },
    {
      id: '2',
      type: 'chart',
      chartType: 'bar',
      title: 'Monthly Sales',
      data: [...],
      size: { width: 500, height: 400 }
    },
    {
      id: '3',
      type: 'stats',
      title: 'Active Users',
      stats: [{ label: 'Users', value: '1,234' }],
      size: { width: 400, height: 200 }
    },
  ];

  return (
    <DashboardPage
      page={{
        id: 'grid-dashboard',
        title: 'Grid Dashboard',
        path: '/grid',
        layoutMode: 'grid',
        widgets
      }}
    />
  );
};
```

### Complete Flex Dashboard

```typescript
const FlexDashboard = () => {
  const widgets: Widget[] = [
    {
      id: '1',
      type: 'text',
      title: 'Instructions',
      content: 'Fill out the form below...',
      variant: 'info'
    },
    {
      id: '2',
      type: 'form',
      title: 'User Registration',
      fields: [
        { id: 'name', type: 'text', label: 'Name' },
        { id: 'email', type: 'email', label: 'Email' },
        // ... more fields
      ],
      size: { height: 600 }
    },
    {
      id: '3',
      type: 'button',
      title: 'Actions',
      buttons: [
        { id: 'submit', label: 'Submit', variant: 'default' },
        { id: 'cancel', label: 'Cancel', variant: 'outline' }
      ]
    }
  ];

  return (
    <DashboardPage
      page={{
        id: 'flex-dashboard',
        title: 'Form Page',
        path: '/forms',
        layoutMode: 'flex',
        widgets
      }}
    />
  );
};
```

---

## 🚀 Future Enhancements

### Planned Features

1. **Custom Grid Columns**
   - User-defined column count
   - Breakpoint customization
   - Variable column widths

2. **Mixed Layout**
   - Combine grid and flex
   - Widget-specific layout rules
   - Nested layouts

3. **Drag Snap**
   - Snap-to-grid functionality
   - Alignment guides
   - Magnetic edges

4. **Layout Templates**
   - Pre-defined layouts
   - Save custom templates
   - Quick apply

5. **Keyboard Shortcuts**
   - `Ctrl+G` - Switch to Grid
   - `Ctrl+L` - Switch to Flex
   - Arrow keys - Move widget

---

## 📞 Support

**Documentation:**
- API_GUIDE.md - API integration
- RESIZE_GUIDE.md - Widget sizing
- QUICKSTART.md - Getting started

**Need Help?**
- GitHub Issues
- Email support
- Community forum

---

**Last Updated:** 2024-01-15  
**Version:** 1.1.0