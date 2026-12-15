// src/data/officeHours.ts

// Define a type for a single day's hours for type-safety
export interface OfficeHour {
  day: string;
  hours: string;
}

// Export the office hours data as a typed array
export const officeHours: OfficeHour[] = [
  { day: "Mon", hours: "7:30AM - 2:30PM" },
  { day: "Tues", hours: "7:30AM - 2:30PM" },
  { day: "Wed", hours: "8AM - 1PM\n2:30PM - 5PM" },
  { day: "Thurs", hours: "7:30AM - 2:30PM" },
  { day: "Fri", hours: "CLOSED" },
  { day: "Sat", hours: "CLOSED" },
  { day: "Sun", hours: "CLOSED" },
];