import React, { useState, useEffect } from "react";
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
  rectSortingStrategy,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type {
  DashboardPage as DashboardPageType,
  Widget,
  LayoutMode,
} from "@/types/dashboard";
import { DraggableWidget } from "./DraggableWidget";
import { LayoutSelector } from "./LayoutSelector";
import { Button } from "@/components/ui/button";
import {
  Plus,
  BarChart3,
  Table,
  FormInput,
  MousePointerClick,
  MessageSquare,
  FileText,
  TrendingUp,
  Save,
  Loader2,
} from "lucide-react";
import { saveDashboardPage } from "@/services/api";
import { useToast } from "@/hooks/use-toast";

interface DashboardPageProps {
  page: DashboardPageType;
  onUpdateWidgets?: (pageId: string, widgets: Widget[]) => void;
  onAddWidget?: (
    pageId: string,
    type: "chart" | "table" | "form" | "button" | "dialog" | "text" | "stats",
  ) => void;
  onRemoveWidget?: (pageId: string, widgetId: string) => void;
  onAddTab?: (widgetId: string) => void;
  onResizeWidget?: (
    pageId: string,
    widgetId: string,
    size: { width: number; height: number },
  ) => void;
  onLayoutChange?: (pageId: string, layoutMode: LayoutMode) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  page,
  onUpdateWidgets,
  onAddWidget,
  onRemoveWidget,
  onAddTab,
  onResizeWidget,
  onLayoutChange,
}) => {
  const [widgets, setWidgets] = useState<Widget[]>(page.widgets);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>(
    page.layoutMode || "grid",
  );
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [fullscreenWidget, setFullscreenWidget] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  // Sync widgets when page changes
  useEffect(() => {
    setWidgets(page.widgets);
  }, [page.widgets]);

  // Sync layout mode when page changes
  useEffect(() => {
    setLayoutMode(page.layoutMode || "grid");
  }, [page.layoutMode]);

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

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = widgets.findIndex((w) => w.id === active.id);
      const newIndex = widgets.findIndex((w) => w.id === over.id);

      const newWidgets = [...widgets];
      const [movedWidget] = newWidgets.splice(oldIndex, 1);
      newWidgets.splice(newIndex, 0, movedWidget);

      setWidgets(newWidgets);
      onUpdateWidgets?.(page.id, newWidgets);
    }
  };

  const handleRemoveWidget = (widgetId: string) => {
    const newWidgets = widgets.filter((w) => w.id !== widgetId);
    setWidgets(newWidgets);
    onRemoveWidget?.(page.id, widgetId);
  };

  const handleAddWidget = (
    type: "chart" | "table" | "form" | "button" | "dialog" | "text" | "stats",
  ) => {
    onAddWidget?.(page.id, type);
    setShowAddMenu(false);
  };

  const handleResizeWidget = (
    widgetId: string,
    size: { width: number; height: number },
  ) => {
    onResizeWidget?.(page.id, widgetId, size);
  };

  const handleToggleFullscreen = (widgetId: string) => {
    setFullscreenWidget((prev) => (prev === widgetId ? null : widgetId));
  };

  const handleLayoutChange = (mode: LayoutMode) => {
    setLayoutMode(mode);
    onLayoutChange?.(page.id, mode);
    toast({
      title: "Layout Changed",
      description: `Switched to ${mode} layout`,
    });
  };

  const handleSaveDashboard = async () => {
    setIsSaving(true);
    try {
      const response = await saveDashboardPage({
        pageId: page.id,
        pageName: page.title,
        widgets: widgets,
      });

      if (response.success) {
        toast({
          title: "Dashboard Saved",
          description: `${page.title} has been saved successfully.`,
          variant: "default",
        });
      } else {
        throw new Error(response.message || "Failed to save dashboard");
      }
    } catch (error) {
      console.error("Error saving dashboard:", error);
      toast({
        title: "Save Failed",
        description:
          error instanceof Error
            ? error.message
            : "Failed to save dashboard. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const getLayoutContainerClass = () => {
    if (layoutMode === "grid") {
      return "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6";
    } else {
      return "flex flex-col gap-6";
    }
  };

  const getSortingStrategy = () => {
    return layoutMode === "grid"
      ? rectSortingStrategy
      : verticalListSortingStrategy;
  };

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">{page.title}</h1>
            <p className="text-muted-foreground mt-1">
              Manage and customize your dashboard widgets
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Layout Selector */}
            <LayoutSelector mode={layoutMode} onChange={handleLayoutChange} />

            {/* Save Button */}
            <Button
              onClick={handleSaveDashboard}
              disabled={isSaving}
              variant="outline"
              className="gap-2"
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save
                </>
              )}
            </Button>

            {/* Add Widget Button */}
            {onAddWidget && (
              <div className="relative">
                <Button
                  onClick={() => setShowAddMenu(!showAddMenu)}
                  className="gap-2"
                >
                  <Plus className="h-4 w-4" />
                  Add Widget
                </Button>

                {showAddMenu && (
                  <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-card border z-50 max-h-96 overflow-y-auto">
                    <div className="py-1">
                      <button
                        onClick={() => handleAddWidget("chart")}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-accent transition-colors"
                      >
                        <BarChart3 className="h-4 w-4" />
                        Add Chart
                      </button>
                      <button
                        onClick={() => handleAddWidget("table")}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-accent transition-colors"
                      >
                        <Table className="h-4 w-4" />
                        Add Table
                      </button>
                      <button
                        onClick={() => handleAddWidget("form")}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-accent transition-colors"
                      >
                        <FormInput className="h-4 w-4" />
                        Add Form
                      </button>
                      <button
                        onClick={() => handleAddWidget("button")}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-accent transition-colors"
                      >
                        <MousePointerClick className="h-4 w-4" />
                        Add Buttons
                      </button>
                      <button
                        onClick={() => handleAddWidget("dialog")}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-accent transition-colors"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Add Dialog
                      </button>
                      <button
                        onClick={() => handleAddWidget("text")}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-accent transition-colors"
                      >
                        <FileText className="h-4 w-4" />
                        Add Text
                      </button>
                      <button
                        onClick={() => handleAddWidget("stats")}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-accent transition-colors"
                      >
                        <TrendingUp className="h-4 w-4" />
                        Add Stats
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {widgets.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground mb-4">
              No widgets yet. Add your first widget to get started.
            </p>
            {onAddWidget && (
              <Button onClick={() => setShowAddMenu(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Widget
              </Button>
            )}
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={widgets.map((w) => w.id)}
              strategy={getSortingStrategy()}
            >
              <div className={getLayoutContainerClass()}>
                {widgets.map((widget) => (
                  <DraggableWidget
                    key={widget.id}
                    widget={widget}
                    onRemove={onRemoveWidget ? handleRemoveWidget : undefined}
                    onAddTab={onAddTab}
                    onResize={onResizeWidget ? handleResizeWidget : undefined}
                    onToggleFullscreen={handleToggleFullscreen}
                    isFullscreen={fullscreenWidget === widget.id}
                    layoutMode={layoutMode}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  );
};
