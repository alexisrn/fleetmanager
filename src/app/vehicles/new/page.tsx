"use client";

import { useState } from "react";
import { validateVehiclePlate } from "@/lib/vehicles/validate-vehicle-plate";
import type { VehicleRegistrationData } from "@/types/vehicle";
import { isValidVehicleBrand } from "@/lib/vehicles/is-valid-vehicle-brand";
import { isNonEmptyString } from "@/lib/validation/is-non-empty-string";
import { validateVehicleRegistration } from "@/lib/vehicles/validate-vehicle-registration";

export default function NewVehiclePage() {
    const [plate, setPlate] = useState("");
    const [brand, setBrand] = useState("");
    const [model, setModel] = useState("");
    const [year, setYear] = useState("");
    const [color, setColor] = useState("");
    const [mileage, setMileage] = useState("");


    const isModelValid = isNonEmptyString(model);
    const isColorValid  = isNonEmptyString(color);
    const isBrandValid = isValidVehicleBrand(brand);

   const numericYear = year === "" ? null : Number(year);
   const isYearValid =
    numericYear !== null &&
   Number.isInteger(numericYear) &&
   numericYear >= 1900 &&
   numericYear <= 2028;

    const isPlateValid = validateVehiclePlate(plate);


  const numericMileage = mileage === "" ? null : Number(mileage);

  const isMileageValid =
  numericMileage !== null &&
  Number.isInteger(numericMileage) &&
  numericMileage >= 0;

const isFormValid =
  isPlateValid &&
  isBrandValid &&
  isModelValid &&
  isYearValid &&
  isColorValid &&
  isMileageValid;


  function handleRegisterVehicle() {

   if (
  !isFormValid ||
  numericYear === null ||
  numericMileage === null
) {
  return;
}
   const vehicleData: VehicleRegistrationData  = {
     plate,
    brand,
    model,
    color,
    year: numericYear,
    mileage: numericMileage,
  };

  if (!validateVehicleRegistration(vehicleData)) {
  return;
}

  console.log(vehicleData);
}

  return (
    <main className="min-h-screen bg-[#2b2746] p-6 text-white">
      <h1 className="text-2xl font-semibold">
        Cadastrar veículo
      </h1>

      <p className="mt-2 text-gray-400">
        Preencha as informações do novo veículo.
      </p>

      <div className="mt-6 flex flex-col gap-2">
  <label htmlFor="plate">Placa do veículo</label>

  <input
    id="plate"
    type="text"
    placeholder="ABC1D23"
    value={plate}
    onChange={(event) => setPlate(event.target.value.toUpperCase())}
    maxLength={7}
    className="rounded-lg border border-gray-600 bg-[#484274] p-3 text-white"
  />

 {plate.length > 0 && (
  <p className={`${isPlateValid  ? "text-green-500" : "text-red-500"}`}>{isPlateValid ? "Placa válida" : "Placa inválida"}</p>
 )}



  <label htmlFor="brand">Marca do Veiculo</label>
  <input
   id="brand"
   type="text"
   placeholder="Ex: Nissan"
   value={brand}
   onChange={(e) => setBrand(e.target.value)}
   className="rounded-lg border border-gray-600 bg-[#484274] p-3 text-white" />

    <label htmlFor="model">Modelo do Veiculo</label>
  <input
   id="model"
   type="text"
   placeholder="Ex: Versa"
   value={model}
   onChange={(e) => setModel(e.target.value)}
   className="rounded-lg border border-gray-600 bg-[#484274] p-3 text-white" />

    <label htmlFor="year">Ano do veiculo</label>
  <input
   id="year"
   type="number"
   placeholder="Ex 2027"
   value={year}
   onChange={(e) => setYear(e.target.value)}
   className="rounded-lg border border-gray-600 bg-[#484274] p-3 text-white" />

<label htmlFor="color">Cor do Veiculo</label>
<input
id="color"
type="text"
placeholder="Ex: Prata"
value={color}
onChange={(e) => setColor(e.target.value)}
className="rounded-lg border border-gray-600 bg-[#484274] p-3 text-white"
/>

<label htmlFor="mileage">KM do Veiculo</label>
<input
id="mileage"
type="number"
placeholder="Ex: 45000"
value={mileage}
onChange={(e) => setMileage(e.target.value)}
className="rounded-lg border border-gray-600 bg-[#484274] p-3 text-white"
/>

<button
  type="button"
  disabled={!isFormValid}
  className="mt-6 rounded-lg bg-violet-600 px-6 py-3 text-white disabled:cursor-not-allowed disabled:opacity-50"
  onClick={handleRegisterVehicle}
>
  Cadastrar veículo
</button>

</div>
<p className="text-sm text-gray-400"> Placa digitada: {plate} </p>
<p className="text-sm text-gray-400">Marca digitada:{brand} </p>
<p className="text-sm text-gray-400">Modelo digitado:{model} </p>
<p>
  Ano: {isYearValid ? "Válido" : "Inválido"}
</p>

{mileage.length > 0 && (
  <p className={`${isMileageValid  ? "text-green-500" : "text-red-500"}`}>
    KM: {isMileageValid ? "Quilometragem Válida" : "Quilometragem Inválida"}
    </p>
)}
    </main>
  );
}