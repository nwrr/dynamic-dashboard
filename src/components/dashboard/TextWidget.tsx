import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import * as Icons from "lucide-react";
import type { TextWidget as TextWidgetType, StatsWidget as StatsWidgetType } from "@/types/dashboard";

interface TextWidgetProps {
  widget: TextWidgetType;
}

export const TextWidget: React.FC<TextWidgetProps> = ({ widget }) => {
  const variantStyles = {
    default: "border-border",
    success: "border-green-500 bg-green-50 dark:bg-green-950",
    warning: "border-yellow-500 bg-yellow-50 dark:bg-yellow-950",
    error: "border-red-500 bg-red-50 dark:bg-red-950",
    info: "border-blue-500 bg-blue-50 dark:bg-blue-950",
  };

  return (
    <Card className={cn("h-full", variantStyles[widget.variant])}>
      <CardHeader>
        <CardTitle>{widget.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed whitespace-pre-wrap">
          {widget.content}
        </p>
      </CardContent>
    </Card>
  );
};

interface StatsWidgetProps {
  widget: StatsWidgetType;
}

export const StatsWidget: React.FC<StatsWidgetProps> = ({ widget }) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>{widget.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4">
          {widget.stats.map((stat) => {
            const Icon = stat.icon
              ? (Icons as never)[stat.icon] || Icons.TrendingUp
              : Icons.TrendingUp;

            const trendColor =
              stat.trend === "up"
                ? "text-green-600"
                : stat.trend === "down"
                ? "text-red-600"
                : "text-muted-foreground";

            return (
              <div
                key={stat.id}
                className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-full bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                </div>
                {stat.change !== undefined && (
                  <div className={cn("text-sm font-medium", trendColor)}>
                    {stat.change > 0 ? "+" : ""}
                    {stat.change}%
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
