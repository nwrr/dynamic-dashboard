import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FormWidget as FormWidgetType } from "@/types/dashboard";

interface FormWidgetProps {
  widget: FormWidgetType;
}

export const FormWidget: React.FC<FormWidgetProps> = ({ widget }) => {
  const [formData, setFormData] = useState<
    Record<string, string | number | boolean>
  >(() => {
    const initial: Record<string, string | number | boolean> = {};
    widget.fields.forEach((field) => {
      initial[field.id] = field.defaultValue ?? "";
    });
    return initial;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  const handleChange = (fieldId: string, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [fieldId]: value }));
  };

  const renderField = (field: FormWidgetType["fields"][0]) => {
    switch (field.type) {
      case "text":
      case "email":
      case "password":
      case "number":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id}>
              {field.label}
              {field.required && <span className="text-destructive">*</span>}
            </Label>
            <Input
              id={field.id}
              type={field.type}
              placeholder={field.placeholder}
              value={String(formData[field.id] ?? "")}
              onChange={(e) => handleChange(field.id, e.target.value)}
              required={field.required}
            />
          </div>
        );

      case "textarea":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id}>
              {field.label}
              {field.required && <span className="text-destructive">*</span>}
            </Label>
            <Textarea
              id={field.id}
              placeholder={field.placeholder}
              value={String(formData[field.id] ?? "")}
              onChange={(e) => handleChange(field.id, e.target.value)}
              required={field.required}
            />
          </div>
        );

      case "select":
        return (
          <div key={field.id} className="space-y-2">
            <Label htmlFor={field.id}>
              {field.label}
              {field.required && <span className="text-destructive">*</span>}
            </Label>
            <Select
              value={String(formData[field.id] ?? "")}
              onValueChange={(value) => handleChange(field.id, value)}
            >
              <SelectTrigger>
                <SelectValue placeholder={field.placeholder} />
              </SelectTrigger>
              <SelectContent>
                {field.options?.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        );

      case "checkbox":
        return (
          <div key={field.id} className="flex items-center space-x-2">
            <Checkbox
              id={field.id}
              checked={Boolean(formData[field.id])}
              onCheckedChange={(checked) =>
                handleChange(field.id, Boolean(checked))
              }
            />
            <Label htmlFor={field.id} className="cursor-pointer">
              {field.label}
            </Label>
          </div>
        );

      case "switch":
        return (
          <div key={field.id} className="flex items-center justify-between">
            <Label htmlFor={field.id}>{field.label}</Label>
            <Switch
              id={field.id}
              checked={Boolean(formData[field.id])}
              onCheckedChange={(checked) =>
                handleChange(field.id, Boolean(checked))
              }
            />
          </div>
        );

      case "slider":
        return (
          <div key={field.id} className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor={field.id}>{field.label}</Label>
              <span className="text-sm text-muted-foreground">
                {formData[field.id]}
              </span>
            </div>
            <Slider
              id={field.id}
              min={field.min ?? 0}
              max={field.max ?? 100}
              step={field.step ?? 1}
              value={[Number(formData[field.id] ?? 0)]}
              onValueChange={(value) => handleChange(field.id, value[0])}
            />
          </div>
        );

      case "radio":
        return (
          <div key={field.id} className="space-y-2">
            <Label>{field.label}</Label>
            <div className="space-y-2">
              {field.options?.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <input
                    type="radio"
                    id={`${field.id}-${option.value}`}
                    name={field.id}
                    value={option.value}
                    checked={formData[field.id] === option.value}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    className="h-4 w-4 border-gray-300 text-primary focus:ring-2 focus:ring-primary"
                  />
                  <Label
                    htmlFor={`${field.id}-${option.value}`}
                    className="cursor-pointer"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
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
        <form onSubmit={handleSubmit} className="space-y-4">
          {widget.fields.map((field) => renderField(field))}
          <Button type="submit" className="w-full">
            {widget.submitLabel || "Submit"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
