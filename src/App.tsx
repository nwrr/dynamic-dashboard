import { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { Sidebar } from "./components/Sidebar";
import { DashboardPage } from "./components/dashboard/DashboardPage";
import { Toaster } from "./components/ui/toaster";
import { sampleDashboardData } from "./data/sampleData";
import type {
  DashboardConfig,
  SidebarItem,
  Widget,
  ChartType,
  TableTab,
  LayoutMode,
} from "./types/dashboard";
import { prepareTabForDatabase, enforceMaxWidth } from "./utils/database";

function App() {
  const [config, setConfig] = useState<DashboardConfig>(sampleDashboardData);
  const [currentPath, setCurrentPath] = useState("/");
  const [isSidebarDraggable, setIsSidebarDraggable] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const currentPage = config.pages.find((page) => page.path === currentPath);

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
  };

  const handleSidebarDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = config.sidebar.findIndex(
        (item) => item.id === String(active.id),
      );
      const newIndex = config.sidebar.findIndex(
        (item) => item.id === String(over.id),
      );

      if (oldIndex !== -1 && newIndex !== -1) {
        const newSidebar = arrayMove(config.sidebar, oldIndex, newIndex);
        setConfig({ ...config, sidebar: newSidebar });
      }
    }
  };

  const handleAddSidebarItem = () => {
    const newId = `item-${Date.now()}`;
    const newItem: SidebarItem = {
      id: newId,
      label: "New Item",
      icon: "Circle",
      path: `/${newId}`,
    };

    const newPage = {
      id: newId,
      title: "New Page",
      path: `/${newId}`,
      widgets: [],
    };

    setConfig({
      ...config,
      sidebar: [...config.sidebar, newItem],
      pages: [...config.pages, newPage],
    });

    // Enable draggable mode temporarily to show it's added
    setIsSidebarDraggable(true);
  };

  const handleUpdateWidgets = (pageId: string, widgets: Widget[]) => {
    setConfig({
      ...config,
      pages: config.pages.map((page) =>
        page.id === pageId ? { ...page, widgets } : page,
      ),
    });
  };

  const handleAddWidget = (
    pageId: string,
    type: "chart" | "table" | "form" | "button" | "dialog" | "text" | "stats",
  ) => {
    const newWidgetId = `widget-${Date.now()}`;
    let newWidget: Widget;

    switch (type) {
      case "chart": {
        const chartTypes: ChartType[] = ["bar", "line", "pie", "area"];
        const randomChartType =
          chartTypes[Math.floor(Math.random() * chartTypes.length)];
        newWidget = {
          id: newWidgetId,
          type: "chart",
          chartType: randomChartType,
          title: `New ${randomChartType.charAt(0).toUpperCase() + randomChartType.slice(1)} Chart`,
          data: [
            { name: "A", value: 100 },
            { name: "B", value: 200 },
            { name: "C", value: 150 },
            { name: "D", value: 300 },
          ],
        };
        break;
      }
      case "table":
        newWidget = {
          id: newWidgetId,
          type: "table",
          title: "New Table",
          fullWidth: true,
          tabs: [
            {
              id: "tab-1",
              label: "Tab 1",
              columns: [
                { id: "col-1", name: "ID", type: "text" },
                { id: "col-2", name: "Name", type: "text" },
                { id: "col-3", name: "Value", type: "number" },
              ],
              data: [
                { id: "1", name: "Item 1", value: 100 },
                { id: "2", name: "Item 2", value: 200 },
              ],
            },
          ],
        };
        break;
      case "form":
        newWidget = {
          id: newWidgetId,
          type: "form",
          title: "New Form",
          description: "Fill out the form below",
          fields: [
            {
              id: "field-1",
              type: "text",
              label: "Name",
              placeholder: "Enter your name",
              required: true,
            },
            {
              id: "field-2",
              type: "email",
              label: "Email",
              placeholder: "your.email@example.com",
              required: true,
            },
            {
              id: "field-3",
              type: "switch",
              label: "Subscribe to newsletter",
              defaultValue: false,
            },
          ],
          submitLabel: "Submit",
        };
        break;
      case "button":
        newWidget = {
          id: newWidgetId,
          type: "button",
          title: "Action Buttons",
          description: "Click buttons to perform actions",
          buttons: [
            {
              id: "btn-1",
              label: "Primary Action",
              variant: "default",
              size: "default",
              icon: "Check",
            },
            {
              id: "btn-2",
              label: "Secondary",
              variant: "outline",
              size: "default",
              icon: "Info",
            },
          ],
        };
        break;
      case "dialog":
        newWidget = {
          id: newWidgetId,
          type: "dialog",
          title: "Dialog Widget",
          description: "Interactive dialog component",
          dialogTitle: "Confirmation",
          dialogContent: "Are you sure you want to proceed?",
          triggerLabel: "Open Dialog",
        };
        break;
      case "text":
        newWidget = {
          id: newWidgetId,
          type: "text",
          title: "Text Content",
          content:
            "This is a text widget. You can use it to display information, notes, or any textual content.",
          variant: "default",
        };
        break;
      case "stats":
        newWidget = {
          id: newWidgetId,
          type: "stats",
          title: "Statistics",
          stats: [
            {
              id: "stat-1",
              label: "Total",
              value: "1,234",
              change: 12.5,
              trend: "up" as const,
              icon: "TrendingUp",
            },
            {
              id: "stat-2",
              label: "Active",
              value: "567",
              change: 5.2,
              trend: "up" as const,
              icon: "Activity",
            },
          ],
        };
        break;
      default:
        return;
    }

    setConfig({
      ...config,
      pages: config.pages.map((page) =>
        page.id === pageId
          ? { ...page, widgets: [...page.widgets, newWidget] }
          : page,
      ),
    });
  };

  const handleRemoveWidget = (pageId: string, widgetId: string) => {
    setConfig({
      ...config,
      pages: config.pages.map((page) =>
        page.id === pageId
          ? {
              ...page,
              widgets: page.widgets.filter((w) => w.id !== widgetId),
            }
          : page,
      ),
    });
  };

  const handleAddTab = (
    widgetId: string,
    tab: Omit<TableTab, "id" | "createdAt" | "updatedAt">,
  ) => {
    // Prepare tab with database fields (id, timestamps)
    const newTab = prepareTabForDatabase(tab);

    setConfig({
      ...config,
      pages: config.pages.map((page) => ({
        ...page,
        widgets: page.widgets.map((widget) => {
          if (widget.id === widgetId) {
            if (widget.type === "table") {
              return {
                ...widget,
                tabs: [...widget.tabs, newTab],
              };
            } else if (widget.type === "chart" && "tabs" in widget) {
              const existingTabs = widget.tabs || [];
              return {
                ...widget,
                tabs: [...existingTabs, newTab],
              };
            }
          }
          return widget;
        }),
      })),
    });
  };

  const handleResizeWidget = (
    pageId: string,
    widgetId: string,
    size: { width: number; height: number },
  ) => {
    // Enforce max width constraint (cannot exceed screen width)
    const constrainedSize = {
      width: enforceMaxWidth(size.width),
      height: size.height,
    };

    setConfig({
      ...config,
      pages: config.pages.map((page) =>
        page.id === pageId
          ? {
              ...page,
              widgets: page.widgets.map((widget) =>
                widget.id === widgetId
                  ? { ...widget, size: constrainedSize }
                  : widget,
              ),
            }
          : page,
      ),
    });
  };

  const handleLayoutChange = (pageId: string, layoutMode: LayoutMode) => {
    setConfig({
      ...config,
      pages: config.pages.map((page) =>
        page.id === pageId ? { ...page, layoutMode } : page,
      ),
    });
  };

  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleSidebarDragEnd}
        >
          <SortableContext
            items={config.sidebar.map((item) => item.id)}
            strategy={verticalListSortingStrategy}
          >
            <Sidebar
              items={config.sidebar}
              currentPath={currentPath}
              onNavigate={handleNavigate}
              onAddItem={handleAddSidebarItem}
              isDraggable={isSidebarDraggable}
            />
          </SortableContext>
        </DndContext>

        {currentPage ? (
          <DashboardPage
            page={currentPage}
            onUpdateWidgets={handleUpdateWidgets}
            onAddWidget={handleAddWidget}
            onRemoveWidget={handleRemoveWidget}
            onAddTab={handleAddTab}
            onResizeWidget={handleResizeWidget}
            onLayoutChange={handleLayoutChange}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
              <p className="text-muted-foreground">
                The page you're looking for doesn't exist.
              </p>
            </div>
          </div>
        )}
      </div>
      <Toaster />
    </>
  );
}

export default App;
