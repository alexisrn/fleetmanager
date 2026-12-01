
import { validateVehiclePlate } from "../vehicles/validate-vehicle-plate";
import { isValidVehicleBrand } from "../vehicles/is-valid-vehicle-brand";
import { isNonEmptyString } from "../validation/is-non-empty-string";
import { isObjectRecord } from "../validation/is-object-record";


export function validateVehicleRegistration(
  data: unknown
): boolean {
  if (
    !isObjectRecord(data) ||
    typeof data.plate !== "string" ||
    !validateVehiclePlate(data.plate) ||
    !isValidVehicleBrand(data.brand) ||
    !isNonEmptyString(data.model)  ||
    !isNonEmptyString(data.color) ||
    typeof data.year !== "number" ||
    !Number.isInteger(data.year)  ||
    data.year < 1900 || data.year > 2027 ||
    typeof data.mileage !== "number" ||
    !Number.isInteger(data.mileage) ||
    data.mileage < 0
  ) {
    return false;
  }

  return true;
}