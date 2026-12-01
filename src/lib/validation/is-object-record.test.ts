import { describe, expect, it } from "vitest";
import { isObjectRecord } from "./is-object-record";

describe("isObjectRecord", () => {
  it("deve aceitar um objeto válido", () => {
    expect(isObjectRecord({ brand: "Toyota" })).toBe(true);
  });

    it("não deve aceitar null", () => {
    expect(isObjectRecord(null)).toBe(false);
  });

  it("não deve aceitar array vazio", () => {
    expect(isObjectRecord([])).toBe(false);
  });

});