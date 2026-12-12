import * as React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Bookmark, ArrowRight, Info, Check } from "lucide-react";

export interface FlightLeg {
  departureTime: string;
  departureAirport: string;
  arrivalTime: string;
  arrivalDayOffset?: string;
  arrivalAirport: string;
  duration: string;
  stops: number;
  stopAirports?: string[];
}

export interface FlightResultCardProps {
  airline: string;
  airlineCode: string;
  outbound: FlightLeg;
  inbound?: FlightLeg;
  cabinLabel?: string;
  priceFormatted: string;
  budgetDeltaLabel?: string;
  emissionsLabel?: string;
  emissionsTooltip?: string;
  onSelect?: () => void;
  onToggleSave?: (saved: boolean) => void;
}

function AirlineMonogram({ code, name }: { code: string; name: string }) {
  return (
    <div
      title={name}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-xs font-semibold tracking-tight text-neutral-900"
    >
      {code}
    </div>
  );
}

function LegRow({
  leg,
  airline,
  airlineCode,
}: {
  leg: FlightLeg;
  airline: string;
  airlineCode: string;
}) {
  const stopText =
    leg.stops === 0
      ? "Direct"
      : `${leg.stops} stop${leg.stops > 1 ? "s" : ""}${
          leg.stopAirports?.length ? ` · ${leg.stopAirports.join(", ")}` : ""
        }`;

  return (
    <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 sm:gap-8">
      {/* Departure */}
      <div className="flex items-center gap-3.5">
        <AirlineMonogram code={airlineCode} name={airline} />
        <div>
          <div className="text-lg font-semibold tracking-tight text-neutral-950 tabular-nums sm:text-xl">
            {leg.departureTime}
          </div>
          <div className="text-xs font-medium text-neutral-500">
            {leg.departureAirport}
          </div>
        </div>
      </div>

      {/* Center Timeline */}
      <div className="flex flex-col items-center px-2">
        <span className="mb-1.5 text-xs font-medium text-neutral-500 tabular-nums">
          {leg.duration}
        </span>

        <div className="relative flex w-full items-center">
          <div className="h-px w-full bg-neutral-200" />
          {leg.stops > 0 && (
            <span className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border-2 border-neutral-900 bg-white" />
          )}
        </div>

        <span
          className={`mt-1.5 text-xs font-medium ${
            leg.stops === 0 ? "text-emerald-700" : "text-neutral-600"
          }`}
        >
          {stopText}
        </span>
      </div>

      {/* Arrival */}
      <div className="text-right">
        <div className="text-lg font-semibold tracking-tight text-neutral-950 tabular-nums sm:text-xl">
          {leg.arrivalTime}
          {leg.arrivalDayOffset && (
            <sup className="ml-0.5 text-[11px] font-medium text-neutral-500">
              {leg.arrivalDayOffset}
            </sup>
          )}
        </div>
        <div className="text-xs font-medium text-neutral-500">
          {leg.arrivalAirport}
        </div>
      </div>
    </div>
  );
}

export function FlightResultCard({
  airline,
  airlineCode,
  outbound,
  inbound,
  cabinLabel = "Economy · Round trip",
  priceFormatted,
  budgetDeltaLabel,
  emissionsLabel = "Average CO₂e",
  emissionsTooltip = "Estimated emissions for this route compared to similar flights.",
  onSelect,
  onToggleSave,
}: FlightResultCardProps) {
  const [saved, setSaved] = React.useState(false);

  const handleSave = () => {
    const next = !saved;
    setSaved(next);
    onToggleSave?.(next);
  };

  return (
    <Card className="flex w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-none transition-colors hover:border-neutral-300 md:flex-row">
      {/* Left: Itinerary Details */}
      <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-tight text-neutral-900">
            {airline}
          </span>
          <span className="text-xs text-neutral-500">{cabinLabel}</span>
        </div>

        <div className="space-y-5">
          <LegRow leg={outbound} airline={airline} airlineCode={airlineCode} />
          {inbound && (
            <LegRow leg={inbound} airline={airline} airlineCode={airlineCode} />
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <TooltipProvider delay={150}>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Badge
                    variant="secondary"
                    className="cursor-default rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-normal text-neutral-600 hover:bg-neutral-100"
                  />
                }
              >
                <span>{emissionsLabel}</span>
                <Info className="ml-1.5 h-3.5 w-3.5 text-neutral-400" />
              </TooltipTrigger>
              <TooltipContent side="bottom" className="text-xs">
                {emissionsTooltip}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {budgetDeltaLabel && (
            <Badge
              variant="secondary"
              className="rounded-full border border-emerald-200 bg-emerald-50/70 px-3 py-1 text-xs font-medium text-emerald-800"
            >
              <Check className="mr-1 h-3 w-3" />
              {budgetDeltaLabel}
            </Badge>
          )}
        </div>
      </div>

      {/* Responsive Divider */}
      <Separator orientation="horizontal" className="bg-neutral-200 md:hidden" />
      <Separator
        orientation="vertical"
        className="hidden h-auto bg-neutral-200 md:block"
      />

      {/* Right: FareCap Price & Action */}
      <div className="flex w-full flex-col justify-between p-5 sm:p-6 md:w-64">
        <div className="flex items-center justify-between md:justify-end">
          <span className="text-xs text-neutral-500 md:hidden">Total fare</span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handleSave}
            aria-label={saved ? "Remove saved flight" : "Save flight"}
            aria-pressed={saved}
            className="h-9 w-9 rounded-full border-neutral-200 text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
          >
            <Bookmark
              className={`h-4 w-4 ${
                saved ? "fill-neutral-950 text-neutral-950" : ""
              }`}
            />
          </Button>
        </div>

        <div className="mt-5 space-y-3.5 md:mt-0">
          <div>
            <div className="text-xs font-medium text-neutral-500">
              Total per traveller
            </div>
            <div className="text-2xl font-bold tracking-tight text-neutral-950 tabular-nums">
              {priceFormatted}
            </div>
          </div>

          <Button
            type="button"
            onClick={onSelect}
            className="h-11 w-full rounded-full bg-neutral-950 text-sm font-medium text-white hover:bg-neutral-800"
          >
            <span>Select flight</span>
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}