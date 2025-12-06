# 🎨 Widget Types Guide

Panduan lengkap untuk semua jenis widget yang tersedia di Dynamic Dashboard.

## 📑 Table of Contents

1. [Chart Widgets](#chart-widgets)
2. [Table Widgets](#table-widgets)
3. [Form Widgets](#form-widgets)
4. [Button Widgets](#button-widgets)
5. [Dialog Widgets](#dialog-widgets)
6. [Text Widgets](#text-widgets)
7. [Stats Widgets](#stats-widgets)
8. [Widget Resize](#widget-resize)
9. [Fullscreen Mode](#fullscreen-mode)

---

## 📊 Chart Widgets

Visualisasi data menggunakan berbagai tipe chart dari Recharts.

### Supported Chart Types

#### 1. Bar Chart
Ideal untuk membandingkan nilai antar kategori.

```typescript
{
  id: "chart-1",
  type: "chart",
  chartType: "bar",
  title: "Monthly Sales",
  data: [
    { name: "Jan", value: 4000 },
    { name: "Feb", value: 3000 },
    { name: "Mar", value: 5000 },
  ],
  size: { width: 100, height: 400 }
}
```

**Best For:**
- Comparing quantities
- Showing categorical data
- Monthly/yearly comparisons

#### 2. Line Chart
Perfect untuk menampilkan trend over time.

```typescript
{
  id: "chart-2",
  type: "chart",
  chartType: "line",
  title: "Revenue Trend",
  data: [
    { name: "Week 1", value: 2400 },
    { name: "Week 2", value: 1398 },
    { name: "Week 3", value: 9800 },
  ]
}
```

**Best For:**
- Time series data
- Trend analysis
- Continuous data

#### 3. Pie Chart
Menampilkan proporsi dan distribusi data.

```typescript
{
  id: "chart-3",
  type: "chart",
  chartType: "pie",
  title: "Product Distribution",
  data: [
    { name: "Product A", value: 400 },
    { name: "Product B", value: 300 },
    { name: "Product C", value: 300 },
  ]
}
```

**Best For:**
- Showing percentages
- Part-to-whole relationships
- Distribution analysis

#### 4. Area Chart
Visualisasi growth dan cumulative data.

```typescript
{
  id: "chart-4",
  type: "chart",
  chartType: "area",
  title: "User Growth",
  data: [
    { name: "Jan", value: 1000 },
    { name: "Feb", value: 1500 },
    { name: "Mar", value: 2000 },
  ]
}
```

**Best For:**
- Growth visualization
- Volume comparison
- Stacked data

### Features
- ✅ Interactive tooltips
- ✅ Responsive design
- ✅ Legend display
- ✅ Custom colors
- ✅ Smooth animations

---

## 📋 Table Widgets

Display data dalam format tabel dengan multiple tabs.

### Configuration

```typescript
{
  id: "table-1",
  type: "table",
  title: "Customer Data",
  tabs: [
    {
      id: "active",
      label: "Active Customers",
      columns: ["ID", "Name", "Email", "Status", "Joined"],
      data: [
        {
          id: "001",
          name: "John Doe",
          email: "john@example.com",
          status: "Active",
          joined: "2024-01-15"
        }
      ]
    },
    {
      id: "pending",
      label: "Pending Customers",
      columns: ["ID", "Name", "Email", "Status", "Requested"],
      data: [...]
    }
  ],
  size: { width: 100, height: 500 }
}
```

### Features
- ✅ Multiple tabs per table
- ✅ Dynamic column configuration
- ✅ Add new tabs on-the-fly
- ✅ Hover effects
- ✅ Scroll for large datasets

### Use Cases
- Customer data
- Order history
- User management
- Report data
- Inventory lists

---

## 📝 Form Widgets

Interactive forms dengan berbagai input types dari Shadcn UI.

### Supported Input Types

#### 1. Text Input
```typescript
{
  id: "field-1",
  type: "text",
  label: "Full Name",
  placeholder: "Enter your name",
  required: true
}
```

#### 2. Email Input
```typescript
{
  id: "field-2",
  type: "email",
  label: "Email Address",
  placeholder: "your.email@example.com",
  required: true
}
```

#### 3. Password Input
```typescript
{
  id: "field-3",
  type: "password",
  label: "Password",
  placeholder: "Enter secure password",
  required: true
}
```

#### 4. Number Input
```typescript
{
  id: "field-4",
  type: "number",
  label: "Age",
  placeholder: "Enter your age"
}
```

#### 5. Textarea
```typescript
{
  id: "field-5",
  type: "textarea",
  label: "Bio",
  placeholder: "Tell us about yourself..."
}
```

#### 6. Select Dropdown
```typescript
{
  id: "field-6",
  type: "select",
  label: "Role",
  placeholder: "Select your role",
  options: [
    { value: "admin", label: "Administrator" },
    { value: "user", label: "User" },
    { value: "guest", label: "Guest" }
  ]
}
```

#### 7. Checkbox
```typescript
{
  id: "field-7",
  type: "checkbox",
  label: "I agree to the terms and conditions",
  required: true,
  defaultValue: false
}
```

#### 8. Switch
```typescript
{
  id: "field-8",
  type: "switch",
  label: "Enable Notifications",
  defaultValue: true
}
```

#### 9. Slider
```typescript
{
  id: "field-9",
  type: "slider",
  label: "Volume",
  min: 0,
  max: 100,
  step: 5,
  defaultValue: 50
}
```

#### 10. Radio Buttons
```typescript
{
  id: "field-10",
  type: "radio",
  label: "Theme",
  options: [
    { value: "light", label: "Light" },
    { value: "dark", label: "Dark" },
    { value: "auto", label: "Auto" }
  ],
  defaultValue: "light"
}
```

### Complete Form Example

```typescript
{
  id: "form-1",
  type: "form",
  title: "User Registration Form",
  description: "Complete the form below to register",
  fields: [
    {
      id: "name",
      type: "text",
      label: "Full Name",
      placeholder: "Enter your name",
      required: true
    },
    {
      id: "email",
      type: "email",
      label: "Email Address",
      placeholder: "your.email@example.com",
      required: true
    },
    {
      id: "role",
      type: "select",
      label: "Role",
      options: [
        { value: "admin", label: "Administrator" },
        { value: "user", label: "User" }
      ]
    },
    {
      id: "notifications",
      type: "switch",
      label: "Enable Notifications",
      defaultValue: true
    },
    {
      id: "terms",
      type: "checkbox",
      label: "I agree to terms",
      required: true
    }
  ],
  submitLabel: "Register"
}
```

### Features
- ✅ Form validation (required fields)
- ✅ 10 different input types
- ✅ Custom labels dan placeholders
- ✅ Default values
- ✅ Accessible (ARIA compliant)
- ✅ Customizable submit button

---

## 🔘 Button Widgets

Collection of action buttons dengan berbagai styles.

### Button Variants

1. **Default** - Primary action button
2. **Destructive** - Delete/remove actions
3. **Outline** - Secondary actions
4. **Secondary** - Alternative actions
5. **Ghost** - Subtle actions
6. **Link** - Navigation/external links

### Button Sizes

1. **Default** - Standard size
2. **Small (sm)** - Compact buttons
3. **Large (lg)** - Prominent actions
4. **Icon** - Icon-only buttons

### Configuration

```typescript
{
  id: "button-1",
  type: "button",
  title: "Action Buttons",
  description: "Various button styles and actions",
  buttons: [
    {
      id: "save",
      label: "Save",
      variant: "default",
      size: "default",
      icon: "Save"
    },
    {
      id: "delete",
      label: "Delete",
      variant: "destructive",
      size: "default",
      icon: "Trash2"
    },
    {
      id: "edit",
      label: "Edit",
      variant: "outline",
      size: "default",
      icon: "Edit"
    },
    {
      id: "download",
      label: "Download",
      variant: "secondary",
      size: "sm",
      icon: "Download"
    }
  ]
}
```

### Available Icons (Lucide React)

Common icons yang sering digunakan:
- `Save`, `Trash2`, `Edit`, `Download`, `Upload`
- `Plus`, `Minus`, `Check`, `X`, `Search`
- `Settings`, `User`, `Users`, `Home`, `Menu`
- `Share2`, `Copy`, `Heart`, `Star`, `Bell`
- `Mail`, `Phone`, `Calendar`, `Clock`, `File`

### Features
- ✅ Multiple variants
- ✅ Icon support (100+ icons)
- ✅ Custom sizes
- ✅ Hover effects
- ✅ Click handlers
- ✅ Accessible

---

## 💬 Dialog Widgets

Interactive modal dialogs untuk confirmations dan forms.

### Configuration

```typescript
{
  id: "dialog-1",
  type: "dialog",
  title: "Dialog Component",
  description: "Click to open a dialog modal",
  dialogTitle: "Confirm Action",
  dialogContent: "Are you sure you want to proceed with this action? This cannot be undone.",
  triggerLabel: "Open Dialog"
}
```

### Features
- ✅ Modal overlay
- ✅ Smooth animations
- ✅ Customizable title & content
- ✅ Cancel & Confirm buttons
- ✅ Click outside to close
- ✅ ESC key to close
- ✅ Focus management
- ✅ Accessible (ARIA)

### Use Cases
- Confirmation dialogs
- Delete confirmations
- Quick forms
- Information display
- Alerts & warnings

---

## 📄 Text Widgets

Display textual content dengan berbagai variants.

### Variants

1. **Default** - Standard text display
2. **Success** - Success messages (green)
3. **Warning** - Warning messages (yellow)
4. **Error** - Error messages (red)
5. **Info** - Information messages (blue)

### Configuration

```typescript
{
  id: "text-1",
  type: "text",
  title: "Important Notice",
  content: "This is a text widget that can display important information, announcements, or any textual content. It supports multiple variants for different use cases.",
  variant: "info"
}
```

### Features
- ✅ 5 color variants
- ✅ Multi-line support
- ✅ Whitespace preserved
- ✅ Responsive text
- ✅ Custom styling per variant

### Use Cases
- Announcements
- Instructions
- Notices
- Help text
- Alerts

---

## 📊 Stats Widgets

Display key metrics dengan trend indicators.

### Configuration

```typescript
{
  id: "stats-1",
  type: "stats",
  title: "Key Metrics",
  stats: [
    {
      id: "revenue",
      label: "Total Revenue",
      value: "$45,231",
      change: 12.5,
      trend: "up",
      icon: "DollarSign"
    },
    {
      id: "users",
      label: "Active Users",
      value: "1,234",
      change: 8.2,
      trend: "up",
      icon: "Users"
    },
    {
      id: "orders",
      label: "Orders",
      value: "567",
      change: -3.1,
      trend: "down",
      icon: "ShoppingCart"
    },
    {
      id: "satisfaction",
      label: "Satisfaction",
      value: "98%",
      change: 2.4,
      trend: "up",
      icon: "Heart"
    }
  ]
}
```

### Trend Indicators

- **up** 📈 - Green color, positive change
- **down** 📉 - Red color, negative change
- **neutral** ➡️ - Gray color, no change

### Features
- ✅ Multiple stats per widget
- ✅ Trend indicators (up/down/neutral)
- ✅ Percentage change display
- ✅ Icon support
- ✅ Hover effects
- ✅ Responsive grid layout

### Use Cases
- Dashboard KPIs
- Performance metrics
- Business analytics
- Real-time statistics
- Summary cards

---

## 📏 Widget Resize

Setiap widget dapat di-resize menggunakan drag handles.

### How to Resize

1. **Hover** ke widget untuk menampilkan resize handles
2. **Drag** dari edge atau corner untuk resize
3. Resize handles tersedia di:
   - Top edge
   - Bottom edge
   - Left edge
   - Right edge
   - Bottom-right corner (diagonal resize)

### Features
- ✅ Visual resize handles (muncul on hover)
- ✅ Smooth resize animation
- ✅ Minimum size constraints
- ✅ Responsive behavior
- ✅ Size state persisted

### Size Configuration

```typescript
{
  id: "widget-1",
  type: "chart",
  // ... other properties
  size: {
    width: 100,  // percentage of container
    height: 400  // pixels
  }
}
```

---

## 🖥️ Fullscreen Mode

Toggle fullscreen untuk focus pada single widget.

### How to Use

1. **Hover** ke widget
2. **Click** icon maximize (⛶) di pojok kanan atas
3. Widget akan expand ke fullscreen
4. **Click** icon minimize (⊟) untuk exit

### Features
- ✅ Smooth enter/exit animations
- ✅ Fixed position overlay
- ✅ Max width container
- ✅ Scroll support untuk large content
- ✅ ESC key to exit (coming soon)
- ✅ Focus management

### Best For
- Detailed chart analysis
- Large tables
- Long forms
- Detailed content viewing

---

## 🎯 Widget Best Practices

### 1. Chart Widgets
- Use appropriate chart type for data
- Keep data points reasonable (< 20 for readability)
- Use contrasting colors
- Add meaningful labels

### 2. Table Widgets
- Limit columns to essential data
- Use tabs for different data categories
- Keep row count manageable
- Add pagination for large datasets

### 3. Form Widgets
- Group related fields
- Use appropriate input types
- Mark required fields
- Provide clear labels
- Add helpful placeholders

### 4. Button Widgets
- Use appropriate variants
- Group related actions
- Add icons for clarity
- Use descriptive labels

### 5. Dialog Widgets
- Keep content concise
- Use for confirmations
- Clear call-to-action
- Easy to dismiss

### 6. Text Widgets
- Choose appropriate variant
- Keep messages concise
- Use for important info
- Update regularly

### 7. Stats Widgets
- Display key metrics only
- Use meaningful labels
- Show trends when relevant
- Update in real-time if possible

---

## 📚 Quick Reference

### Widget Type Summary

| Widget Type | Best For | Key Features |
|-------------|----------|--------------|
| **Chart** | Data visualization | 4 chart types, interactive |
| **Table** | Tabular data | Multi-tab, dynamic columns |
| **Form** | User input | 10 input types, validation |
| **Button** | Actions | 6 variants, icons |
| **Dialog** | Confirmations | Modal, accessible |
| **Text** | Content | 5 variants, styling |
| **Stats** | Metrics | Trends, icons |

### Common Properties

All widgets support:
```typescript
{
  id: string;           // Unique identifier
  type: WidgetType;     // Widget type
  title: string;        // Widget title
  size?: {              // Optional size
    width: number;
    height: number;
  }
}
```

---

## 🚀 Examples Gallery

### Dashboard Analytics Page
```typescript
{
  id: "analytics",
  title: "Analytics Dashboard",
  path: "/analytics",
  widgets: [
    // Revenue chart
    { type: "chart", chartType: "line", ... },
    // User growth
    { type: "chart", chartType: "area", ... },
    // Key metrics
    { type: "stats", ... }
  ]
}
```

### Forms & Inputs Page
```typescript
{
  id: "forms",
  title: "Forms & Inputs",
  path: "/forms",
  widgets: [
    // Registration form
    { type: "form", fields: [...], ... },
    // Action buttons
    { type: "button", buttons: [...], ... },
    // Confirmation dialog
    { type: "dialog", ... }
  ]
}
```

### Data Tables Page
```typescript
{
  id: "tables",
  title: "Data Tables",
  path: "/tables",
  widgets: [
    // Customer data with tabs
    { type: "table", tabs: [...], ... },
    // Notice
    { type: "text", variant: "info", ... }
  ]
}
```

---

## 💡 Tips & Tricks

1. **Performance**: Limit widgets per page (< 10 for best performance)
2. **UX**: Group related widgets together
3. **Accessibility**: Always provide labels and descriptions
4. **Responsive**: Test on different screen sizes
5. **Consistency**: Use similar styles across dashboard
6. **Updates**: Keep data fresh with periodic updates

---

## 🔗 Related Documentation

- [README.md](./README.md) - Getting started
- [FEATURES.md](./FEATURES.md) - Detailed features
- [DEMO_GUIDE.md](./DEMO_GUIDE.md) - Demo walkthrough
- [EXTENDING.md](./EXTENDING.md) - Development guide

---

**Happy Building! 🎨**