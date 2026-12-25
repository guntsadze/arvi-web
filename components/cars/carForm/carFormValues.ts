import type { Car, CarInput } from "@/services/cars/cars.service";
import type { CarFormValues } from "@/types/carForm.types";
import { joinEngine, splitEngine } from "./engineText";

const toText = (value?: string | number | null) => String(value ?? "");

// null, not undefined: the API skips what is missing, so an emptied field
// would keep its old value.
const textOrNull = (text: string) => text.trim() || null;
const numberOrNull = (text: string) => (text ? Number(text) : null);

/** Everything the form saves must be loaded here, or an edit would erase it. */
export function toFormValues(car?: Car): CarFormValues {
  const engine = splitEngine(toText(car?.engine));
  return {
    make: toText(car?.make),
    model: toText(car?.model),
    year: toText(car?.year),
    fuelType: toText(car?.fuelType),
    transmission: toText(car?.transmission),
    bodyType: toText(car?.bodyType),
    driveType: toText(car?.driveType),
    engineVolume: engine.volume,
    engineDescription: engine.description,
    horsepower: toText(car?.horsepower),
    torque: toText(car?.torque),
    mileage: toText(car?.mileage),
    color: toText(car?.color),
    paintCode: toText(car?.paintCode),
    vin: toText(car?.vin),
    licensePlate: toText(car?.licensePlate),
    nickname: toText(car?.nickname),
    characterTag: toText(car?.characterTag),
    description: toText(car?.description),
    isPublic: car?.isPublic ?? true,
  };
}

export function toCarInput(values: CarFormValues, car?: Car): CarInput {
  return {
    make: values.make,
    model: values.model,
    year: Number(values.year),
    fuelType: values.fuelType,
    transmission: values.transmission,
    bodyType: textOrNull(values.bodyType),
    driveType: textOrNull(values.driveType),
    engine: textOrNull(joinEngine(values.engineVolume, values.engineDescription)),
    horsepower: numberOrNull(values.horsepower),
    torque: numberOrNull(values.torque),
    mileage: numberOrNull(values.mileage),
    color: textOrNull(values.color),
    paintCode: textOrNull(values.paintCode),
    vin: textOrNull(values.vin),
    licensePlate: textOrNull(values.licensePlate),
    nickname: textOrNull(values.nickname),
    characterTag: textOrNull(values.characterTag),
    description: textOrNull(values.description),
    isPublic: values.isPublic,
    isProject: isProjectCar(values.characterTag, car),
  };
}

/** Older cars can be projects without a character tag; they stay so until it changes. */
function isProjectCar(characterTag: string, car?: Car) {
  const tagIsUnchanged = characterTag === toText(car?.characterTag);
  if (car && tagIsUnchanged) return car.isProject ?? false;
  return characterTag === "PROJECT_CAR";
}
