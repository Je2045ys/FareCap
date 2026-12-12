export const mockFlightDeals = [
  {
    id: "deal-1",
    airline: "Air France",
    airlineCode: "AF",
    outbound: {
      departureTime: "7:45 PM",
      departureAirport: "Toronto (YYZ)",
      arrivalTime: "8:55 AM",
      arrivalDayOffset: "+1",
      arrivalAirport: "Paris (CDG)",
      duration: "7h 10m",
      stops: 0,
    },
    inbound: {
      departureTime: "1:10 PM",
      departureAirport: "Paris (CDG)",
      arrivalTime: "3:35 PM",
      arrivalAirport: "Toronto (YYZ)",
      duration: "8h 25m",
      stops: 0,
    },
    cabinLabel: "Economy · Round trip",
    emissionsLabel: "Average CO₂e",
    budgetDeltaLabel: "$158 under budget",
    priceFormatted: "C$842",
  },
]
