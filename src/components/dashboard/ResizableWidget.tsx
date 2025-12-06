import React from "react";
import { Maximize2, Minimize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Widget } from "@/types/dashboard";

interface ResizableWidgetProps {
  widget: Widget;
  children: React.ReactNode;
  onResize?: (
    widgetId: string,
    size: { width: number; height: number },
  ) => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: (widgetId: string) => void;
}

export const ResizableWidget: React.FC<ResizableWidgetProps> = ({
  widget,
  children,
  isFullscreen = false,
  onToggleFullscreen,
}) => {
  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-background p-6 overflow-auto">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-end mb-4">
            <button
              onClick={() => onToggleFullscreen?.(widget.id)}
              className="p-2 rounded-md hover:bg-accent transition-colors"
              title="Exit fullscreen"
            >
              <Minimize2 className="h-5 w-5" />
            </button>
          </div>
          <div className="h-[calc(100vh-8rem)]">{children}</div>
        </div>
      </div>
    );
  }

  // Apply custom size if set
  const containerStyle: React.CSSProperties = {
    minHeight: "300px",
    height: widget.size?.height ? `${widget.size.height}px` : "100%",
  };

  return (
    <div className={cn("relative group")} style={containerStyle}>
      {/* Fullscreen button */}
      {onToggleFullscreen && (
        <button
          onClick={() => onToggleFullscreen(widget.id)}
          className="absolute top-2 right-2 z-10 p-1.5 rounded-md bg-background/80 backdrop-blur-sm hover:bg-accent transition-colors opacity-0 group-hover:opacity-100 shadow-sm"
          title="Toggle fullscreen"
        >
          <Maximize2 className="h-4 w-4 text-muted-foreground" />
        </button>
      )}

      {/* Content */}
      <div className="h-full overflow-hidden">{children}</div>
    </div>
  );
};
