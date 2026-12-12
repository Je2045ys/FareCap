import { DatePickerDemo } from "../ui/date-picker"
import { BudgetInput } from "../BudgetInput"
import { Checkbox } from "../ui/checkbox"
import { Selection } from "../TripType"
import { TravellerSelector } from "../Travellers"
import { Button } from "../ui/button"
import { AirportAutocomplete } from "../AirportAutocomplete"
import { addDays, startOfDay } from "date-fns"
import * as React from "react"
import { useState } from "react"
import { MultiCitySearch } from "../MultiCitySearch"


export function SearchBar({ onSearch }: { onSearch: () => void }) {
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
                        <AirportAutocomplete placeholder="Departing from" />
                    </div>
                    <div className="min-w-0">
                        <AirportAutocomplete placeholder="Arriving in" />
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
                    <Button type='button' onClick={onSearch} className='w-full cursor-pointer px-5 sm:w-auto'>Search</Button>
                </div>
            </div>
        </main>
        
        
    )
}
