import { isEmail } from "../src/validation/emailValidationUtils.js";

describe("isEmail", () => {
    test("returns false for an email without a domain", () => {
        expect(isEmail("customer@")).toBe(false);
    });

    test("returns true for a valid email address", () => {
        expect(isEmail("customer@example.com")).toBe(true);
    });

    test("rejects an empty string", () => {
        expect(isEmail("")).toBe(false);
    });

    test("rejects an email without an @ symbol", () => {
        expect(isEmail("customerexample.com")).toBe(false);
    });

    test("rejects an email without a username", () => {
        expect(isEmail("@example.com")).toBe(false);
    });

    test("rejects an email without a domain extension", () => {
        expect(isEmail("customer@example")).toBe(false);
    });

    test("rejects an email containing spaces", () => {
        expect(isEmail("customer name@example.com")).toBe(false);
    });

    test("rejects an email containing multiple @ symbols", () => {
        expect(isEmail("customer@@example.com")).toBe(false);
    });

    test("accepts an email containing numbers", () => {
        expect(isEmail("customer123@example.com")).toBe(true);
    });

    test("accepts an email containing a subdomain", () => {
        expect(isEmail("customer@mail.example.com")).toBe(true);
    });
});