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
import type { TableWidget as TableWidgetType } from "@/types/dashboard";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TableWidgetProps {
  widget: TableWidgetType;
  onAddTab?: (widgetId: string) => void;
}

export const TableWidget: React.FC<TableWidgetProps> = ({
  widget,
  onAddTab,
}) => {
  const [activeTab, setActiveTab] = useState(
    widget.tabs.length > 0 ? widget.tabs[0].id : "",
  );

  if (widget.tabs.length === 0) {
    return (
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
                onClick={() => onAddTab(widget.id)}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Tab
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{widget.title}</CardTitle>
          {onAddTab && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onAddTab(widget.id)}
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
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      {tab.columns.map((column) => (
                        <TableHead key={column}>{column}</TableHead>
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
                          {tab.columns.map((column) => (
                            <TableCell key={column}>
                              {row[column.toLowerCase().replace(/\s+/g, "")] ||
                                row[column] ||
                                "-"}
                            </TableCell>
                          ))}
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
  );
};
