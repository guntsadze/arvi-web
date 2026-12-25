/** The car form while the user fills it in. Inputs give text, so numbers are text too. */
export interface CarFormValues {
  make: string;
  model: string;
  year: string;
  fuelType: string;
  transmission: string;
  bodyType: string;
  driveType: string;
  engineVolume: string;
  engineDescription: string;
  horsepower: string;
  torque: string;
  mileage: string;
  color: string;
  paintCode: string;
  vin: string;
  licensePlate: string;
  nickname: string;
  characterTag: string;
  description: string;
  isPublic: boolean;
}
