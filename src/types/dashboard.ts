export type ChartType = "pie" | "bar" | "line" | "area";

export type LayoutMode = "grid" | "flex";

export interface WidgetPosition {
  x: number;
  y: number;
  order?: number;
}

export interface SidebarItem {
  id: string;
  label: string;
  icon?: string;
  path: string;
  children?: SidebarItem[];
}

export interface ChartWidget {
  id: string;
  type: "chart";
  chartType: ChartType;
  title: string;
  data: Array<{ name: string; value: number }>;
  tabs?: TableTab[];
  size?: { width: number; height: number };
  position?: WidgetPosition;
  fullWidth?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface TableTab {
  id: string;
  label: string;
  data: Array<Record<string, any>>;
  columns: TableColumn[];
  createdAt?: string;
  updatedAt?: string;
}

export interface TableColumn {
  id: string;
  name: string;
  type?: "text" | "number" | "date" | "boolean";
  width?: number;
}

export interface TableWidget {
  id: string;
  type: "table";
  title: string;
  tabs: TableTab[];
  size?: { width: number; height: number };
  position?: WidgetPosition;
  fullWidth?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface FormField {
  id: string;
  type:
    | "text"
    | "email"
    | "password"
    | "number"
    | "textarea"
    | "select"
    | "checkbox"
    | "switch"
    | "slider"
    | "radio";
  label: string;
  placeholder?: string;
  defaultValue?: string | number | boolean;
  options?: Array<{ value: string; label: string }>;
  min?: number;
  max?: number;
  step?: number;
  required?: boolean;
}

export interface FormWidget {
  id: string;
  type: "form";
  title: string;
  description?: string;
  fields: FormField[];
  submitLabel?: string;
  size?: { width: number; height: number };
  position?: WidgetPosition;
  fullWidth?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ButtonWidget {
  id: string;
  type: "button";
  title: string;
  description?: string;
  buttons: Array<{
    id: string;
    label: string;
    variant:
      | "default"
      | "destructive"
      | "outline"
      | "secondary"
      | "ghost"
      | "link";
    size: "default" | "sm" | "lg" | "icon";
    icon?: string;
  }>;
  size?: { width: number; height: number };
  position?: WidgetPosition;
  fullWidth?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface DialogWidget {
  id: string;
  type: "dialog";
  title: string;
  description?: string;
  dialogTitle: string;
  dialogContent: string;
  triggerLabel: string;
  size?: { width: number; height: number };
  position?: WidgetPosition;
  fullWidth?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface TextWidget {
  id: string;
  type: "text";
  title: string;
  content: string;
  variant: "default" | "success" | "warning" | "error" | "info";
  size?: { width: number; height: number };
  position?: WidgetPosition;
  fullWidth?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface StatsWidget {
  id: string;
  type: "stats";
  title: string;
  stats: Array<{
    id: string;
    label: string;
    value: string | number;
    change?: number;
    trend?: "up" | "down" | "neutral";
    icon?: string;
  }>;
  size?: { width: number; height: number };
  position?: WidgetPosition;
  fullWidth?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type Widget =
  | ChartWidget
  | TableWidget
  | FormWidget
  | ButtonWidget
  | DialogWidget
  | TextWidget
  | StatsWidget;

export interface DashboardPage {
  id: string;
  title: string;
  path: string;
  widgets: Widget[];
  layoutMode?: LayoutMode;
}

export interface DashboardConfig {
  sidebar: SidebarItem[];
  pages: DashboardPage[];
}

export interface WidgetSize {
  width: number;
  height: number;
}
