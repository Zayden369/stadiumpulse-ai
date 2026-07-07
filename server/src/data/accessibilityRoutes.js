export const accessibilityRoutes = [
  {
    id: "gate-c-to-west-stands",
    fromId: "gate-c",
    toId: "stands-west",
    pathIds: ["gate-c", "accessibility-desk", "stands-west"],
    baseMinutes: 7,
    wheelchairFriendly: true,
    elevatorRequired: true,
    lowCrowd: true,
    notes: "Best accessible route to seating; includes support desk and operating lift."
  },
  {
    id: "gate-a-to-east-stands",
    fromId: "gate-a",
    toId: "stands-east",
    pathIds: ["gate-a", "restrooms-east", "stands-east"],
    baseMinutes: 8,
    wheelchairFriendly: true,
    elevatorRequired: true,
    lowCrowd: false,
    notes: "Accessible route with moderate crowd near East Restrooms."
  },
  {
    id: "gate-b-to-north-stands",
    fromId: "gate-b",
    toId: "stands-north",
    pathIds: ["gate-b", "food-court", "stands-north"],
    baseMinutes: 10,
    wheelchairFriendly: true,
    elevatorRequired: true,
    lowCrowd: false,
    notes: "Accessible but currently congested near Food Court."
  },
  {
    id: "gate-c-to-metro",
    fromId: "gate-c",
    toId: "metro-exit",
    pathIds: ["gate-c", "accessibility-desk", "metro-exit"],
    baseMinutes: 9,
    wheelchairFriendly: true,
    elevatorRequired: false,
    lowCrowd: true,
    notes: "Low-crowd accessible route to metro via support desk corridor."
  },
  {
    id: "food-court-to-metro",
    fromId: "food-court",
    toId: "metro-exit",
    pathIds: ["food-court", "metro-exit"],
    baseMinutes: 5,
    wheelchairFriendly: true,
    elevatorRequired: false,
    lowCrowd: false,
    notes: "Fastest route but crowded during concession peaks."
  },
  {
    id: "gate-a-to-restrooms",
    fromId: "gate-a",
    toId: "restrooms-east",
    pathIds: ["gate-a", "restrooms-east"],
    baseMinutes: 3,
    wheelchairFriendly: true,
    elevatorRequired: false,
    lowCrowd: false,
    notes: "Nearest accessible restroom from Gate A."
  },
  {
    id: "gate-c-to-restrooms",
    fromId: "gate-c",
    toId: "restrooms-west",
    pathIds: ["gate-c", "restrooms-west"],
    baseMinutes: 4,
    wheelchairFriendly: true,
    elevatorRequired: false,
    lowCrowd: true,
    notes: "Lowest crowd accessible restroom path."
  }
];
