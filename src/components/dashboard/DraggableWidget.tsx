import React, { useState, useEffect } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, X, Maximize } from "lucide-react";
import type { Widget, LayoutMode, TableTab } from "@/types/dashboard";
import { ChartWidget } from "./ChartWidget";
import { ChartWithTableWidget } from "./ChartWithTableWidget";
import { TableWidget } from "./TableWidget";
import { FormWidget } from "./FormWidget";
import { ButtonWidget } from "./ButtonWidget";
import { DialogWidget } from "./DialogWidget";
import { TextWidget, StatsWidget } from "./TextWidget";
import { ResizableWidget } from "./ResizableWidget";
import { ResizeDialog } from "./ResizeDialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DraggableWidgetProps {
  widget: Widget;
  onRemove?: (widgetId: string) => void;
  onAddTab?: (
    widgetId: string,
    tab: Omit<TableTab, "id" | "createdAt" | "updatedAt">,
  ) => void;
  onResize?: (
    widgetId: string,
    size: { width: number; height: number },
  ) => void;
  onToggleFullscreen?: (widgetId: string) => void;
  isFullscreen?: boolean;
  layoutMode?: LayoutMode;
}

export const DraggableWidget: React.FC<DraggableWidgetProps> = ({
  widget,
  onRemove,
  onAddTab,
  onResize,
  onToggleFullscreen,
  isFullscreen = false,
  layoutMode = "grid",
}) => {
  const [showResizeDialog, setShowResizeDialog] = useState(false);
  const [maxWidth, setMaxWidth] = useState<number>(window.innerWidth);

  // Update max width on window resize
  useEffect(() => {
    const handleResize = () => {
      setMaxWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Check if widget has fullWidth property
  const isFullWidth = "fullWidth" in widget && widget.fullWidth === true;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: widget.id,
    disabled: isFullscreen,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    width: isFullWidth
      ? "100%"
      : layoutMode === "grid" && widget.size?.width
        ? `${Math.min(widget.size.width, maxWidth)}px`
        : undefined,
    maxWidth: `${maxWidth}px`,
    height: widget.size?.height ? `${widget.size.height}px` : undefined,
  };

  const handleResizeConfirm = (size: { width: number; height: number }) => {
    if (onResize) {
      onResize(widget.id, size);
    }
  };

  const renderWidget = () => {
    switch (widget.type) {
      case "chart":
        // Check if chart has table data (tabs property)
        if (
          "tabs" in widget &&
          widget.tabs &&
          Array.isArray(widget.tabs) &&
          widget.tabs.length > 0
        ) {
          return <ChartWithTableWidget widget={widget} onAddTab={onAddTab} />;
        }
        return <ChartWidget widget={widget} />;
      case "table":
        return <TableWidget widget={widget} onAddTab={onAddTab} />;
      case "form":
        return <FormWidget widget={widget} />;
      case "button":
        return <ButtonWidget widget={widget} />;
      case "dialog":
        return <DialogWidget widget={widget} />;
      case "text":
        return <TextWidget widget={widget} />;
      case "stats":
        return <StatsWidget widget={widget} />;
      default:
        return (
          <div className="p-4 border rounded-md">
            <p className="text-muted-foreground">Unknown widget type</p>
          </div>
        );
    }
  };

  const containerClassName = cn(
    "relative group h-full",
    isFullWidth && "col-span-full w-full",
    layoutMode === "flex" && "w-full",
    isDragging && "z-50 shadow-2xl ring-2 ring-primary",
  );

  return (
    <div ref={setNodeRef} style={style} className={containerClassName}>
      {!isFullscreen && (
        <>
          {/* Control buttons */}
          <div className="absolute -top-2 -right-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
            {onResize && (
              <Button
                variant="secondary"
                size="icon"
                className="h-6 w-6 rounded-full shadow-md"
                onClick={() => setShowResizeDialog(true)}
                title="Resize widget"
              >
                <Maximize className="h-3 w-3" />
              </Button>
            )}
            {onRemove && (
              <Button
                variant="destructive"
                size="icon"
                className="h-6 w-6 rounded-full shadow-md"
                onClick={() => onRemove(widget.id)}
                title="Remove widget"
              >
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>

          {/* Drag handle */}
          <div
            {...attributes}
            {...listeners}
            className="absolute top-2 left-2 z-10 cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity bg-background/80 backdrop-blur-sm rounded p-1 shadow-sm hover:bg-primary/10"
            title={
              layoutMode === "flex"
                ? "Drag to reorder (up/down)"
                : "Drag to reorder"
            }
          >
            <GripVertical className="h-4 w-4 text-muted-foreground" />
          </div>
        </>
      )}

      <ResizableWidget
        widget={widget}
        onResize={onResize}
        isFullscreen={isFullscreen}
        onToggleFullscreen={onToggleFullscreen}
      >
        {renderWidget()}
      </ResizableWidget>

      {/* Resize Dialog */}
      {onResize && (
        <ResizeDialog
          widget={widget}
          open={showResizeDialog}
          onOpenChange={setShowResizeDialog}
          onConfirm={handleResizeConfirm}
        />
      )}
    </div>
  );
};
