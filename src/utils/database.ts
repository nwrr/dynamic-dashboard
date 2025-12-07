import type { Widget, TableTab, TableColumn } from "@/types/dashboard";

/**
 * Database utility functions for dynamic dashboard
 * These functions prepare data for storage in a relational database
 */

// Generate unique ID
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Get current timestamp in ISO format
export const getCurrentTimestamp = (): string => {
  return new Date().toISOString();
};

/**
 * Prepare widget data for database insertion
 * Adds timestamps and ensures all required fields are present
 */
export const prepareWidgetForDatabase = (
  widget: Partial<Widget>,
): Widget & { createdAt: string; updatedAt: string } => {
  const timestamp = getCurrentTimestamp();
  return {
    ...widget,
    id: widget.id || generateId(),
    createdAt: widget.createdAt || timestamp,
    updatedAt: timestamp,
  } as Widget & { createdAt: string; updatedAt: string };
};

/**
 * Prepare table tab data for database insertion
 */
export const prepareTabForDatabase = (
  tab: Omit<TableTab, "id" | "createdAt" | "updatedAt">,
): TableTab => {
  const timestamp = getCurrentTimestamp();
  return {
    ...tab,
    id: generateId(),
    createdAt: timestamp,
    updatedAt: timestamp,
  };
};

/**
 * Validate widget data before saving
 */
export const validateWidget = (
  widget: Widget,
): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!widget.id) errors.push("Widget ID is required");
  if (!widget.type) errors.push("Widget type is required");
  if (!widget.title) errors.push("Widget title is required");

  // Type-specific validation
  switch (widget.type) {
    case "table":
      if (!widget.tabs || widget.tabs.length === 0) {
        errors.push("Table widget must have at least one tab");
      }
      break;
    case "chart":
      if (!widget.chartType) {
        errors.push("Chart widget must have a chartType");
      }
      if (!widget.data || widget.data.length === 0) {
        errors.push("Chart widget must have data");
      }
      break;
    case "form":
      if (!widget.fields || widget.fields.length === 0) {
        errors.push("Form widget must have at least one field");
      }
      break;
  }

  // Validate size constraints
  if (widget.size) {
    const maxWidth = typeof window !== "undefined" ? window.innerWidth : 1920;
    if (widget.size.width > maxWidth) {
      errors.push(
        `Widget width (${widget.size.width}px) exceeds maximum allowed (${maxWidth}px)`,
      );
    }
    if (widget.size.height > 2000) {
      errors.push("Widget height exceeds maximum allowed (2000px)");
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Validate table tab data
 */
export const validateTab = (
  tab: Omit<TableTab, "id" | "createdAt" | "updatedAt">,
): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!tab.label || tab.label.trim() === "") {
    errors.push("Tab label is required");
  }

  if (!tab.columns || tab.columns.length === 0) {
    errors.push("Tab must have at least one column");
  } else {
    tab.columns.forEach((col, index) => {
      if (!col.name || col.name.trim() === "") {
        errors.push(`Column ${index + 1} must have a name`);
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Convert widget to database row format
 * Separates nested data for relational storage
 */
export interface WidgetDbRow {
  id: string;
  type: string;
  title: string;
  size_width?: number;
  size_height?: number;
  position_x?: number;
  position_y?: number;
  position_order?: number;
  full_width?: boolean;
  created_at: string;
  updated_at: string;
  page_id?: string;
}

export const widgetToDbRow = (widget: Widget, pageId?: string): WidgetDbRow => {
  return {
    id: widget.id,
    type: widget.type,
    title: widget.title,
    size_width: widget.size?.width,
    size_height: widget.size?.height,
    position_x: widget.position?.x,
    position_y: widget.position?.y,
    position_order: widget.position?.order,
    full_width: widget.fullWidth || false,
    created_at: widget.createdAt || getCurrentTimestamp(),
    updated_at: widget.updatedAt || getCurrentTimestamp(),
    page_id: pageId,
  };
};

/**
 * Convert table tab to database row format
 */
export interface TabDbRow {
  id: string;
  widget_id: string;
  label: string;
  created_at: string;
  updated_at: string;
}

export const tabToDbRow = (tab: TableTab, widgetId: string): TabDbRow => {
  return {
    id: tab.id,
    widget_id: widgetId,
    label: tab.label,
    created_at: tab.createdAt || getCurrentTimestamp(),
    updated_at: tab.updatedAt || getCurrentTimestamp(),
  };
};

/**
 * Convert table column to database row format
 */
export interface ColumnDbRow {
  id: string;
  tab_id: string;
  name: string;
  type: string;
  width?: number;
  order_index: number;
}

export const columnToDbRow = (
  column: TableColumn,
  tabId: string,
  orderIndex: number,
): ColumnDbRow => {
  return {
    id: column.id,
    tab_id: tabId,
    name: column.name,
    type: column.type || "text",
    width: column.width,
    order_index: orderIndex,
  };
};

/**
 * Serialize widget-specific data to JSON for database storage
 */
export const serializeWidgetData = (widget: Widget): string => {
  switch (widget.type) {
    case "chart":
      return JSON.stringify({
        chartType: widget.chartType,
        data: widget.data,
      });
    case "form":
      return JSON.stringify({
        description: widget.description,
        fields: widget.fields,
        submitLabel: widget.submitLabel,
      });
    case "button":
      return JSON.stringify({
        description: widget.description,
        buttons: widget.buttons,
      });
    case "dialog":
      return JSON.stringify({
        description: widget.description,
        dialogTitle: widget.dialogTitle,
        dialogContent: widget.dialogContent,
        triggerLabel: widget.triggerLabel,
      });
    case "text":
      return JSON.stringify({
        content: widget.content,
        variant: widget.variant,
      });
    case "stats":
      return JSON.stringify({
        stats: widget.stats,
      });
    case "table":
      return JSON.stringify({
        // Table data is stored in separate tables
        tabsCount: widget.tabs.length,
      });
    default:
      return "{}";
  }
};

/**
 * SQL query templates for database operations
 * These can be adapted to your specific database system
 */
export const SQL_QUERIES = {
  // Widget operations
  INSERT_WIDGET: `
    INSERT INTO widgets (
      id, type, title, size_width, size_height,
      position_x, position_y, position_order,
      full_width, data, page_id, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `,
  UPDATE_WIDGET: `
    UPDATE widgets SET
      title = ?, size_width = ?, size_height = ?,
      position_x = ?, position_y = ?, position_order = ?,
      full_width = ?, data = ?, updated_at = ?
    WHERE id = ?
  `,
  DELETE_WIDGET: `DELETE FROM widgets WHERE id = ?`,
  GET_WIDGETS_BY_PAGE: `SELECT * FROM widgets WHERE page_id = ? ORDER BY position_order`,

  // Tab operations
  INSERT_TAB: `
    INSERT INTO tabs (id, widget_id, label, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?)
  `,
  UPDATE_TAB: `
    UPDATE tabs SET label = ?, updated_at = ?
    WHERE id = ?
  `,
  DELETE_TAB: `DELETE FROM tabs WHERE id = ?`,
  GET_TABS_BY_WIDGET: `SELECT * FROM tabs WHERE widget_id = ? ORDER BY created_at`,

  // Column operations
  INSERT_COLUMN: `
    INSERT INTO columns (id, tab_id, name, type, width, order_index)
    VALUES (?, ?, ?, ?, ?, ?)
  `,
  DELETE_COLUMNS_BY_TAB: `DELETE FROM columns WHERE tab_id = ?`,
  GET_COLUMNS_BY_TAB: `SELECT * FROM columns WHERE tab_id = ? ORDER BY order_index`,

  // Table data operations
  INSERT_TABLE_ROW: `
    INSERT INTO table_data (id, tab_id, data, created_at)
    VALUES (?, ?, ?, ?)
  `,
  DELETE_TABLE_DATA_BY_TAB: `DELETE FROM table_data WHERE tab_id = ?`,
  GET_TABLE_DATA_BY_TAB: `SELECT * FROM table_data WHERE tab_id = ? ORDER BY created_at`,

  // Page operations
  INSERT_PAGE: `
    INSERT INTO pages (id, title, path, layout_mode, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `,
  UPDATE_PAGE: `
    UPDATE pages SET title = ?, layout_mode = ?, updated_at = ?
    WHERE id = ?
  `,
  GET_ALL_PAGES: `SELECT * FROM pages ORDER BY created_at`,
};

/**
 * Database schema for reference
 * This is a suggested schema that supports all features
 */
export const DATABASE_SCHEMA = `
-- Pages table
CREATE TABLE pages (
  id VARCHAR(255) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  path VARCHAR(255) NOT NULL UNIQUE,
  layout_mode VARCHAR(50) DEFAULT 'grid',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Widgets table
CREATE TABLE widgets (
  id VARCHAR(255) PRIMARY KEY,
  page_id VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  size_width INT,
  size_height INT,
  position_x INT,
  position_y INT,
  position_order INT,
  full_width BOOLEAN DEFAULT FALSE,
  data TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (page_id) REFERENCES pages(id) ON DELETE CASCADE
);

-- Tabs table (for table widgets)
CREATE TABLE tabs (
  id VARCHAR(255) PRIMARY KEY,
  widget_id VARCHAR(255) NOT NULL,
  label VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (widget_id) REFERENCES widgets(id) ON DELETE CASCADE
);

-- Columns table (for table tabs)
CREATE TABLE columns (
  id VARCHAR(255) PRIMARY KEY,
  tab_id VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) DEFAULT 'text',
  width INT,
  order_index INT NOT NULL,
  FOREIGN KEY (tab_id) REFERENCES tabs(id) ON DELETE CASCADE
);

-- Table data (for table tabs)
CREATE TABLE table_data (
  id VARCHAR(255) PRIMARY KEY,
  tab_id VARCHAR(255) NOT NULL,
  data TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tab_id) REFERENCES tabs(id) ON DELETE CASCADE
);

-- Indexes for better performance
CREATE INDEX idx_widgets_page_id ON widgets(page_id);
CREATE INDEX idx_tabs_widget_id ON tabs(widget_id);
CREATE INDEX idx_columns_tab_id ON columns(tab_id);
CREATE INDEX idx_table_data_tab_id ON table_data(tab_id);
`;

/**
 * Helper to enforce max width constraint
 */
export const enforceMaxWidth = (width: number): number => {
  const maxWidth = typeof window !== "undefined" ? window.innerWidth : 1920;
  return Math.min(width, maxWidth);
};

/**
 * Helper to check if widget should be full width
 */
export const shouldBeFullWidth = (widget: Widget): boolean => {
  // Tables are typically full width
  if (widget.type === "table" && widget.fullWidth !== false) {
    return true;
  }
  return widget.fullWidth === true;
};

/**
 * Calculate optimal widget dimensions based on type and screen size
 */
export const calculateOptimalDimensions = (
  widgetType: Widget["type"],
  screenWidth: number,
): { width: number; height: number } => {
  const maxWidth = screenWidth;

  switch (widgetType) {
    case "table":
      return { width: maxWidth, height: 400 };
    case "chart":
      return { width: Math.min(600, maxWidth), height: 400 };
    case "form":
      return { width: Math.min(500, maxWidth), height: 500 };
    case "stats":
      return { width: Math.min(800, maxWidth), height: 200 };
    case "text":
      return { width: Math.min(600, maxWidth), height: 200 };
    default:
      return { width: Math.min(400, maxWidth), height: 300 };
  }
};
