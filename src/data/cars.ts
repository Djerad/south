export type CarBody = "suv" | "sedan" | "hatch" | "truck";
export type CarColour = "white" | "blue" | "black" | "red" | "grey" | "orange" | "green" | "silver";
export type Fuel = "diesel" | "petrol";
export type Transmission = "automatic" | "manual";

export type ListingStatus =
  | "Draft"
  | "Available"
  | "Waiting for approval"
  | "Reserved"
  | "Sold"
  | "Rejected";

export interface CarCondition {
  accident: string;
  floodDamage: string;
  taxiOrRentalUse: string;
  odometer: string;
  knownFaults: string;
  inspectionOffset?: number;
}

export interface Car {
  id: string;
  kind: "car";
  category: "cars";
  itemCode: string;
  title: string;
  year: number;
  make: string;
  model: string;
  engine: string;
  steering: "Left" | "Right";
  price: number;
  fuel: Fuel;
  mileageKm: number;
  transmission: Transmission;
  sellerId: string;
  body: CarBody;
  colour: CarColour;
  photoCount: number;
  verified: boolean;
  status: ListingStatus;
  description: string;
  condition: CarCondition;
  /** set while a listing is waiting for approval and a photo is missing */
  missingPhoto?: string;
  /** set once an admin rejects the listing */
  rejectionReason?: string;
  submittedAgo?: string;
}

export const CARS: Car[] = [
  {
    id: "car-tucson",
    kind: "car",
    category: "cars",
    itemCode: "ST-1001",
    title: "2021 Hyundai Tucson 2.0",
    year: 2021,
    make: "Hyundai",
    model: "Tucson",
    engine: "2.0",
    steering: "Left",
    price: 14500,
    fuel: "diesel",
    mileageKm: 48000,
    transmission: "automatic",
    sellerId: "demo-motors",
    body: "suv",
    colour: "white",
    photoCount: 24,
    verified: true,
    status: "Available",
    description:
      "Well maintained 2021 Hyundai Tucson 2.0 diesel, automatic. Single owner, full service history, ready for export.",
    condition: {
      accident: "None reported",
      floodDamage: "No",
      taxiOrRentalUse: "No",
      odometer: "Matches the records",
      knownFaults: "Scratch, rear door",
      inspectionOffset: -4,
    },
  },
  {
    id: "car-sportage",
    kind: "car",
    category: "cars",
    itemCode: "ST-1002",
    title: "2020 Kia Sportage 2.0",
    year: 2020,
    make: "Kia",
    model: "Sportage",
    engine: "2.0",
    steering: "Left",
    price: 12900,
    fuel: "diesel",
    mileageKm: 61000,
    transmission: "automatic",
    sellerId: "demo-motors",
    body: "suv",
    colour: "blue",
    photoCount: 21,
    verified: true,
    status: "Available",
    description:
      "2020 Kia Sportage 2.0 diesel, automatic. Clean body, no accident history, inspected before listing.",
    condition: {
      accident: "None reported",
      floodDamage: "No",
      taxiOrRentalUse: "No",
      odometer: "Matches the records",
      knownFaults: "None",
      inspectionOffset: -6,
    },
  },
  {
    id: "car-grandeur",
    kind: "car",
    category: "cars",
    itemCode: "ST-1003",
    title: "2019 Hyundai Grandeur 2.4",
    year: 2019,
    make: "Hyundai",
    model: "Grandeur",
    engine: "2.4",
    steering: "Left",
    price: 11200,
    fuel: "petrol",
    mileageKm: 72000,
    transmission: "automatic",
    sellerId: "demo-motors",
    body: "sedan",
    colour: "black",
    photoCount: 18,
    verified: true,
    status: "Available",
    description:
      "2019 Hyundai Grandeur 2.4 petrol, automatic. Full options, leather interior, well kept.",
    condition: {
      accident: "None reported",
      floodDamage: "No",
      taxiOrRentalUse: "No",
      odometer: "Matches the records",
      knownFaults: "None",
      inspectionOffset: -9,
    },
  },
  {
    id: "car-morning",
    kind: "car",
    category: "cars",
    itemCode: "ST-1004",
    title: "2022 Kia Morning 1.0",
    year: 2022,
    make: "Kia",
    model: "Morning",
    engine: "1.0",
    steering: "Left",
    price: 7400,
    fuel: "petrol",
    mileageKm: 29000,
    transmission: "automatic",
    sellerId: "seoul-auto-demo",
    body: "hatch",
    colour: "red",
    photoCount: 16,
    verified: true,
    status: "Available",
    description:
      "2022 Kia Morning 1.0 petrol, automatic. Low mileage city car, economical to ship and to run.",
    condition: {
      accident: "None reported",
      floodDamage: "No",
      taxiOrRentalUse: "No",
      odometer: "Matches the records",
      knownFaults: "None",
      inspectionOffset: -3,
    },
  },
  {
    id: "car-porter",
    kind: "car",
    category: "cars",
    itemCode: "ST-1005",
    title: "2018 Hyundai Porter II truck",
    year: 2018,
    make: "Hyundai",
    model: "Porter II",
    engine: "2.5",
    steering: "Left",
    price: 8900,
    fuel: "diesel",
    mileageKm: 95000,
    transmission: "manual",
    sellerId: "seoul-auto-demo",
    body: "truck",
    colour: "grey",
    photoCount: 14,
    verified: true,
    status: "Available",
    description:
      "2018 Hyundai Porter II truck, diesel, manual. Working condition, used for local delivery.",
    condition: {
      accident: "None reported",
      floodDamage: "No",
      taxiOrRentalUse: "Yes",
      odometer: "Matches the records",
      knownFaults: "Worn tray bed",
      inspectionOffset: -12,
    },
  },
  {
    id: "car-avante",
    kind: "car",
    category: "cars",
    itemCode: "ST-1006",
    title: "2020 Hyundai Avante 1.6",
    year: 2020,
    make: "Hyundai",
    model: "Avante",
    engine: "1.6",
    steering: "Left",
    price: 9800,
    fuel: "petrol",
    mileageKm: 55000,
    transmission: "automatic",
    sellerId: "demo-motors",
    body: "sedan",
    colour: "silver",
    photoCount: 7,
    verified: true,
    status: "Waiting for approval",
    description:
      "2020 Hyundai Avante 1.6 petrol, automatic. Submitted for approval, one photo still missing.",
    condition: {
      accident: "None reported",
      floodDamage: "No",
      taxiOrRentalUse: "No",
      odometer: "Matches the records",
      knownFaults: "Mark on the rear door",
    },
    missingPhoto: "Dashboard, mileage",
    submittedAgo: "Sent 35 minutes ago",
  },
  {
    id: "car-sorento",
    kind: "car",
    category: "cars",
    itemCode: "ST-1000",
    title: "2019 Kia Sorento 2.2",
    year: 2019,
    make: "Kia",
    model: "Sorento",
    engine: "2.2",
    steering: "Left",
    price: 12900,
    fuel: "diesel",
    mileageKm: 68000,
    transmission: "automatic",
    sellerId: "demo-motors",
    body: "suv",
    colour: "green",
    photoCount: 19,
    verified: true,
    status: "Sold",
    description: "2019 Kia Sorento 2.2 diesel, automatic. Sold and shipped to Kenya.",
    condition: {
      accident: "None reported",
      floodDamage: "No",
      taxiOrRentalUse: "No",
      odometer: "Matches the records",
      knownFaults: "None",
      inspectionOffset: -20,
    },
  },
];

export function getCar(id: string): Car | undefined {
  return CARS.find((c) => c.id === id);
}
