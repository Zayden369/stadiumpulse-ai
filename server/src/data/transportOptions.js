export const transportOptions = [
  {
    id: "metro-green-line",
    name: "Metro Green Line",
    type: "metro",
    accessPoint: "Metro Exit",
    status: "Open",
    crowdPercentage: 73,
    nextDepartureMinutes: 6,
    accessible: true,
    emissionsScore: 98,
    notes: "Elevator is operating. Post-match crowd controls may slow access."
  },
  {
    id: "bus-loop-west",
    name: "West Bus Pickup",
    type: "bus",
    accessPoint: "Bus Pickup",
    status: "Open",
    crowdPercentage: 46,
    nextDepartureMinutes: 9,
    accessible: true,
    emissionsScore: 91,
    notes: "Lower crowd than metro and has accessible boarding support."
  },
  {
    id: "parking-p1",
    name: "Parking P1",
    type: "parking",
    accessPoint: "Parking P1",
    status: "Limited",
    crowdPercentage: 69,
    availableSpaces: 128,
    accessible: true,
    emissionsScore: 34,
    notes: "Exit queue is building. Use only if you already parked here."
  },
  {
    id: "rideshare-east",
    name: "East Ride-share Zone",
    type: "rideshare",
    accessPoint: "Ride-share Zone",
    status: "Open",
    crowdPercentage: 63,
    nextDepartureMinutes: 12,
    accessible: true,
    emissionsScore: 48,
    notes: "Best for small groups needing curbside pickup."
  },
  {
    id: "walking-north",
    name: "North Walking Exit",
    type: "walking",
    accessPoint: "Emergency Exit 3",
    status: "Staff controlled",
    crowdPercentage: 71,
    nextDepartureMinutes: 0,
    accessible: false,
    emissionsScore: 100,
    notes: "Use only if staff opens this walking flow after the match."
  }
];
