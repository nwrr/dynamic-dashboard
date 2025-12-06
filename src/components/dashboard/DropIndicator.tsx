import React from "react";
import { cn } from "@/lib/utils";

interface DropIndicatorProps {
  position: "top" | "bottom" | "left" | "right";
  isActive: boolean;
}

export const DropIndicator: React.FC<DropIndicatorProps> = ({
  position,
  isActive,
}) => {
  const getIndicatorClasses = () => {
    const baseClasses =
      "absolute transition-all duration-200 pointer-events-none";
    const activeClasses = isActive
      ? "bg-primary opacity-100"
      : "bg-border opacity-0";

    switch (position) {
      case "top":
        return cn(
          baseClasses,
          activeClasses,
          "top-0 left-0 right-0 h-1",
          isActive && "shadow-[0_0_10px_rgba(var(--primary),0.5)]"
        );
      case "bottom":
        return cn(
          baseClasses,
          activeClasses,
          "bottom-0 left-0 right-0 h-1",
          isActive && "shadow-[0_0_10px_rgba(var(--primary),0.5)]"
        );
      case "left":
        return cn(
          baseClasses,
          activeClasses,
          "top-0 bottom-0 left-0 w-1",
          isActive && "shadow-[0_0_10px_rgba(var(--primary),0.5)]"
        );
      case "right":
        return cn(
          baseClasses,
          activeClasses,
          "top-0 bottom-0 right-0 w-1",
          isActive && "shadow-[0_0_10px_rgba(var(--primary),0.5)]"
        );
    }
  };

  return (
    <>
      <div className={getIndicatorClasses()} />
      {isActive && (
        <div
          className={cn(
            "absolute pointer-events-none transition-all duration-200",
            position === "top" && "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2",
            position === "bottom" && "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2",
            position === "left" && "left-0 top-1/2 -translate-x-1/2 -translate-y-1/2",
            position === "right" && "right-0 top-1/2 translate-x-1/2 -translate-y-1/2"
          )}
        >
          <div className="bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium shadow-lg">
            Drop here
          </div>
        </div>
      )}
    </>
  );
};

interface DropZoneIndicatorProps {
  isOver: boolean;
  position?: "top" | "bottom" | "left" | "right" | "center";
}

export const DropZoneIndicator: React.FC<DropZoneIndicatorProps> = ({
  isOver,
  position = "center",
}) => {
  if (!isOver) return null;

  if (position === "center") {
    return (
      <div className="absolute inset-0 pointer-events-none bg-primary/10 border-2 border-primary border-dashed rounded-lg flex items-center justify-center z-10 animate-pulse">
        <div className="bg-primary text-primary-foreground px-4 py-2 rounded-md shadow-lg font-medium">
          Drop widget here
        </div>
      </div>
    );
  }

  return <DropIndicator position={position} isActive={isOver} />;
};
