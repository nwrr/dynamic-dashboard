import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import * as Icons from "lucide-react";
import type { ButtonWidget as ButtonWidgetType } from "@/types/dashboard";

interface ButtonWidgetProps {
  widget: ButtonWidgetType;
}

export const ButtonWidget: React.FC<ButtonWidgetProps> = ({ widget }) => {
  const handleButtonClick = (buttonId: string) => {
    console.log("Button clicked:", buttonId);
    // Handle button click action
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>{widget.title}</CardTitle>
        {widget.description && (
          <CardDescription>{widget.description}</CardDescription>
        )}
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          {widget.buttons.map((button) => {
            const IconComponent = button.icon
              ? ((Icons as never)[button.icon] as React.ComponentType<{
                  className?: string;
                }>) || Icons.Circle
              : null;

            return (
              <Button
                key={button.id}
                variant={button.variant}
                size={button.size}
                onClick={() => handleButtonClick(button.id)}
                className="gap-2"
              >
                {IconComponent && <IconComponent className="h-4 w-4" />}
                {button.label}
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
