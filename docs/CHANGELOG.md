# Changelog

All notable changes to the Dynamic Dashboard project will be documented in this file.

## [1.2.0] - 2024-01-16

### 🚀 Documentation Improvements

#### VitePress Integration
- **Migrated to VitePress**: Replaced custom HTML documentation viewer with VitePress
- **Zero Custom Code**: No need to maintain custom documentation code anymore
- **Auto-Generated Navigation**: Sidebar automatically generated from markdown files
- **Built-in Search**: Local search functionality out of the box (Ctrl/Cmd + K)
- **Better UX**: Modern, fast, and responsive documentation interface
- **Dark Mode**: Automatic theme support with smooth transitions
- **Hot Reload**: Instant preview of documentation changes during development

#### New Documentation Commands
- `npm run docs:dev` - Start VitePress development server
- `npm run docs:build` - Build static documentation site
- `npm run docs:preview` - Preview built documentation

#### Benefits
- **No Code Maintenance**: VitePress handles all UI/UX automatically
- **Future-Proof**: New markdown files automatically appear in navigation
- **Better Developer Experience**: Syntax highlighting, copy buttons, mobile support
- **Production Ready**: Can build and deploy static documentation site

### 🐛 Bug Fixes

#### Console Warnings Resolved
- **Fixed**: Removed `rolldown-vite` override that caused VitePress compatibility warning
- **Fixed**: Changed code blocks from ````env` to ````bash` for proper syntax highlighting
- **Result**: Clean console output with no warnings during development and build

### 🗑️ Removed
- `docs/index.html` - Custom documentation viewer (replaced by VitePress)
- Custom HTML/CSS/JavaScript for documentation viewer

### 📝 Updated
- `README.md` - Updated documentation commands to use VitePress
- `docs/README.md` - Comprehensive guide about VitePress documentation
- `package.json` - New scripts for VitePress commands
- `.gitignore` - Added VitePress cache and build directories

---

## [1.1.0] - 2024-01-15

### 🎉 Major Features Added

#### 1. Layout Modes (Grid & Flex)
- **Grid Layout**: Responsive grid (1-3 columns) for compact widget display
- **Flex Layout**: Full-width vertical layout for forms and tables
- **Layout Selector**: Toggle between modes with button in header
- **Per-Page Settings**: Each page can have different layout mode
- **Persistent**: Layout preference saved per page

#### 2. Enhanced Drag & Drop
- **Multi-Directional**: Drag widgets in any direction (up, down, left, right)
- **Grid Mode**: 2D reordering with rectSortingStrategy
- **Flex Mode**: Vertical reordering with verticalListSortingStrategy
- **Visual Feedback**: Shadow, ring effect, opacity changes
- **Drag Handle**: Grip icon (⋮⋮) appears on hover

#### 3. Widget Resize
- **Resize Dialog**: Set custom width and height (200-2000px)
- **Validation**: Min/max size constraints
- **Layout Aware**: Grid mode = custom width, Flex mode = full width
- **Persistent**: Size saved and applied correctly

#### 4. Save to Backend (API Integration)
- **Save Button**: In header with loading state
- **Axios Integration**: Full HTTP client setup
- **Backend Example**: Express.js server included
- **API Endpoints**: Save, load, delete configurations
- **Authentication**: Token support built-in

#### 5. Toast Notifications
- **Success Messages**: Dashboard saved confirmation
- **Error Messages**: Detailed error information
- **Layout Changes**: Notification when switching modes
- **Auto-Dismiss**: After 5 seconds

### 📦 New Components
- `LayoutSelector.tsx` - Grid/Flex toggle component
- `FlexLayoutContainer.tsx` - Flex layout drag container
- `DropIndicator.tsx` - Visual drop zone indicators
- `ResizeDialog.tsx` - Widget resize dialog
- `toast.tsx` & `toaster.tsx` - Notification system

### 🔧 New Services
- `api.ts` - Axios API service with interceptors
- `use-toast.ts` - Toast notification hook

### 📚 Documentation
- Consolidated documentation into `/docs` folder
- `GUIDE.md` - Complete usage guide (542 lines)
- Web-based documentation viewer (`docs/index.html`)
- Updated README.md with concise overview
- All docs accessible via web interface

### 🎨 UI Improvements
- Layout selector in header
- Enhanced widget controls with tooltips
- Drag handle with backdrop blur
- Visual feedback during drag operations
- Improved button styling and states

### 🔄 API Changes
- Added `layoutMode` to DashboardPage type
- Added `position` property to all widget types
- Added `LayoutMode` type: "grid" | "flex"
- Added `WidgetPosition` interface

### 🐛 Bug Fixes
- Fixed setState in useEffect warning
- Fixed type-only import errors
- Fixed duplicate imports in App.tsx
- Fixed toast type definitions

### ⚡ Performance
- Optimized drag sensors configuration
- Efficient CSS transforms for animations
- Debounced resize operations
- Lazy loading for dialogs

---

## [2.0.0] - 2024-12-06

### 🎉 Major Update - Shadcn UI Integration & Widget Resize

### ✨ Added

#### New Widget Types
- **Form Widget** - Interactive forms dengan 10 input types
  - Text, Email, Password, Number inputs
  - Textarea untuk multi-line text
  - Select dropdown dengan options
  - Checkbox untuk boolean selection
  - Switch toggle component
  - Slider untuk numeric range
  - Radio buttons untuk single choice
- **Button Widget** - Collection of action buttons
  - 6 variants (default, destructive, outline, secondary, ghost, link)
  - 4 sizes (default, sm, lg, icon)
  - Icon support dari Lucide React
- **Dialog Widget** - Interactive modal dialogs
  - Confirmation dialogs
  - Custom title & content
  - Cancel & Confirm actions
- **Text Widget** - Display textual content
  - 5 variants (default, success, warning, error, info)
  - Color-coded backgrounds
  - Multi-line support
- **Stats Widget** - Display key metrics
  - Trend indicators (up/down/neutral)
  - Percentage change display
  - Icon support
  - Multiple stats per widget

#### Shadcn UI Components
- Input component dengan validation
- Label component untuk forms
- Textarea component
- Select component dengan dropdown
- Checkbox component
- Switch toggle component
- Slider component dengan range
- Dialog component dengan overlay
- All components fully accessible (ARIA compliant)

#### Widget Features
- **Widget Resize** - Setiap widget dapat di-resize
  - Visual resize handles (muncul on hover)
  - Drag from edges (top, bottom, left, right)
  - Drag from corner untuk diagonal resize
  - Minimum size constraints
  - Size state persisted
- **Fullscreen Mode** - Toggle fullscreen untuk setiap widget
  - Maximize button on hover
  - Fixed overlay dengan max-width container
  - Exit dengan minimize button
  - Scroll support untuk large content
- **Size Configuration** - Optional size property untuk semua widgets
  - Width dan height dapat di-configure
  - Responsive behavior maintained

#### New Pages
- **Forms & Inputs** (`/forms`) - Showcase form components
  - User registration form
  - Action buttons collection
  - Dialog component demo
- **UI Components** (`/components`) - Showcase UI components
  - Text widget dengan info variant
  - Stats widget dengan key metrics
  - Settings form dengan slider & radio

#### Dependencies
- `react-resizable-panels` - Widget resize functionality
- `@radix-ui/react-dialog` - Dialog primitive
- `@radix-ui/react-label` - Label primitive
- `@radix-ui/react-switch` - Switch toggle primitive
- `@radix-ui/react-checkbox` - Checkbox primitive
- `@radix-ui/react-radio-group` - Radio buttons primitive
- `@radix-ui/react-select` - Select dropdown primitive
- `@radix-ui/react-slider` - Slider primitive
- `@radix-ui/react-toast` - Toast notifications (prepared)

### 🔄 Changed

#### Component Updates
- **DraggableWidget** - Updated untuk support semua widget types baru
  - Added ResizableWidget wrapper
  - Support fullscreen mode
  - Improved drag handle positioning
- **DashboardPage** - Enhanced widget management
  - Added widget type selector dengan 7 options
  - Fullscreen state management
  - Resize handler integration
  - Improved dropdown menu styling
- **App.tsx** - Extended widget creation logic
  - Handler untuk semua widget types baru
  - Resize widget handler
  - Auto-generated sample data untuk new widgets

#### Type System
- **dashboard.ts** - Comprehensive type definitions
  - FormWidget type dengan FormField interface
  - ButtonWidget type dengan button configuration
  - DialogWidget type
  - TextWidget type dengan variants
  - StatsWidget type dengan trend indicators
  - Union type Widget updated untuk include all types
  - Size property added ke all widget types

#### Sample Data
- **sampleData.ts** - Extended dengan new widgets
  - Forms & Inputs page dengan 3 widgets
  - UI Components page dengan 3 widgets
  - Comprehensive examples untuk setiap widget type
  - New sidebar menu items

### 🎨 Improved

#### UI/UX Enhancements
- Hover effects pada semua interactive elements
- Smooth animations untuk resize & fullscreen
- Visual feedback untuk drag operations
- Better spacing dan layout
- Consistent styling across all components
- Accessible keyboard navigation

#### Documentation
- **README.md** - Updated dengan all new features
- **WIDGETS_GUIDE.md** - Comprehensive guide untuk all widget types
  - Detailed configuration examples
  - Best practices
  - Use cases
  - Quick reference table
- **FEATURES.md** - Enhanced feature descriptions
- **DEMO_GUIDE.md** - Updated demo flow
- **EXTENDING.md** - Added new widget creation guide

### 🐛 Fixed
- TypeScript strict mode compliance
- Empty interface warnings fixed
- Type safety untuk all components
- Form validation proper type guards
- Icon component type assertions

### 📝 Documentation
- Created WIDGETS_GUIDE.md (802 lines)
- Updated README.md dengan new features
- Added CHANGELOG.md
- Comprehensive examples untuk setiap widget type

---

## [1.0.0] - 2024-12-05

### Initial Release

#### ✨ Features
- **Chart Widgets** - 4 chart types (bar, line, pie, area)
- **Table Widgets** - Multi-tab tables dengan dynamic columns
- **Drag & Drop** - Widget dan sidebar reorganization
- **Dynamic Sidebar** - Hierarchical menu dengan icons
- **Responsive Design** - Mobile, tablet, desktop support
- **TypeScript** - Full type safety
- **Tailwind CSS** - Modern styling
- **DnD Kit** - Smooth drag & drop animations

#### 📦 Core Components
- ChartWidget
- TableWidget
- DraggableWidget
- DashboardPage
- Sidebar
- Basic UI components (Button, Card, Table, Tabs)

#### 🎨 UI Features
- Dark mode ready
- Shadcn UI inspired design
- Lucide React icons
- Recharts integration

#### 📚 Documentation
- README.md
- FEATURES.md
- DEMO_GUIDE.md
- EXTENDING.md

---

## Version Format

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

### Types of Changes
- `Added` for new features
- `Changed` for changes in existing functionality
- `Deprecated` for soon-to-be removed features
- `Removed` for now removed features
- `Fixed` for any bug fixes
- `Security` for vulnerability fixes