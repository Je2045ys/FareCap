"use client"

import * as React from "react"
import { cn } from "cn"
import { format, startOfDay } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

type DatePickerProps = {
  placeholder: string,
  date?: Date,
  onSelect: (date: Date | undefined) => void,
  minDate?: Date,
  disabled?: boolean
}

export function DatePickerDemo({ 
  placeholder,
  date,
  onSelect,
  minDate,
  disabled = false 
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const inputId = React.useId()

  const isFloating = open || Boolean(date)

  return (
    <div className="relative w-full">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          disabled={disabled}
          render={
            <Button
              id={inputId}
              variant="outline"
              disabled={disabled}
              data-empty={!date}
              data-open={open}
              className={cn(
                "w-full min-w-0 justify-start overflow-hidden bg-background text-left font-normal hover:bg-background disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100 disabled:hover:bg-muted",
                open && "border-primary ring-1 ring-primary"
              )}
            />
          }
        >
          <CalendarIcon className="mr-2 size-4 text-muted-foreground" />
          {date ? (
            <span className="min-w-0 flex-1 truncate">{format(date, "PP")}</span>
          ) : (
            <span className="min-w-0 flex-1 truncate opacity-0">{placeholder}</span>
          )}
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            defaultMonth={date || minDate}
            disabled={(day) => 
              minDate ? startOfDay(day) < startOfDay(minDate) : false
            }
            onSelect={(selectedDate) => {
              onSelect(selectedDate)
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>

      {}
      <label
        htmlFor={inputId}
        data-floating={isFloating}
        data-open={open}
        className="pointer-events-none absolute rounded-4xl left-9 top-1/2 -translate-y-1/2 bg-transparent px-1 text-sm text-muted-foreground transition-all duration-200
          data-[floating=true]:left-3 data-[floating=true]:top-0 data-[floating=true]:text-xs
          data-[floating=true]:bg-background
          data-[open=true]:text-primary"
      >
        {placeholder}
      </label>
    </div>
  )
}
