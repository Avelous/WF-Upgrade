import { useState } from "react";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";

interface DateRangePickerProps {
  value: string;
  onChange: (value: string) => void;
}

export function DateRangePicker({ value, onChange }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const quickSelects = [
    { label: "Today", value: "today" },
    { label: "7D", value: "7D" },
    { label: "30D", value: "30D" },
    { label: "90D", value: "90D" },
    { label: "1Y", value: "1Y" },
    { label: "All Time", value: "all" },
    { label: "Custom", value: "custom" },
  ];

  const handleQuickSelect = (val: string) => {
    onChange(val);
    if (val !== "custom") {
      setIsOpen(false);
    }
  };

  const getLabel = () => {
    const selected = quickSelects.find((q) => q.value === value);
    return selected ? selected.label : "Select Range";
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="min-w-[200px] justify-between">
          <CalendarIcon className="w-4 h-4 mr-2" />
          {getLabel()}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="end">
        <div className="p-4">
          <div className="grid grid-cols-4 gap-2 mb-4">
            {quickSelects.slice(0, -1).map((option) => (
              <Button
                key={option.value}
                variant={value === option.value ? "default" : "outline"}
                size="sm"
                onClick={() => handleQuickSelect(option.value)}
                className={
                  value === option.value
                    ? "bg-[#3b82f6] text-white"
                    : ""
                }
              >
                {option.label}
              </Button>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4">
            <p className="text-sm mb-3">Custom Date Range</p>
            <Calendar
              mode="range"
              className="rounded-md border"
              numberOfMonths={2}
            />
            <div className="flex gap-2 mt-4">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                className="flex-1 bg-[#3b82f6] text-white"
                onClick={() => {
                  onChange("custom");
                  setIsOpen(false);
                }}
              >
                Apply
              </Button>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
