export function validateVehiclePlate(plate: string): boolean {
  const plateRegex = /^[A-Z]{3}([0-9]{4}|[0-9][A-Z][0-9]{2})$/;

  return plateRegex.test(plate);
}