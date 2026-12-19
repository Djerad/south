export type CarBody = "suv" | "sedan" | "hatch" | "truck";
export type CarColour = "white" | "blue" | "black" | "red" | "grey" | "orange" | "green" | "silver";
export type Fuel = "diesel" | "petrol" | "hybrid" | "lpg" | "electric";
export type Transmission = "automatic" | "manual";
export type Drive = "2WD" | "4WD";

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
  /** the name buyers outside Korea search for, e.g. Avante -> Elantra */
  exportName?: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  engine: string;
  steering: "Left" | "Right";
  price: number;
  fuel: Fuel;
  mileageKm: number;
  transmission: Transmission;
  drive: Drive;
  seats: number;
  options: string[];
  sellerId: string;
  city: string;
  body: CarBody;
  colour: CarColour;
  /** real photo paths under /public/images/cars, most listings have just one */
  photos: string[];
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
    trim: "Premium",
    engine: "2.0",
    steering: "Left",
    price: 14500,
    fuel: "diesel",
    mileageKm: 48000,
    transmission: "automatic",
    drive: "4WD",
    seats: 5,
    options: ["Navigation", "Rear camera", "Heated seats"],
    sellerId: "demo-motors",
    city: "Incheon",
    body: "suv",
    colour: "grey",
    photos: ["/images/cars/hyundai-tucson-2021-grey-1.jpg"],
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
    id: "car-tucson-2",
    kind: "car",
    category: "cars",
    itemCode: "ST-1011",
    title: "2023 Hyundai Tucson 1.6T",
    year: 2023,
    make: "Hyundai",
    model: "Tucson",
    trim: "Calligraphy",
    engine: "1.6T",
    steering: "Left",
    price: 18900,
    fuel: "petrol",
    mileageKm: 16200,
    transmission: "automatic",
    drive: "4WD",
    seats: 5,
    options: ["Sunroof", "Navigation", "Rear camera", "Leather seats", "Ventilated seats"],
    sellerId: "demo-motors",
    city: "Incheon",
    body: "suv",
    colour: "white",
    photos: ["/images/cars/hyundai-tucson-2023-white-1.jpg"],
    photoCount: 20,
    verified: true,
    status: "Available",
    description:
      "2023 Hyundai Tucson 1.6 turbo, automatic, top Calligraphy trim. Showroom condition, one owner.",
    condition: {
      accident: "None reported",
      floodDamage: "No",
      taxiOrRentalUse: "No",
      odometer: "Matches the records",
      knownFaults: "None",
      inspectionOffset: -2,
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
    trim: "Premium",
    engine: "2.0",
    steering: "Left",
    price: 12900,
    fuel: "diesel",
    mileageKm: 61000,
    transmission: "automatic",
    drive: "2WD",
    seats: 5,
    options: ["Rear camera", "Alloy wheels"],
    sellerId: "demo-motors",
    city: "Incheon",
    body: "suv",
    colour: "silver",
    photos: ["/images/cars/kia-sportage-2020-silver-1.jpg"],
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
    id: "car-sportage-2",
    kind: "car",
    category: "cars",
    itemCode: "ST-1012",
    title: "2023 Kia Sportage 1.6T",
    year: 2023,
    make: "Kia",
    model: "Sportage",
    trim: "GT-Line",
    engine: "1.6T",
    steering: "Left",
    price: 17600,
    fuel: "petrol",
    mileageKm: 11400,
    transmission: "automatic",
    drive: "4WD",
    seats: 5,
    options: ["Sunroof", "Navigation", "Rear camera", "Leather seats"],
    sellerId: "demo-motors",
    city: "Incheon",
    body: "suv",
    colour: "white",
    photos: ["/images/cars/kia-sportage-2023-white-1.jpg"],
    photoCount: 22,
    verified: true,
    status: "Available",
    description: "2023 Kia Sportage 1.6 turbo GT-Line, automatic. Near new, full options.",
    condition: {
      accident: "None reported",
      floodDamage: "No",
      taxiOrRentalUse: "No",
      odometer: "Matches the records",
      knownFaults: "None",
      inspectionOffset: -1,
    },
  },
  {
    id: "car-grandeur",
    kind: "car",
    category: "cars",
    itemCode: "ST-1003",
    title: "2019 Hyundai Grandeur 2.4",
    exportName: "Azera",
    year: 2019,
    make: "Hyundai",
    model: "Grandeur",
    trim: "Premium",
    engine: "2.4",
    steering: "Left",
    price: 11200,
    fuel: "petrol",
    mileageKm: 72000,
    transmission: "automatic",
    drive: "2WD",
    seats: 5,
    options: ["Leather seats", "Navigation", "Sunroof"],
    sellerId: "demo-motors",
    city: "Incheon",
    body: "sedan",
    colour: "black",
    photos: ["/images/cars/hyundai-grandeur-2019-black-1.jpg"],
    photoCount: 18,
    verified: true,
    status: "Available",
    description: "2019 Hyundai Grandeur 2.4 petrol, automatic. Full options, leather interior, well kept.",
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
    exportName: "Picanto",
    year: 2022,
    make: "Kia",
    model: "Morning",
    trim: "GT-Line",
    engine: "1.0",
    steering: "Left",
    price: 7400,
    fuel: "petrol",
    mileageKm: 29000,
    transmission: "automatic",
    drive: "2WD",
    seats: 5,
    options: ["Rear camera", "Alloy wheels"],
    sellerId: "seoul-auto-demo",
    city: "Seoul",
    body: "hatch",
    colour: "grey",
    photos: ["/images/cars/kia-morning-2022-grey-1.jpg"],
    photoCount: 16,
    verified: true,
    status: "Available",
    description: "2022 Kia Morning 1.0 petrol, automatic. Low mileage city car, economical to ship and to run.",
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
    trim: "Standard",
    engine: "2.5",
    steering: "Left",
    price: 8900,
    fuel: "diesel",
    mileageKm: 95000,
    transmission: "manual",
    drive: "2WD",
    seats: 3,
    options: [],
    sellerId: "seoul-auto-demo",
    city: "Seoul",
    body: "truck",
    colour: "white",
    photos: ["/images/cars/hyundai-porter2-2018-white-1.jpg"],
    photoCount: 14,
    verified: true,
    status: "Available",
    description: "2018 Hyundai Porter II truck, diesel, manual. Working condition, used for local delivery.",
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
    exportName: "Elantra",
    year: 2020,
    make: "Hyundai",
    model: "Avante",
    trim: "Smart",
    engine: "1.6",
    steering: "Left",
    price: 9800,
    fuel: "petrol",
    mileageKm: 55000,
    transmission: "automatic",
    drive: "2WD",
    seats: 5,
    options: ["Rear camera"],
    sellerId: "demo-motors",
    city: "Incheon",
    body: "sedan",
    colour: "white",
    photos: ["/images/cars/hyundai-avante-2021-white-1.jpg"],
    photoCount: 7,
    verified: true,
    status: "Waiting for approval",
    description: "2020 Hyundai Avante 1.6 petrol, automatic. Submitted for approval, one photo still missing.",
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
    title: "2022 Genesis GV80 2.5T",
    year: 2022,
    make: "Genesis",
    model: "GV80",
    trim: "Prestige",
    engine: "2.5T",
    steering: "Left",
    price: 12900,
    fuel: "petrol",
    mileageKm: 41000,
    transmission: "automatic",
    drive: "4WD",
    seats: 7,
    options: ["Sunroof", "Leather seats", "Navigation", "Rear camera", "Heated seats"],
    sellerId: "demo-motors",
    city: "Incheon",
    body: "suv",
    colour: "white",
    photos: ["/images/cars/genesis-gv80-2023-white-1.jpg"],
    photoCount: 19,
    verified: true,
    status: "Sold",
    description: "2022 Genesis GV80 2.5T petrol, automatic. Sold and shipped to Kenya.",
    condition: {
      accident: "None reported",
      floodDamage: "No",
      taxiOrRentalUse: "No",
      odometer: "Matches the records",
      knownFaults: "None",
      inspectionOffset: -20,
    },
  },
  {
    id: "car-k5",
    kind: "car",
    category: "cars",
    itemCode: "ST-1013",
    title: "2023 Kia K5 2.0 GT-Line",
    year: 2023,
    make: "Kia",
    model: "K5",
    trim: "GT-Line",
    engine: "2.0",
    steering: "Left",
    price: 13900,
    fuel: "petrol",
    mileageKm: 14800,
    transmission: "automatic",
    drive: "2WD",
    seats: 5,
    options: ["Sunroof", "Leather seats", "Navigation", "Rear camera"],
    sellerId: "demo-motors",
    city: "Incheon",
    body: "sedan",
    colour: "red",
    photos: ["/images/cars/kia-k5-2023-red-1.jpg"],
    photoCount: 17,
    verified: true,
    status: "Available",
    description: "2023 Kia K5 2.0 GT-Line, automatic. Striking colour, full options, near new.",
    condition: {
      accident: "None reported",
      floodDamage: "No",
      taxiOrRentalUse: "No",
      odometer: "Matches the records",
      knownFaults: "None",
      inspectionOffset: -3,
    },
  },
];

export function getCar(id: string): Car | undefined {
  return CARS.find((c) => c.id === id);
}
