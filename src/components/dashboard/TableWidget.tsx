import React, { useState } from "react";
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
  TableWidget as TableWidgetType,
  TableTab,
} from "@/types/dashboard";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddTabDialog } from "./AddTabDialog";

interface TableWidgetProps {
  widget: TableWidgetType;
  onAddTab?: (
    widgetId: string,
    tab: Omit<TableTab, "id" | "createdAt" | "updatedAt">,
  ) => void;
}

export const TableWidget: React.FC<TableWidgetProps> = ({
  widget,
  onAddTab,
}) => {
  const [activeTab, setActiveTab] = useState(
    widget.tabs.length > 0 ? widget.tabs[0].id : "",
  );
  const [showAddTabDialog, setShowAddTabDialog] = useState(false);

  const handleAddTab = (
    tab: Omit<TableTab, "id" | "createdAt" | "updatedAt">,
  ) => {
    onAddTab?.(widget.id, tab);
  };

  if (widget.tabs.length === 0) {
    return (
      <>
        <Card className="h-full">
          <CardHeader>
            <CardTitle>{widget.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center h-32 text-muted-foreground">
              <p>No tabs available</p>
              {onAddTab && (
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => setShowAddTabDialog(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Tab
                </Button>
              )}
            </div>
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
  }

  return (
    <>
      <Card className="h-full">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{widget.title}</CardTitle>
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
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              {widget.tabs.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {widget.tabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id}>
                <div className="rounded-md border overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        {tab.columns.map((column) => (
                          <TableHead key={column.id}>{column.name}</TableHead>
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
                              const value = row[key] || row[column.id] || "-";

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
