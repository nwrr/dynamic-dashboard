import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Widget } from "@/types/dashboard";

interface ResizeDialogProps {
  widget: Widget;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (size: { width: number; height: number }) => void;
}

export const ResizeDialog: React.FC<ResizeDialogProps> = ({
  widget,
  open,
  onOpenChange,
  onConfirm,
}) => {
  const [width, setWidth] = useState(widget.size?.width || 400);
  const [height, setHeight] = useState(widget.size?.height || 300);

  // Reset values when dialog opens
  React.useEffect(() => {
    if (open) {
      // Only update if values have changed to avoid unnecessary re-renders
      const newWidth = widget.size?.width || 400;
      const newHeight = widget.size?.height || 300;
      if (width !== newWidth) setWidth(newWidth);
      if (height !== newHeight) setHeight(newHeight);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleConfirm = () => {
    onConfirm({ width, height });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Resize Widget</DialogTitle>
          <DialogDescription>
            Set custom width and height for this widget. Values are in pixels.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="width" className="text-right">
              Width
            </Label>
            <Input
              id="width"
              type="number"
              value={width}
              onChange={(e) => setWidth(Number(e.target.value))}
              className="col-span-3"
              min={200}
              max={2000}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="height" className="text-right">
              Height
            </Label>
            <Input
              id="height"
              type="number"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value))}
              className="col-span-3"
              min={200}
              max={2000}
            />
          </div>
          <div className="text-sm text-muted-foreground">
            <p>
              Current size: {widget.size?.width || "auto"} ×{" "}
              {widget.size?.height || "auto"}
            </p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleConfirm}>Apply Size</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
