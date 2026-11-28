import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select"

const items = [
  { label: "One-way", value: "one-way" },
  { label: "Return", value: "return" },
  { label: "Multi-city", value: "multi-city" },
]

export function Selection() {
    const [selection, setSelection] = useState<string | null>("return")
    return (
        <Select items={items}
                value={selection}
                onValueChange={setSelection}>
        <SelectTrigger className="w-[180px]">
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
