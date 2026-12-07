import { startOfDay } from "date-fns";
import { useState } from "react";
import { InputGroup, InputGroupInput } from "../ui/input-group";
import { DatePickerDemo } from "../ui/date-picker";
import { Button } from "../ui/button";
import { Trash } from "lucide-react";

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
                        <InputGroup className="relative flex w-full items-center">
                            <InputGroupInput
                                id={`multi-city-from-${leg.id}`}
                                type="text"
                                placeholder=" "
                                className="peer"
                            />
                            <label
                                htmlFor={`multi-city-from-${leg.id}`}
                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 rounded-4xl bg-transparent px-2 py-0.5 text-sm text-muted-foreground transition-all duration-200 peer-focus:top-0 peer-focus:bg-background peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:bg-background peer-[:not(:placeholder-shown)]:text-xs"
                            >
                                Departing from
                            </label>
                        </InputGroup>

                        <InputGroup className="relative flex w-full items-center">
                            <InputGroupInput
                                id={`multi-city-to-${leg.id}`}
                                type="text"
                                placeholder=" "
                                className="peer"
                            />
                            <label
                                htmlFor={`multi-city-to-${leg.id}`}
                                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 rounded-4xl bg-transparent px-2 py-0.5 text-sm text-muted-foreground transition-all duration-200 peer-focus:top-0 peer-focus:bg-background peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:bg-background peer-[:not(:placeholder-shown)]:text-xs"
                            >
                                Arriving in
                            </label>
                        </InputGroup>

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
