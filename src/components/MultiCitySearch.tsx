import { startOfDay } from "date-fns";
import { useState } from "react";
import { DatePickerDemo } from "./ui/date-picker";
import { Button } from "./ui/button";
import { Trash } from "lucide-react";
import { AirportAutocomplete } from "./AirportAutocomplete";

type FlightLeg = {
    id: number,
    date?: Date
}

export function MultiCitySearch() {
    const [legs, setLegs] = useState<FlightLeg[]>([{ id: 0 }])
    const today = startOfDay(new Date())

    const addFlight = () => {
        setLegs((currentLegs) => [
            ...currentLegs,
            { id: currentLegs.length ? currentLegs[currentLegs.length - 1].id + 1 : 0 },
        ])
    }

    return (
        <div className="space-y-4">
            {legs.map((leg, index) => {
                const previousDate = legs[index - 1]?.date

                return (
                    <div key={leg.id} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <AirportAutocomplete placeholder={`Flight ${index + 1}: From`} />

                        <AirportAutocomplete placeholder={`Flight ${index + 1}: To`} />

                        <div className="flex min-w-0 items-center gap-2">
                            <div className="min-w-0 flex-1">
                                <DatePickerDemo
                                    placeholder="Departure date"
                                    date={leg.date}
                                    minDate={previousDate ?? today}
                                    disabled={index > 0 && !previousDate}
                                    onSelect={(date) => setLegs((currentLegs) => currentLegs.map((currentLeg) =>
                                        currentLeg.id === leg.id ? { ...currentLeg, date } : currentLeg
                                    ))}
                                />
                            </div>

                            {index > 0 ? (
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="icon-sm"
                                    aria-label={`Delete flight ${index + 1}`}
                                    onClick={() => setLegs((currentLegs) =>
                                        currentLegs.filter((flight) => flight.id !== leg.id)
                                    )}
                                    className="shrink-0 bg-black text-white hover:bg-black/80"
                                >
                                    <Trash />
                                </Button>
                            ) : (
                                <span className="size-8 shrink-0" aria-hidden="true" />
                            )}
                        </div>
                    </div>
                )
            })}

            <Button 
                type="button" 
                variant="outline" 
                onClick={addFlight}
            >
                Add another flight
            </Button>
        </div>
    )
}
