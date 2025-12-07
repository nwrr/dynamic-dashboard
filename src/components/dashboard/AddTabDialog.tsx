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
import { Plus, Trash2 } from "lucide-react";
import type { TableTab, TableColumn } from "@/types/dashboard";

interface AddTabDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddTab: (tab: Omit<TableTab, "id" | "createdAt" | "updatedAt">) => void;
  widgetTitle?: string;
}

export const AddTabDialog: React.FC<AddTabDialogProps> = ({
  open,
  onOpenChange,
  onAddTab,
  widgetTitle,
}) => {
  const [tabLabel, setTabLabel] = useState("");
  const [columns, setColumns] = useState<
    Array<{ id: string; name: string; type: TableColumn["type"] }>
  >([{ id: "col-1", name: "", type: "text" }]);
  const [rows, setRows] = useState<Array<Record<string, any>>>([
    { id: "row-1" },
  ]);

  const handleAddColumn = () => {
    const newColumn = {
      id: `col-${Date.now()}`,
      name: "",
      type: "text" as const,
    };
    setColumns([...columns, newColumn]);
    // Add empty value for this column in all rows
    setRows(rows.map((row) => ({ ...row, [newColumn.id]: "" })));
  };

  const handleRemoveColumn = (columnId: string) => {
    setColumns(columns.filter((col) => col.id !== columnId));
    // Remove this column from all rows
    setRows(
      rows.map((row) => {
        const { [columnId]: _, ...rest } = row;
        return rest;
      }),
    );
  };

  const handleColumnChange = (
    columnId: string,
    field: "name" | "type",
    value: string,
  ) => {
    setColumns(
      columns.map((col) =>
        col.id === columnId ? { ...col, [field]: value } : col,
      ),
    );
  };

  const handleAddRow = () => {
    const newRow: Record<string, any> = { id: `row-${Date.now()}` };
    columns.forEach((col) => {
      newRow[col.id] = "";
    });
    setRows([...rows, newRow]);
  };

  const handleRemoveRow = (rowIndex: number) => {
    setRows(rows.filter((_, index) => index !== rowIndex));
  };

  const handleCellChange = (
    rowIndex: number,
    columnId: string,
    value: string,
  ) => {
    setRows(
      rows.map((row, index) =>
        index === rowIndex ? { ...row, [columnId]: value } : row,
      ),
    );
  };

  const handleSubmit = () => {
    if (!tabLabel.trim()) {
      alert("Tab label is required");
      return;
    }

    const validColumns = columns.filter((col) => col.name.trim() !== "");
    if (validColumns.length === 0) {
      alert("At least one column is required");
      return;
    }

    // Transform columns to match TableColumn interface
    const tableColumns: TableColumn[] = validColumns.map((col) => ({
      id: col.id,
      name: col.name.trim(),
      type: col.type,
    }));

    // Transform rows to use column names as keys
    const tableData = rows.map((row) => {
      const transformedRow: Record<string, any> = {};
      validColumns.forEach((col) => {
        const key = col.name.toLowerCase().replace(/\s+/g, "");
        transformedRow[key] = row[col.id] || "";
      });
      return transformedRow;
    });

    const newTab: Omit<TableTab, "id" | "createdAt" | "updatedAt"> = {
      label: tabLabel.trim(),
      columns: tableColumns,
      data: tableData,
    };

    onAddTab(newTab);
    handleReset();
    onOpenChange(false);
  };

  const handleReset = () => {
    setTabLabel("");
    setColumns([{ id: "col-1", name: "", type: "text" }]);
    setRows([{ id: "row-1" }]);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Tab</DialogTitle>
          <DialogDescription>
            {widgetTitle
              ? `Add a new tab to ${widgetTitle}`
              : "Create a new tab with columns and data"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Tab Label */}
          <div className="space-y-2">
            <Label htmlFor="tab-label">Tab Label *</Label>
            <Input
              id="tab-label"
              value={tabLabel}
              onChange={(e) => setTabLabel(e.target.value)}
              placeholder="e.g., Sales Data, Details, Summary"
            />
          </div>

          {/* Columns */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Columns *</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddColumn}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Column
              </Button>
            </div>
            <div className="space-y-2">
              {columns.map((column) => (
                <div key={column.id} className="flex gap-2">
                  <Input
                    placeholder="Column name"
                    value={column.name}
                    onChange={(e) =>
                      handleColumnChange(column.id, "name", e.target.value)
                    }
                    className="flex-1"
                  />
                  <select
                    value={column.type}
                    onChange={(e) =>
                      handleColumnChange(column.id, "type", e.target.value)
                    }
                    className="border rounded-md px-3 py-2 bg-background"
                  >
                    <option value="text">Text</option>
                    <option value="number">Number</option>
                    <option value="date">Date</option>
                    <option value="boolean">Boolean</option>
                  </select>
                  {columns.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveColumn(column.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Data Rows */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Data Rows</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddRow}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Row
              </Button>
            </div>
            <div className="border rounded-md overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    {columns
                      .filter((col) => col.name.trim())
                      .map((column) => (
                        <th
                          key={column.id}
                          className="px-4 py-2 text-left text-sm font-medium"
                        >
                          {column.name || "Unnamed"}
                        </th>
                      ))}
                    <th className="px-4 py-2 w-16"></th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, rowIndex) => (
                    <tr key={row.id} className="border-t">
                      {columns
                        .filter((col) => col.name.trim())
                        .map((column) => (
                          <td key={column.id} className="px-4 py-2">
                            <Input
                              type={
                                column.type === "number" ? "number" : "text"
                              }
                              value={row[column.id] || ""}
                              onChange={(e) =>
                                handleCellChange(
                                  rowIndex,
                                  column.id,
                                  e.target.value,
                                )
                              }
                              placeholder={`Enter ${column.name || "value"}`}
                              className="w-full"
                            />
                          </td>
                        ))}
                      <td className="px-4 py-2">
                        {rows.length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemoveRow(rowIndex)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              handleReset();
              onOpenChange(false);
            }}
          >
            Cancel
          </Button>
          <Button type="button" onClick={handleSubmit}>
            Add Tab
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
