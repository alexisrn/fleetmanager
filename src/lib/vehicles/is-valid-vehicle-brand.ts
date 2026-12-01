import { isNonEmptyString } from "../validation/is-non-empty-string";


export function isValidVehicleBrand(value: unknown): boolean {
  return isNonEmptyString(value);
}