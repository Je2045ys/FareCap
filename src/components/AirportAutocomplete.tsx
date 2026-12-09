// @ts-expect-error papaparse does not include its own TypeScript declarations
import Papa from "papaparse"
import { useEffect, useId, useState } from "react"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"

export type Airport = {
  iata_code: string
  municipality: string
  name: string
  type: string
  scheduled_service: string
}

type AirportAutocompleteProps = {
  placeholder: string
  onSelect?: (airport: Airport) => void
}

export function AirportAutocomplete({ placeholder, onSelect }: AirportAutocompleteProps) {
  const [airports, setAirports] = useState<Airport[]>([])
  const [query, setQuery] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputId = useId()

  useEffect(() => {
    Papa.parse("/data/airports.csv", {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results: { data: Airport[] }) => {
        setAirports(results.data.filter((airport) =>
          airport.iata_code &&
          airport.scheduled_service === "yes" &&
          ["large_airport", "medium_airport"].includes(airport.type)
        ))
      },
    })
  }, [])

  const normalizedQuery = query.trim().toLowerCase()
  const suggestions = normalizedQuery.length < 1
    ? []
    : airports
        .filter((airport) =>
          `${airport.municipality} ${airport.name} ${airport.iata_code}`
            .toLowerCase()
            .includes(normalizedQuery)
        )
        .slice(0, 8)

  const selectAirport = (airport: Airport) => {
    setQuery(`${airport.municipality} (${airport.iata_code})`)
    setShowSuggestions(false)
    onSelect?.(airport)
  }

  return (
    <div className="relative w-full">
      <InputGroup className="relative flex w-full items-center">
        <InputGroupInput
          id={inputId}
          type="text"
          autoComplete="off"
          placeholder=" "
          value={query}
          className="peer"
          onChange={(event) => {
            setQuery(event.currentTarget.value)
            setShowSuggestions(true)
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setShowSuggestions(false)}
        />
        <label
          htmlFor={inputId}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 rounded-4xl bg-transparent px-1 text-sm text-muted-foreground transition-all duration-200
            peer-focus:top-0 peer-focus:bg-background peer-focus:text-primary peer-focus:text-xs
            peer-[:not(:placeholder-shown)]:top-0
            peer-[:not(:placeholder-shown)]:text-xs
            peer-[:not(:placeholder-shown)]:bg-background"
        >
          {placeholder}
        </label>
      </InputGroup>

      {showSuggestions && suggestions.length > 0 && (
        <ul className="absolute z-50 mt-1 max-h-64 w-full overflow-auto rounded-xl border bg-popover p-1 text-popover-foreground shadow-md">
          {suggestions.map((airport) => (
            <li key={airport.iata_code}>
              <button
                type="button"
                className="flex w-full items-start justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-accent"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectAirport(airport)}
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium">{airport.municipality}</span>
                  <span className="block truncate text-xs text-muted-foreground">{airport.name}</span>
                </span>
                <span className="shrink-0 font-semibold">{airport.iata_code}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
