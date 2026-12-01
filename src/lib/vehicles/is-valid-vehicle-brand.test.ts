import { describe, expect, it } from "vitest";
import { isValidVehicleBrand } from "./is-valid-vehicle-brand";

describe("isValidVehicleBrand", () => {
  it("deve aceitar uma marca válida", () => {
    expect(isValidVehicleBrand("Nissan")).toBe(true);
  });

  it("não deve aceitar campo vazio", () => {
    expect(isValidVehicleBrand("")).toBe(false);
  });

  it("não deve aceitar uma marca apenas com espaços", () => {
    expect(isValidVehicleBrand("   ")).toBe(false);
  });
});