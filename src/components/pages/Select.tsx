import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"

const items = [
  { label: "One-way", value: "one-way" },
  { label: "Return", value: "return" },
  { label: "Multi-city", value: "multi-city" },
]

type SelectionProps = {
    value: string | null,
    onValueChange: (value: string | null) => void
}

export function Selection({value, onValueChange} : SelectionProps) {
    return (
        <Select items={items}
                value={value}
                onValueChange={onValueChange}>
        <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="..."/>
        </SelectTrigger>
        <SelectContent>
            <SelectGroup>
            {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                {item.label}
                </SelectItem>
            ))}
            </SelectGroup>
        </SelectContent>
    </Select>
    )
}
