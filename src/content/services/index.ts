import { bikeTransportation } from "./bike-transportation";
import { carTransportation } from "./car-transportation";
import { householdShifting } from "./household-shifting";
import { officeShifting } from "./office-shifting";
import { packingMoving } from "./packing-moving";
import { petMoving } from "./pet-moving";
import type { ServiceContent } from "./types";
import { warehousing } from "./warehousing";

/** Every service page that has been written. A page exists as soon as it is listed here. */
export const SERVICE_PAGES: ServiceContent[] = [
  householdShifting,
  officeShifting,
  packingMoving,
  carTransportation,
  bikeTransportation,
  warehousing,
  petMoving,
];
