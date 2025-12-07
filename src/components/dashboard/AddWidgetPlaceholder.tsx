import React, { useState } from "react";
import {
  Plus,
  BarChart3,
  Table,
  FormInput,
  MousePointerClick,
  MessageSquare,
  FileText,
  TrendingUp,
} from "lucide-react";

interface AddWidgetPlaceholderProps {
  onAddWidget: (
    type: "chart" | "table" | "form" | "button" | "dialog" | "text" | "stats",
  ) => void;
}

export const AddWidgetPlaceholder: React.FC<AddWidgetPlaceholderProps> = ({
  onAddWidget,
}) => {
  const [showMenu, setShowMenu] = useState(false);

  const widgetTypes = [
    { type: "chart" as const, label: "Chart", icon: BarChart3 },
    { type: "table" as const, label: "Table", icon: Table },
    { type: "form" as const, label: "Form", icon: FormInput },
    { type: "button" as const, label: "Buttons", icon: MousePointerClick },
    { type: "dialog" as const, label: "Dialog", icon: MessageSquare },
    { type: "text" as const, label: "Text", icon: FileText },
    { type: "stats" as const, label: "Stats", icon: TrendingUp },
  ];

  const handleSelectWidget = (
    type: "chart" | "table" | "form" | "button" | "dialog" | "text" | "stats",
  ) => {
    onAddWidget(type);
    setShowMenu(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="w-full h-full min-h-[200px] border-2 border-dashed border-muted-foreground/30 rounded-lg
                   hover:border-muted-foreground/50 hover:bg-accent/5 transition-all duration-200
                   flex flex-col items-center justify-center gap-3 group cursor-pointer"
      >
        <div
          className="w-16 h-16 rounded-full border-2 border-dashed border-muted-foreground/30
                        group-hover:border-muted-foreground/50 flex items-center justify-center
                        transition-all duration-200 group-hover:scale-110"
        >
          <Plus className="h-8 w-8 text-muted-foreground/50 group-hover:text-muted-foreground transition-colors" />
        </div>
        <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
          Tambah Widget
        </span>
      </button>

      {showMenu && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowMenu(false)}
          />

          {/* Menu */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                       w-64 rounded-lg shadow-xl bg-card border z-50 overflow-hidden"
          >
            <div className="p-3 border-b bg-muted/50">
              <h3 className="font-semibold text-sm">Pilih Tipe Widget</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Klik untuk menambahkan widget
              </p>
            </div>
            <div className="py-1 max-h-80 overflow-y-auto">
              {widgetTypes.map(({ type, label, icon: Icon }) => (
                <button
                  key={type}
                  onClick={() => handleSelectWidget(type)}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm
                           hover:bg-accent transition-colors group"
                >
                  <div
                    className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center
                              group-hover:bg-primary/20 transition-colors"
                  >
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="font-medium">{label}</span>
                    <span className="text-xs text-muted-foreground">
                      {getWidgetDescription(type)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

function getWidgetDescription(
  type: "chart" | "table" | "form" | "button" | "dialog" | "text" | "stats",
): string {
  const descriptions = {
    chart: "Visualisasi data",
    table: "Tabel data",
    form: "Input form",
    button: "Action buttons",
    dialog: "Modal popup",
    text: "Rich content",
    stats: "Metric cards",
  };
  return descriptions[type];
}
