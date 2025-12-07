import React, { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type {
  ChartWidget as ChartWidgetType,
  TableTab,
} from "@/types/dashboard";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddTabDialog } from "./AddTabDialog";

interface ChartWithTableWidgetProps {
  widget: ChartWidgetType;
  onAddTab?: (
    widgetId: string,
    tab: Omit<TableTab, "id" | "createdAt" | "updatedAt">,
  ) => void;
}

const COLORS = [
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#06b6d4",
];

export const ChartWithTableWidget: React.FC<ChartWithTableWidgetProps> = ({
  widget,
  onAddTab,
}) => {
  const [activeTab, setActiveTab] = useState(
    widget.tabs && widget.tabs.length > 0 ? widget.tabs[0].id : "",
  );
  const [showAddTabDialog, setShowAddTabDialog] = useState(false);

  const handleAddTab = (
    tab: Omit<TableTab, "id" | "createdAt" | "updatedAt">,
  ) => {
    onAddTab?.(widget.id, tab);
  };

  const renderChart = () => {
    switch (widget.chartType) {
      case "bar":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={widget.data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        );

      case "line":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={widget.data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#8b5cf6"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        );

      case "pie":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={widget.data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {widget.data.map((_entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );

      case "area":
        return (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={widget.data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        );

      default:
        return <div>Unsupported chart type</div>;
    }
  };

  return (
    <>
      <Card className="h-full flex flex-col">
        <CardHeader>
          <CardTitle>{widget.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col gap-6">
          {/* Chart Section */}
          <div className="h-[300px]">{renderChart()}</div>

          {/* Table Section */}
          {widget.tabs && widget.tabs.length > 0 ? (
            <div className="border-t pt-4">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <div className="flex items-center justify-between mb-3">
                  <TabsList>
                    {widget.tabs.map((tab) => (
                      <TabsTrigger key={tab.id} value={tab.id}>
                        {tab.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {onAddTab && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowAddTabDialog(true)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Tab
                    </Button>
                  )}
                </div>

                {widget.tabs.map((tab) => (
                  <TabsContent key={tab.id} value={tab.id}>
                    <div className="rounded-md border overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            {tab.columns.map((column) => (
                              <TableHead key={column.id}>
                                {column.name}
                              </TableHead>
                            ))}
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {tab.data.length === 0 ? (
                            <TableRow>
                              <TableCell
                                colSpan={tab.columns.length}
                                className="text-center text-muted-foreground"
                              >
                                No data available
                              </TableCell>
                            </TableRow>
                          ) : (
                            tab.data.map((row, rowIndex) => (
                              <TableRow key={rowIndex}>
                                {tab.columns.map((column) => {
                                  const key = column.name
                                    .toLowerCase()
                                    .replace(/\s+/g, "");
                                  const value =
                                    row[key] || row[column.id] || "-";

                                  // Format based on column type
                                  let displayValue = value;
                                  if (
                                    column.type === "number" &&
                                    typeof value === "number"
                                  ) {
                                    displayValue = value.toLocaleString();
                                  } else if (column.type === "date" && value) {
                                    displayValue = new Date(
                                      value,
                                    ).toLocaleDateString();
                                  } else if (column.type === "boolean") {
                                    displayValue = value ? "Yes" : "No";
                                  }

                                  return (
                                    <TableCell key={column.id}>
                                      {displayValue}
                                    </TableCell>
                                  );
                                })}
                              </TableRow>
                            ))
                          )}
                        </TableBody>
                      </Table>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-6 border-t text-muted-foreground">
              <p className="text-sm mb-2">No table data available</p>
              {onAddTab && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAddTabDialog(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Table
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {onAddTab && (
        <AddTabDialog
          open={showAddTabDialog}
          onOpenChange={setShowAddTabDialog}
          onAddTab={handleAddTab}
          widgetTitle={widget.title}
        />
      )}
    </>
  );
};
