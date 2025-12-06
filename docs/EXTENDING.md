# 🔧 Extending Dynamic Dashboard

Panduan lengkap untuk developer yang ingin mengembangkan dan meng-extend dashboard ini.

## 📚 Table of Contents

1. [Adding New Chart Types](#adding-new-chart-types)
2. [Creating Custom Widgets](#creating-custom-widgets)
3. [Adding New UI Components](#adding-new-ui-components)
4. [Integrating with Backend API](#integrating-with-backend-api)
5. [Adding Persistence](#adding-persistence)
6. [Custom Themes](#custom-themes)
7. [Advanced Features](#advanced-features)

---

## 1. Adding New Chart Types

### Step 1: Update Types

```typescript
// src/types/dashboard.ts
export type ChartType = "pie" | "bar" | "line" | "area" | "radar" | "scatter";
```

### Step 2: Add Chart Implementation

```typescript
// src/components/dashboard/ChartWidget.tsx
import { RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";

// Inside renderChart() method
case 'radar':
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={widget.data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="name" />
        <PolarRadiusAxis />
        <Radar
          name="Values"
          dataKey="value"
          stroke="#8884d8"
          fill="#8884d8"
          fillOpacity={0.6}
        />
        <Legend />
        <Tooltip />
      </RadarChart>
    </ResponsiveContainer>
  );

case 'scatter':
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart>
        <CartesianGrid />
        <XAxis dataKey="x" name="X Axis" />
        <YAxis dataKey="y" name="Y Axis" />
        <Tooltip cursor={{ strokeDasharray: '3 3' }} />
        <Scatter name="Data" data={widget.data} fill="#8884d8" />
      </ScatterChart>
    </ResponsiveContainer>
  );
```

### Step 3: Update Sample Data

```typescript
// src/data/sampleData.ts
{
  id: "chart-radar",
  type: "chart",
  chartType: "radar",
  title: "Performance Metrics",
  data: [
    { name: "Speed", value: 80 },
    { name: "Quality", value: 90 },
    { name: "Cost", value: 70 },
    { name: "Reliability", value: 85 },
  ],
}
```

---

## 2. Creating Custom Widgets

### Step 1: Define Widget Type

```typescript
// src/types/dashboard.ts
export interface CustomWidget {
  id: string;
  type: "custom";
  customType: "calendar" | "weather" | "notes";
  title: string;
  config: Record<string, any>;
}

export type Widget = ChartWidget | TableWidget | CustomWidget;
```

### Step 2: Create Widget Component

```typescript
// src/components/dashboard/CustomWidget.tsx
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CustomWidget as CustomWidgetType } from "@/types/dashboard";

interface CustomWidgetProps {
  widget: CustomWidgetType;
}

export const CustomWidget: React.FC<CustomWidgetProps> = ({ widget }) => {
  const renderContent = () => {
    switch (widget.customType) {
      case "calendar":
        return <CalendarView config={widget.config} />;
      case "weather":
        return <WeatherView config={widget.config} />;
      case "notes":
        return <NotesView config={widget.config} />;
      default:
        return <div>Unknown widget type</div>;
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>{widget.title}</CardTitle>
      </CardHeader>
      <CardContent>{renderContent()}</CardContent>
    </Card>
  );
};
```

### Step 3: Integrate in DraggableWidget

```typescript
// src/components/dashboard/DraggableWidget.tsx
import { CustomWidget } from "./CustomWidget";

const renderWidget = () => {
  if (widget.type === "chart") {
    return <ChartWidget widget={widget} />;
  } else if (widget.type === "table") {
    return <TableWidget widget={widget} onAddTab={onAddTab} />;
  } else if (widget.type === "custom") {
    return <CustomWidget widget={widget} />;
  }
  return null;
};
```

---

## 3. Adding New UI Components

### Example: Adding a Select Component

```typescript
// src/components/ui/select.tsx
import * as React from "react";
import { cn } from "@/lib/utils";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: Array<{ value: string; label: string }>;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2",
          "text-sm ring-offset-background",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  }
);

Select.displayName = "Select";
```

### Usage

```typescript
import { Select } from "@/components/ui/select";

<Select
  options={[
    { value: "bar", label: "Bar Chart" },
    { value: "line", label: "Line Chart" },
    { value: "pie", label: "Pie Chart" },
  ]}
  onChange={(e) => handleChartTypeChange(e.target.value)}
/>;
```

---

## 4. Integrating with Backend API

### Step 1: Create API Service

```typescript
// src/services/api.ts
import type { DashboardConfig, Widget } from "@/types/dashboard";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export const dashboardApi = {
  // Fetch dashboard configuration
  async getConfig(): Promise<DashboardConfig> {
    const response = await fetch(`${API_BASE_URL}/dashboard/config`);
    if (!response.ok) throw new Error("Failed to fetch config");
    return response.json();
  },

  // Save dashboard configuration
  async saveConfig(config: DashboardConfig): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/dashboard/config`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    });
    if (!response.ok) throw new Error("Failed to save config");
  },

  // Fetch widget data
  async getWidgetData(widgetId: string): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/widgets/${widgetId}/data`);
    if (!response.ok) throw new Error("Failed to fetch widget data");
    return response.json();
  },

  // Update widget
  async updateWidget(widget: Widget): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/widgets/${widget.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(widget),
    });
    if (!response.ok) throw new Error("Failed to update widget");
  },
};
```

### Step 2: Update App Component

```typescript
// src/App.tsx
import { useState, useEffect } from "react";
import { dashboardApi } from "./services/api";

function App() {
  const [config, setConfig] = useState<DashboardConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const data = await dashboardApi.getConfig();
      setConfig(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard");
      // Fallback to sample data
      setConfig(sampleDashboardData);
    } finally {
      setLoading(false);
    }
  };

  const saveDashboard = async (newConfig: DashboardConfig) => {
    try {
      await dashboardApi.saveConfig(newConfig);
      setConfig(newConfig);
    } catch (err) {
      console.error("Failed to save:", err);
      // Handle error (show notification, etc.)
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error && !config) return <ErrorMessage message={error} />;

  return (
    // ... rest of the component
  );
}
```

### Step 3: Real-time Updates with WebSocket

```typescript
// src/services/websocket.ts
type MessageHandler = (data: any) => void;

class WebSocketService {
  private ws: WebSocket | null = null;
  private handlers: Map<string, MessageHandler[]> = new Map();

  connect(url: string) {
    this.ws = new WebSocket(url);

    this.ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      const handlers = this.handlers.get(message.type) || [];
      handlers.forEach((handler) => handler(message.data));
    };

    this.ws.onclose = () => {
      // Reconnect logic
      setTimeout(() => this.connect(url), 5000);
    };
  }

  on(type: string, handler: MessageHandler) {
    if (!this.handlers.has(type)) {
      this.handlers.set(type, []);
    }
    this.handlers.get(type)!.push(handler);
  }

  send(type: string, data: any) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ type, data }));
    }
  }
}

export const wsService = new WebSocketService();

// Usage in component
useEffect(() => {
  wsService.connect("ws://localhost:3000");
  
  wsService.on("widget:update", (data) => {
    // Update widget with new data
    updateWidget(data);
  });
}, []);
```

---

## 5. Adding Persistence

### LocalStorage Implementation

```typescript
// src/services/storage.ts
import type { DashboardConfig } from "@/types/dashboard";

const STORAGE_KEY = "dashboard-config";

export const storage = {
  save(config: DashboardConfig): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (error) {
      console.error("Failed to save to localStorage:", error);
    }
  },

  load(): DashboardConfig | null {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Failed to load from localStorage:", error);
      return null;
    }
  },

  clear(): void {
    localStorage.removeItem(STORAGE_KEY);
  },
};
```

### Auto-save Hook

```typescript
// src/hooks/useAutoSave.ts
import { useEffect, useRef } from "react";
import { storage } from "@/services/storage";
import type { DashboardConfig } from "@/types/dashboard";

export function useAutoSave(
  config: DashboardConfig,
  delay: number = 1000
) {
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // Set new timeout
    timeoutRef.current = setTimeout(() => {
      storage.save(config);
      console.log("Dashboard saved to localStorage");
    }, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [config, delay]);
}

// Usage in App.tsx
import { useAutoSave } from "@/hooks/useAutoSave";

function App() {
  const [config, setConfig] = useState<DashboardConfig>(() => {
    return storage.load() || sampleDashboardData;
  });

  useAutoSave(config);

  // ... rest of component
}
```

---

## 6. Custom Themes

### Step 1: Define Theme Types

```typescript
// src/types/theme.ts
export interface Theme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    border: string;
  };
}

export const themes: Record<string, Theme> = {
  default: {
    name: "Default",
    colors: {
      primary: "221.2 83.2% 53.3%",
      secondary: "210 40% 96.1%",
      accent: "210 40% 96.1%",
      background: "0 0% 100%",
      foreground: "222.2 84% 4.9%",
      muted: "210 40% 96.1%",
      border: "214.3 31.8% 91.4%",
    },
  },
  ocean: {
    name: "Ocean",
    colors: {
      primary: "199 89% 48%",
      secondary: "189 43% 73%",
      accent: "195 53% 79%",
      background: "210 36% 96%",
      foreground: "210 22% 15%",
      muted: "189 17% 88%",
      border: "189 31% 85%",
    },
  },
  sunset: {
    name: "Sunset",
    colors: {
      primary: "14 90% 53%",
      secondary: "340 82% 52%",
      accent: "45 93% 47%",
      background: "0 0% 100%",
      foreground: "0 0% 0%",
      muted: "24 33% 97%",
      border: "20 14% 91%",
    },
  },
};
```

### Step 2: Create Theme Provider

```typescript
// src/providers/ThemeProvider.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import type { Theme } from "@/types/theme";
import { themes } from "@/types/theme";

interface ThemeContextType {
  theme: Theme;
  setTheme: (themeName: string) => void;
  isDark: boolean;
  toggleDark: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [themeName, setThemeName] = useState("default");
  const [isDark, setIsDark] = useState(false);

  const theme = themes[themeName] || themes.default;

  useEffect(() => {
    const root = document.documentElement;
    
    // Apply theme colors
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--${key}`, value);
    });

    // Apply dark mode
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme, isDark]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme: setThemeName,
        isDark,
        toggleDark: () => setIsDark(!isDark),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};
```

### Step 3: Theme Selector Component

```typescript
// src/components/ThemeSelector.tsx
import { useTheme } from "@/providers/ThemeProvider";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Palette } from "lucide-react";

export const ThemeSelector: React.FC = () => {
  const { theme, setTheme, isDark, toggleDark } = useTheme();
  const [showThemes, setShowThemes] = useState(false);

  return (
    <div className="flex gap-2">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleDark}
        title="Toggle dark mode"
      >
        {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>

      <div className="relative">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setShowThemes(!showThemes)}
          title="Change theme"
        >
          <Palette className="h-5 w-5" />
        </Button>

        {showThemes && (
          <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-card border z-50">
            <div className="py-1">
              {Object.entries(themes).map(([key, t]) => (
                <button
                  key={key}
                  onClick={() => {
                    setTheme(key);
                    setShowThemes(false);
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-accent"
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
```

---

## 7. Advanced Features

### Widget Resize

```typescript
// src/components/dashboard/ResizableWidget.tsx
import { useState } from "react";
import { Resizable } from "react-resizable";
import "react-resizable/css/styles.css";

export const ResizableWidget: React.FC<{
  widget: Widget;
  children: React.ReactNode;
}> = ({ widget, children }) => {
  const [size, setSize] = useState({ width: 400, height: 300 });

  return (
    <Resizable
      width={size.width}
      height={size.height}
      onResize={(e, { size: newSize }) => setSize(newSize)}
      minConstraints={[200, 200]}
      maxConstraints={[800, 600]}
    >
      <div style={{ width: size.width, height: size.height }}>
        {children}
      </div>
    </Resizable>
  );
};
```

### Export Dashboard as Image

```typescript
// src/utils/export.ts
import html2canvas from "html2canvas";

export async function exportDashboardAsImage(
  elementId: string,
  filename: string = "dashboard.png"
) {
  const element = document.getElementById(elementId);
  if (!element) return;

  const canvas = await html2canvas(element);
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL();
  link.click();
}
```

### Widget Filter & Search

```typescript
// src/components/dashboard/WidgetFilter.tsx
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export const WidgetFilter: React.FC<{
  widgets: Widget[];
  onFilterChange: (filtered: Widget[]) => void;
}> = ({ widgets, onFilterChange }) => {
  const [search, setSearch] = useState("");
  const [type, setType] = useState<string>("all");

  useEffect(() => {
    let filtered = widgets;

    if (search) {
      filtered = filtered.filter((w) =>
        w.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (type !== "all") {
      filtered = filtered.filter((w) => w.type === type);
    }

    onFilterChange(filtered);
  }, [search, type, widgets]);

  return (
    <div className="flex gap-4 mb-4">
      <Input
        placeholder="Search widgets..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Select
        options={[
          { value: "all", label: "All Types" },
          { value: "chart", label: "Charts" },
          { value: "table", label: "Tables" },
        ]}
        value={type}
        onChange={(e) => setType(e.target.value)}
      />
    </div>
  );
};
```

---

## 🔍 Testing

### Unit Tests Example

```typescript
// src/components/dashboard/__tests__/ChartWidget.test.tsx
import { render, screen } from "@testing-library/react";
import { ChartWidget } from "../ChartWidget";

describe("ChartWidget", () => {
  const mockWidget = {
    id: "test-1",
    type: "chart" as const,
    chartType: "bar" as const,
    title: "Test Chart",
    data: [
      { name: "A", value: 100 },
      { name: "B", value: 200 },
    ],
  };

  it("renders chart title", () => {
    render(<ChartWidget widget={mockWidget} />);
    expect(screen.getByText("Test Chart")).toBeInTheDocument();
  });

  it("renders correct chart type", () => {
    const { container } = render(<ChartWidget widget={mockWidget} />);
    expect(container.querySelector(".recharts-bar-chart")).toBeInTheDocument();
  });
});
```

---

## 📦 Deployment

### Build for Production

```bash
# Build
npm run build

# Preview build
npm run preview
```

### Environment Variables

```bash
# .env.production
VITE_API_URL=https://api.yourdomain.com
VITE_WS_URL=wss://api.yourdomain.com
VITE_ENV=production
```

### Docker Deployment

```dockerfile
# Dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## 🎓 Best Practices

1. **Type Safety**: Always define TypeScript types
2. **Component Reusability**: Keep components small and focused
3. **Error Handling**: Always handle errors gracefully
4. **Performance**: Use React.memo for expensive components
5. **Accessibility**: Add proper ARIA labels
6. **Documentation**: Comment complex logic
7. **Testing**: Write tests for critical features

---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [DnD Kit Documentation](https://docs.dndkit.com/)
- [Recharts Examples](https://recharts.org/en-US/examples)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

**Happy Coding! 🚀**