import { describe, expect, it } from "vitest";
import { validateVehiclePlate } from "./validate-vehicle-plate";

describe("validateVehiclePlate", () => {
  it("should accept a valid Mercosul plate", () => {
    const result = validateVehiclePlate("ABC1D23");

    expect(result).toBe(true);
  });
   it("should accept a valid Brazilian old-format plate", () => {
    const result = validateVehiclePlate("ABC1234");

    expect(result).toBe(true);
  });

  it("should reject an invalid plate", () => {
  const result = validateVehiclePlate("AAAAAAA");

  expect(result).toBe(false)
});

    it("should reject an incomplete plate", () => {
    const result = validateVehiclePlate("ABC1D2");

  expect(result).toBe(false)
});

});
