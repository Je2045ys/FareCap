import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { DatePickerDemo } from "../ui/date-picker"
import { BudgetInput } from "./BudgetInput"
import { Checkbox } from "../ui/checkbox"
import { Selection } from "./Select"
import { TravellerSelector } from "./Travellers"
import { Button } from "../ui/button"
import { addDays, startOfDay } from "date-fns"
import * as React from "react"
import { useState } from "react"
import { MultiCitySearch } from "./MultiCitySearch"


export function SearchBar () {
    const today = React.useMemo(() => startOfDay(new Date()), [])

    const [departureDate, setDepartureDate] = useState<Date | undefined>(undefined)
    const [returnDate, setReturnDate] = useState<Date | undefined>(undefined)

    const handleDepartureSelect = (newDeparture: Date | undefined) => {
        setDepartureDate(newDeparture)

        if (newDeparture && tripType!=="one-way") {
            setReturnDate(addDays(newDeparture, 1))
        } else {
            setReturnDate(undefined)
        }
    }

    const minReturnDate = departureDate ? addDays(departureDate, 1) : addDays(today, 1)
    
    const [tripType, setTripType] = useState<string | null>("return")

    const handleTripTypeChange = (value: string | null) => {
        setTripType(value)

        if (value === "one-way") {
            setReturnDate(undefined)
        }
    }
    return (
        <main className="mx-auto w-full max-w-7xl px-4 pb-10 pt-8 sm:px-6 sm:pt-12 lg:px-8">
            {tripType === "multi-city" ? (
                <MultiCitySearch/>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    <div className="min-w-0">
                        <InputGroup className="relative flex w-full items-center">
                            <InputGroupInput id="floating-destination"
                                            type="destination"
                                            placeholder=""
                                            className="peer" />

                            <label
                                htmlFor="floating-arrival"
                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 rounded-4xl bg-transparent px-2 py-0.5 text-sm text-muted-foreground transition-all duration-200
                                peer-focus:bg-background
                                peer-[:not(:placeholder-shown)]:bg-background
                                peer-focus:top-0
                                peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs"
                            >
                                Departing from
                            </label>
                            <InputGroupAddon>
                        
                            </InputGroupAddon>
                        </InputGroup>
                    </div>
                    <div className="min-w-0">
                        <InputGroup className="relative flex w-full items-center">
                            <InputGroupInput id="floating-arrival"
                                            type="destination"
                                            placeholder=""
                                            className="peer" />

                            <label
                                htmlFor="floating-destination"
                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 rounded-4xl bg-transparent px-2 py-0.5 text-sm text-muted-foreground transition-all duration-200
                                peer-focus:bg-background
                                peer-[:not(:placeholder-shown)]:bg-background
                                peer-focus:top-0
                                peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs"
                            >
                                Arriving in
                            </label>
                            <InputGroupAddon>
                        
                            </InputGroupAddon>
                        </InputGroup>
                    </div>

                    <div className="min-w-0">
                        <DatePickerDemo 
                            placeholder="Departure date"
                            date={departureDate}
                            minDate={today}
                            onSelect={handleDepartureSelect}/>
                    </div>

                    <div className="min-w-0">
                        <DatePickerDemo 
                            placeholder="Return Date"
                            date={returnDate}
                            minDate={minReturnDate}
                            disabled={!departureDate || tripType==="one-way"}
                            onSelect={setReturnDate}/>
                    </div>

                    <div className="min-w-0">
                        <BudgetInput/>
                    </div>
                    
                </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">

                {tripType !== "multi-city" && (
                    <div className="flex items-center gap-2 text-sm">
                        <Checkbox />
                        <span>Add a nearby airport</span>
                    </div>
                )}

                {tripType !== "multi-city" && (
                    <div className="flex items-center gap-2 text-sm">
                        <Checkbox />
                        <span>Add a nearby airport</span>
                    </div>
                )}


                <div className="w-full sm:w-auto">
                    <Selection
                        value={tripType}
                        onValueChange={handleTripTypeChange}/>
                </div>

                <div className="w-full sm:w-auto">
                    <TravellerSelector/>
                </div>
            </div>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                {tripType !== "multi-city" && (
                    <label className="flex items-center gap-2 text-sm">
                        <Checkbox/> 
                        <span>Direct flights</span>
                    </label>
                )}

                <div>
                    <Button type='button' className='w-full cursor-pointer px-5 sm:w-auto'>Search</Button>
                </div>
            </div>
        </main>
        
        
    )
}
