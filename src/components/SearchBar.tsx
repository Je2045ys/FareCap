import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { DatePickerDemo } from "./ui/date-picker"
import { BudgetInput } from "./BudgetInput"
import { Checkbox } from "./ui/checkbox"
import { Selection } from "./Select"
import { TravellerSelector } from "./Travellers"
import { Button } from "./ui/button"


export function SearchBar () {
    return (
        <div>
            <div className="flex items-center gap-4 px-50 mt-15">
                <div>
                    <InputGroup className="relative flex items-center w-60">
                        <InputGroupInput id="floating-destination"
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
                            Departing from
                        </label>
                        <InputGroupAddon>
                    
                        </InputGroupAddon>
                    </InputGroup>
                </div>
                <div>
                    <InputGroup className="flex items-center w-60">
                        <InputGroupInput id="floating-destination"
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

                <div className="w-41 shrink-0">
                    <DatePickerDemo placeholder = "Departure date"/>
                </div>

                <div className="w-41 shrink-0">
                    <DatePickerDemo placeholder="Return Date"/>
                </div>

                <div className="w-40">
                    <BudgetInput/>
                </div>
                
            </div>

            <div className="flex items-center gap-22 px-50 pt-5">
                <div className="flex items-center gap-2">
                    <Checkbox />
                    <span>Add a nearby airport</span>
                </div>

                <div className="flex items-center gap-2">
                    <Checkbox />
                    <span>Add a nearby airport</span>
                </div>

                <div>
                    <Selection/>
                </div>

                <div>
                    <TravellerSelector/>
                </div>
            </div>

            <div className="px-50 pt-5 flex items-center">
                <Checkbox/> <span className="pl-2">Direct flights</span>

                <div className="pl-207">
                    <Button type='button' className='pl-5 pr-5 hover:grey-800 cursor-pointer'>Search</Button>
                </div>
            </div>
        </div>
        
        
    )
}