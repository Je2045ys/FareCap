"use client"

import * as React from "react"
import { Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function TravellerSelector() {
  const [open, setOpen] = React.useState(false)
  const [cabin, setCabin] = React.useState("Economy")
  const [adults, setAdults] = React.useState(1)
  const [youths, setYouths] = React.useState(0)
  const [children, setChildren] = React.useState(0)

  const totalTravellers = adults + children
  const summary = `${totalTravellers} ${totalTravellers === 1 ? "Adult" : "Travellers"}, ${cabin}`

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <button
            type="button"
            data-open={open}
            className={`relative flex h-9 w-full items-center rounded-4xl border border-input bg-input/30 px-3 text-left text-sm transition-all focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:w-62 ${
              open ? "border-primary ring-1 ring-primary" : ""
            }`}
          />
        }
      >
        <span className="min-w-0 flex-1 truncate">{summary}</span>
        <span
          data-open={open}
          className="pointer-events-none absolute left-3 top-0 -translate-y-1/2 rounded-4xl bg-background px-1 text-xs text-muted-foreground transition-colors data-[open=true]:text-primary"
        >
          Travellers and cabin class
        </span>
      </PopoverTrigger>

    
      <PopoverContent align="end" className="w-80 space-y-5 rounded-2xl p-5">
        <div className="space-y-2">
          <Label className="text-sm font-bold">Cabin class</Label>
          <Select value={cabin} 
                onValueChange={(value) => {
                    if (value !== null) setCabin(value)
                }}>
            <SelectTrigger className="w-full rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Economy">Economy</SelectItem>
              <SelectItem value="Premium Economy">Premium Economy</SelectItem>
              <SelectItem value="Business">Business</SelectItem>
              <SelectItem value="First">First</SelectItem>
            </SelectContent>
          </Select>
        </div>


        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-bold">Adults</div>
            <div className="text-xs text-muted-foreground">(18+)</div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="h-9 w-9 rounded-lg"
              disabled={adults <= 1}
              onClick={() => setAdults((a) => Math.max(1, a - 1))}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-4 text-center text-sm font-semibold">{adults}</span>
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="h-9 w-9 rounded-lg"
              onClick={() => setAdults((a) => a + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-bold">Children</div>
            <div className="text-xs text-muted-foreground">(0-17)</div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="h-9 w-9 rounded-lg"
              disabled={children <= 0}
              onClick={() => setChildren((c) => Math.max(0, c - 1))}
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-4 text-center text-sm font-semibold">{children}</span>
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="h-9 w-9 rounded-lg"
              onClick={() => setChildren((c) => c + 1)}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        

        <div className="flex justify-end">
            <Button
              type="button"
              className="w-full sm:w-auto cursor-pointer font-semibold text-white hover:grey-800"
              onClick={() => setOpen(false)}
            >
              Close
            </Button>
        </div>
        
      </PopoverContent>
    </Popover>
  )
}
