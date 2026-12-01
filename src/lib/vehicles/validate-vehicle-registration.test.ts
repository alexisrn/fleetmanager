import { describe, expect, it } from "vitest";
import { validateVehicleRegistration } from "./validate-vehicle-registration";

describe("validateVehicleRegistration", () => {
  it("deve aceitar um cadastro válido", () => {
    const vehicleData = {
      plate: "ABC1D23",
      brand: "Toyota",
      model: "Corolla",
      color: "Prata",
      year: 2024,
      mileage: 35000,
    };
    expect(validateVehicleRegistration(vehicleData)).toBe(true);
  });

 it("não deve aceitar quilometragem negativa", () => {
  const vehicleData = {
    plate: "ABC1F23",
    brand: "Toyota",
    model: "Etios",
    color: "Prata",
    year: 2024,
    mileage: -35000,
  };
  expect(validateVehicleRegistration(vehicleData)).toBe(false);
});

it("deve aceitar veículo com quilometragem zero", () => {
  const vehicleData = {
    plate: "ABC1D23",
    brand: "Toyota",
    model: "Corolla",
    color: "Prata",
    year: 2024,
    mileage: 0,
  };

  expect(validateVehicleRegistration(vehicleData)).toBe(true);
});

    it("deve aceitar veículo fabricado em 1900", () => {
   const vehicleData = {
    plate: "ABC1D23",
    brand: "Toyota",
    model: "Corolla",
    color: "Prata",
    year: 1900,
    mileage: 1500,
  };
  expect(validateVehicleRegistration(vehicleData)).toBe(true)
    });

    it("deve aceitar veículo fabricado em 2027", () => {
    const vehicleData = {
    plate: "ABC1D23",
    brand: "Toyota",
    model: "Corolla",
    color: "Prata",
    year: 2027,
    mileage: 100,
  };
  expect(validateVehicleRegistration(vehicleData)).toBe(true)
});

it("não deve aceitar veículo com ano superior a 2027", () => {
  const vehicleData = {
    plate: "ABC1D23",
    brand: "Toyota",
    model: "Corolla",
    color: "Prata",
    year: 2028,
    mileage: 100,
  };
  expect(validateVehicleRegistration(vehicleData)).toBe(false)
});

it("não deve aceitar veículo com ano inferior a 1900", () => {
  const vehicleData = {
    plate: "ABC1D23",
    brand: "Toyota",
    model: "Corolla",
    color: "Prata",
    year: 1899,
    mileage: 100,
  };
  expect(validateVehicleRegistration(vehicleData)).toBe(false)
});

it("não deve aceitar cadastro sem marca", () => {
  const vehicleData = {
    plate: "ABC1D23",
    model: "Corolla",
    color: "Prata",
    year: 1999,
    mileage: 100,
  };
  expect(validateVehicleRegistration(vehicleData)).toBe(false)
});

it("não deve aceitar cadastro com placa inválida", () => {
  const vehicleData = {
    plate: "AAAAAAA",
    brand: "Toyota",
    model: "Corolla",
    color: "Prata",
    year: 2024,
    mileage: 15000,
  };
   expect(validateVehicleRegistration(vehicleData)).toBe(false)
});

it("não deve aceitar marca contendo apenas espaços", () => {
   const vehicleData = {
    plate: "ABC1D23",
    brand: "   ",
    model: "Corolla",
    color: "Prata",
    year: 2024,
    mileage: 15000,
  };
  expect(validateVehicleRegistration(vehicleData)).toBe(false)
});

it("não deve aceitar cadastro nulo", () => {
  expect(validateVehicleRegistration(null)).toBe(false)
});

it("não deve aceitar um array como cadastro", () => {
  expect(validateVehicleRegistration([])).toBe(false)
});
});