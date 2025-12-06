import React from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Widget } from "@/types/dashboard";
import { cn } from "@/lib/utils";

interface FlexLayoutContainerProps {
  children: React.ReactNode;
  widgets: Widget[];
  onDragEnd: (event: DragEndEvent) => void;
}

interface FlexWidgetWrapperProps {
  widget: Widget;
  children: React.ReactNode;
}

const FlexWidgetWrapper: React.FC<FlexWidgetWrapperProps> = ({
  widget,
  children,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: widget.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn("flex-shrink-0 mb-4", isDragging && "z-50")}
      {...attributes}
      {...listeners}
    >
      {children}
    </div>
  );
};

export const FlexLayoutContainer: React.FC<FlexLayoutContainerProps> = ({
  children,
  widgets,
  onDragEnd,
}) => {
  const [activeId, setActiveId] = React.useState<string | null>(null);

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

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    onDragEnd(event);
  };

  const activeWidget = activeId ? widgets.find((w) => w.id === activeId) : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={widgets.map((w) => w.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="flex flex-col gap-0">
          {React.Children.map(children, (child, index) => {
            const widget = widgets[index];
            if (!widget) return child;
            return (
              <FlexWidgetWrapper key={widget.id} widget={widget}>
                {child}
              </FlexWidgetWrapper>
            );
          })}
        </div>
      </SortableContext>

      <DragOverlay>
        {activeWidget ? (
          <div className="opacity-80 rotate-2 scale-105 shadow-2xl">
            <div className="bg-card border-2 border-primary rounded-lg p-4">
              <p className="font-medium">{activeWidget.title}</p>
              <p className="text-sm text-muted-foreground">
                {activeWidget.type}
              </p>
            </div>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};
