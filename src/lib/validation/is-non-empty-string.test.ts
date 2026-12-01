import { describe, expect, it } from "vitest";
import { isNonEmptyString } from "./is-non-empty-string";

describe("isNonEmptyString", () => {
  it("deve aceitar um texto válido", () => {
    expect(isNonEmptyString("Toyota")).toBe(true);
  });

  it("não deve aceitar valores numéricos", () => {
    expect(isNonEmptyString(123)).toBe(false);
  });
});