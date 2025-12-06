# Dynamic Dashboard - Complete Guide

## 📚 Table of Contents

1. [Quick Start](#quick-start)
2. [Features Overview](#features-overview)
3. [Layout Modes](#layout-modes)
4. [Widget Management](#widget-management)
5. [Drag & Drop](#drag--drop)
6. [API Integration](#api-integration)
7. [Customization](#customization)
8. [Troubleshooting](#troubleshooting)

---

## Quick Start

### Installation

```bash
# Clone and install
npm install

# Setup environment
cp .env.example .env

# Run development server
npm run dev
```

### Basic Usage

1. **Add Widget**: Click "+ Add Widget" → Choose type
2. **Resize Widget**: Hover → Click ⤢ → Set dimensions
3. **Reorder Widget**: Hover → Drag ⋮⋮ handle
4. **Change Layout**: Click [Grid] or [Flex] toggle
5. **Save Dashboard**: Click "Save Dashboard" button

---

## Features Overview

### Core Features

- ✅ **Dynamic Widgets**: Charts, tables, forms, buttons, dialogs, text, stats
- ✅ **Layout Modes**: Grid (1-3 columns) & Flex (full width)
- ✅ **Drag & Drop**: Multi-directional reordering
- ✅ **Resize Widgets**: Custom width & height (200-2000px)
- ✅ **Save to Backend**: Axios API integration
- ✅ **Toast Notifications**: Visual feedback
- ✅ **Responsive Design**: Mobile, tablet, desktop
- ✅ **TypeScript**: Full type safety
- ✅ **Dark Mode**: Built-in theme support

### Widget Types

1. **Chart** - Line, Bar, Pie, Area charts (Recharts)
2. **Table** - Multi-tab tables with dynamic data
3. **Form** - Text, email, select, checkbox, switch, slider, radio
4. **Button** - Multiple variants and sizes
5. **Dialog** - Modal popups
6. **Text** - Rich content with variants
7. **Stats** - Metrics with trends

---

## Layout Modes

### Grid Layout

**Best For:** Dashboards, analytics, overview pages

**Features:**
- 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
- Drag any direction (up, down, left, right)
- Custom widget sizes
- Compact display

**Usage:**
```typescript
layoutMode: 'grid'
```

### Flex Layout

**Best For:** Forms, wide tables, sequential content

**Features:**
- Full width for all widgets
- Vertical stacking (top to bottom)
- Drag up/down only
- Better for reading flow

**Usage:**
```typescript
layoutMode: 'flex'
```

### Switching Layouts

**Via UI:**
```
[Grid] [Flex]  ← Click to toggle
```

**Programmatically:**
```typescript
handleLayoutChange(pageId, 'flex');
```

---

## Widget Management

### Adding Widgets

```typescript
// Via UI
Click "+ Add Widget" → Select type

// Programmatically
handleAddWidget(pageId, 'chart');
```

### Resizing Widgets

```typescript
// Via UI
Hover widget → Click ⤢ → Input size → Apply

// Programmatically
handleResizeWidget(pageId, widgetId, { 
  width: 600, 
  height: 400 
});

// In widget definition
{
  id: 'chart-1',
  type: 'chart',
  size: { width: 600, height: 400 }
}
```

**Size Constraints:**
- Min: 200px × 200px
- Max: 2000px × 2000px
- Grid mode: custom width & height
- Flex mode: height only (width = 100%)

### Removing Widgets

```typescript
// Via UI
Hover widget → Click ✕

// Programmatically
handleRemoveWidget(pageId, widgetId);
```

---

## Drag & Drop

### Grid Mode Drag

- **Direction**: Any (up, down, left, right)
- **Behavior**: 2D reordering in grid
- **Strategy**: `rectSortingStrategy`

### Flex Mode Drag

- **Direction**: Vertical (up, down)
- **Behavior**: Sequential reordering
- **Strategy**: `verticalListSortingStrategy`

### Visual Feedback

- Semi-transparent widget (50% opacity)
- Shadow & ring effect
- Drag handle (⋮⋮) on hover
- Smooth animations

### Usage

1. Hover over widget
2. Click and hold drag handle (⋮⋮)
3. Drag to desired position
4. Release to drop

---

## API Integration

### Setup

```bash
# Install backend dependencies
npm install express cors body-parser

# Run backend server
node backend-example.js

# Server: http://localhost:3000
```

### Environment Configuration

```bash
# .env
VITE_API_URL=http://localhost:3000/api
```

### Available Endpoints

**Save Dashboard Page:**
```typescript
POST /api/dashboard/save
{
  "pageId": "dashboard",
  "pageName": "Main Dashboard",
  "widgets": [...],
  "layoutMode": "grid"
}
```

**Save Full Configuration:**
```typescript
POST /api/dashboard/save-config
{
  "sidebar": [...],
  "pages": [...]
}
```

**Load Configuration:**
```typescript
GET /api/dashboard/config
```

**Load Specific Page:**
```typescript
GET /api/dashboard/page/:pageId
```

**Delete Page:**
```typescript
DELETE /api/dashboard/page/:pageId
```

### Using API Service

```typescript
import { saveDashboardPage, loadDashboardConfig } from '@/services/api';

// Save dashboard
const response = await saveDashboardPage({
  pageId: page.id,
  pageName: page.title,
  widgets: widgets,
});

// Load configuration
const config = await loadDashboardConfig();
```

### Authentication

```typescript
// Set token (if needed)
localStorage.setItem('auth_token', 'your_token');

// Token automatically added to requests
// Authorization: Bearer your_token
```

---

## Customization

### Creating Custom Widget Types

```typescript
// 1. Define type in types/dashboard.ts
export interface CustomWidget {
  id: string;
  type: 'custom';
  title: string;
  data: any;
  size?: { width: number; height: number };
  position?: WidgetPosition;
}

// 2. Add to Widget union type
export type Widget = ChartWidget | TableWidget | CustomWidget;

// 3. Create component
const CustomWidget: React.FC<{ widget: CustomWidget }> = ({ widget }) => {
  return <div>{/* Your custom content */}</div>;
};

// 4. Add to DraggableWidget switch
case 'custom':
  return <CustomWidget widget={widget} />;
```

### Custom Chart Types

```typescript
// Add new chart type
chartType: 'scatter' // Add to ChartType union

// Update ChartWidget component
case 'scatter':
  return <ScatterChart data={widget.data}>...</ScatterChart>;
```

### Styling

```typescript
// Custom Tailwind classes
className="custom-widget bg-gradient-to-r from-blue-500 to-purple-500"

// Custom size constraints
const MIN_WIDTH = 300;
const MAX_WIDTH = 1500;
```

---

## Troubleshooting

### Common Issues

**1. Layout not switching**
- Check `onLayoutChange` prop passed to DashboardPage
- Verify state update in parent component
- Clear browser cache and restart dev server

**2. Drag & drop not working**
- Ensure widget IDs are unique
- Check DndContext properly wrapping widgets
- Verify sensors configured correctly
- Test with different browsers

**3. Widget size not applying**
- Grid mode: both width & height applied
- Flex mode: only height applied (width = 100%)
- Check style object in DraggableWidget
- Use browser DevTools to inspect styles

**4. Save button shows error**
- Ensure backend server is running: `node backend-example.js`
- Check `.env` file: `VITE_API_URL=http://localhost:3000/api`
- Restart dev server after changing `.env`
- Check browser console for detailed errors

**5. Toast notifications not showing**
- Verify `<Toaster />` component in App.tsx
- Check browser console for errors
- Restart dev server
- Clear browser cache

**6. CORS errors**
- Backend example includes CORS
- For custom backend: `app.use(cors({ origin: 'http://localhost:5173' }))`
- Check backend console logs

### Performance Tips

- Limit number of widgets per page (<20 for optimal performance)
- Use default sizes when possible (avoid unnecessary custom sizing)
- Batch operations when adding multiple widgets
- Use React DevTools to identify re-render issues

### Debug Mode

```typescript
// Enable console logging
const DEBUG = true;

if (DEBUG) {
  console.log('Widget added:', widget);
  console.log('Layout changed:', layoutMode);
}
```

---

## Best Practices

### Layout Selection

**Use Grid When:**
- Dashboard with 4+ small widgets
- Metrics and analytics overview
- Charts and stats display
- Screen space is limited

**Use Flex When:**
- Forms with many fields
- Wide data tables
- Sequential workflow
- Reading flow is important

### Widget Sizing

**Recommended Sizes:**
- **Stats**: 350×150 to 400×200
- **Charts**: 500×400 to 800×500
- **Tables**: 600×400 to 1000×600
- **Forms**: 400×500 to 600×700

**Aspect Ratios:**
- Charts: 4:3 or 16:9
- Stats: 2:1 or 3:1
- Tables: 3:2 or 2:1

### Performance

- ✅ Use React.memo for expensive components
- ✅ Debounce resize operations
- ✅ Lazy load dialogs
- ✅ Optimize drag sensors
- ✅ Use CSS transforms for animations

### Security

- ✅ Use environment variables for API URLs
- ✅ Never hardcode API keys
- ✅ Validate user input
- ✅ Sanitize data before rendering
- ✅ Implement proper authentication

---

## TypeScript Types

### Core Types

```typescript
// Layout mode
type LayoutMode = 'grid' | 'flex';

// Widget position
interface WidgetPosition {
  x: number;
  y: number;
  order?: number;
}

// Widget size
interface WidgetSize {
  width: number;
  height: number;
}

// Dashboard page
interface DashboardPage {
  id: string;
  title: string;
  path: string;
  widgets: Widget[];
  layoutMode?: LayoutMode;
}

// Dashboard config
interface DashboardConfig {
  sidebar: SidebarItem[];
  pages: DashboardPage[];
}
```

---

## Keyboard Shortcuts (Planned)

Future enhancement:
- `Ctrl+G` - Switch to Grid layout
- `Ctrl+L` - Switch to Flex layout
- `Ctrl+S` - Save dashboard
- `Ctrl+Z` - Undo
- `Ctrl+Y` - Redo
- `Arrow Keys` - Move selected widget

---

## Examples

### Complete Dashboard Example

```typescript
const myDashboard: DashboardPage = {
  id: 'my-dashboard',
  title: 'My Dashboard',
  path: '/my-dashboard',
  layoutMode: 'grid',
  widgets: [
    {
      id: 'stats-1',
      type: 'stats',
      title: 'Key Metrics',
      stats: [
        { id: '1', label: 'Revenue', value: '$12,345', trend: 'up', change: 12.5 }
      ],
      size: { width: 400, height: 200 }
    },
    {
      id: 'chart-1',
      type: 'chart',
      chartType: 'bar',
      title: 'Sales Overview',
      data: [
        { name: 'Jan', value: 100 },
        { name: 'Feb', value: 200 }
      ],
      size: { width: 600, height: 400 }
    }
  ]
};
```

---

## Support

- 📖 Documentation: `/docs` folder
- 🐛 Issues: GitHub Issues
- 💬 Discussions: GitHub Discussions
- 📧 Email: support@example.com

---

## Version

**Current Version:** 1.1.0  
**Last Updated:** 2024-01-15  
**Status:** Production Ready ✅

---

**Built with:** React, TypeScript, Vite, Tailwind CSS, Shadcn UI, Radix UI, DnD Kit, Recharts, Axios