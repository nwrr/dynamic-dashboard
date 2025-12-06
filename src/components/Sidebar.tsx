import React, { useState } from "react";
import { ChevronDown, ChevronRight, Plus, GripVertical } from "lucide-react";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";
import type { SidebarItem } from "@/types/dashboard";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface SidebarProps {
  items: SidebarItem[];
  currentPath: string;
  onNavigate: (path: string) => void;
  onAddItem?: () => void;
  isDraggable?: boolean;
}

interface SidebarItemComponentProps {
  item: SidebarItem;
  currentPath: string;
  onNavigate: (path: string) => void;
  level: number;
  isDraggable?: boolean;
}

const SidebarItemComponent: React.FC<SidebarItemComponentProps> = ({
  item,
  currentPath,
  onNavigate,
  level,
  isDraggable = false,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const hasChildren = item.children && item.children.length > 0;
  const isActive = currentPath === item.path;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: item.id,
    disabled: !isDraggable,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const Icon = (item.icon && (Icons as never)[item.icon]) || Icons.Circle;

  const handleClick = () => {
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
    onNavigate(item.path);
  };

  return (
    <div ref={setNodeRef} style={style}>
      <div
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer transition-colors group",
          "hover:bg-accent hover:text-accent-foreground",
          isActive && "bg-accent text-accent-foreground font-medium",
          level > 0 && "ml-4",
        )}
        onClick={handleClick}
      >
        {isDraggable && (
          <div
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <GripVertical className="h-4 w-4 text-muted-foreground" />
          </div>
        )}

        {hasChildren && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className="p-0.5 hover:bg-muted rounded"
          >
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
        )}

        {!hasChildren && <div className="w-5" />}

        <Icon className="h-4 w-4 flex-shrink-0" />
        <span className="text-sm flex-1">{item.label}</span>
      </div>

      {hasChildren && isExpanded && (
        <div className="mt-1">
          {item.children!.map((child) => (
            <SidebarItemComponent
              key={child.id}
              item={child}
              currentPath={currentPath}
              onNavigate={onNavigate}
              level={level + 1}
              isDraggable={isDraggable}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({
  items,
  currentPath,
  onNavigate,
  onAddItem,
  isDraggable = false,
}) => {
  return (
    <div className="w-64 h-screen border-r bg-card p-4 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold">Dashboard</h2>
        {onAddItem && (
          <button
            onClick={onAddItem}
            className="p-1.5 hover:bg-accent rounded-md transition-colors"
            title="Add new menu item"
          >
            <Plus className="h-4 w-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto">
        {items.map((item) => (
          <SidebarItemComponent
            key={item.id}
            item={item}
            currentPath={currentPath}
            onNavigate={onNavigate}
            level={0}
            isDraggable={isDraggable}
          />
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t">
        <div className="text-xs text-muted-foreground">
          Dynamic Dashboard v1.0
        </div>
      </div>
    </div>
  );
};
