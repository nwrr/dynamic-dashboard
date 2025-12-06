import React from "react";
import { Button } from "@/components/ui/button";
import { LayoutGrid, LayoutList } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LayoutMode } from "@/types/dashboard";

interface LayoutSelectorProps {
  mode: LayoutMode;
  onChange: (mode: LayoutMode) => void;
  className?: string;
}

export const LayoutSelector: React.FC<LayoutSelectorProps> = ({
  mode,
  onChange,
  className,
}) => {
  return (
    <div className={cn("flex items-center gap-1 border rounded-md p-1", className)}>
      <Button
        variant={mode === "grid" ? "default" : "ghost"}
        size="sm"
        onClick={() => onChange("grid")}
        className="h-8 px-3"
        title="Grid Layout"
      >
        <LayoutGrid className="h-4 w-4 mr-1.5" />
        Grid
      </Button>
      <Button
        variant={mode === "flex" ? "default" : "ghost"}
        size="sm"
        onClick={() => onChange("flex")}
        className="h-8 px-3"
        title="Flex Layout"
      >
        <LayoutList className="h-4 w-4 mr-1.5" />
        Flex
      </Button>
    </div>
  );
};
