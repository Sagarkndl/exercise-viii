import {
    isInteger,
    inRange,
    isFiniteNumber
} from "../src/validation/numberValidationUtils.js";

describe("isInteger", () => {
    test.each([
        [5, true],
        [-5, true],
        [0, true],
        [5.0, true],
        [5.5, false],
        ["5", false],
        [NaN, false],
        [Infinity, false],
        [null, false],
        [undefined, false]
    ])("isInteger(%p) returns %p", (value, expected) => {
        expect(isInteger(value)).toBe(expected);
    });
});

describe("inRange", () => {
    test.each([
        [5, 1, 10, true],
        [1, 1, 10, true],
        [10, 1, 10, true],
        [0, 1, 10, false],
        [11, 1, 10, false],
        [-5, -10, 0, true],
        [2.5, 1, 5, true],
        [5, 5, 5, true],
        [5, 10, 1, false],
        [NaN, 1, 10, false]
    ])("inRange(%p, %p, %p) returns %p",
        (value, min, max, expected) => {
            expect(inRange(value, min, max)).toBe(expected);
        }
    );
});

describe("isFiniteNumber", () => {
    test.each([
        [10, true],
        [-10, true],
        [0, true],
        [2.5, true],
        [Infinity, false],
        [-Infinity, false],
        [NaN, false],
        ["10", false],
        [null, false],
        [undefined, false]
    ])("isFiniteNumber(%p) returns %p", (value, expected) => {
        expect(isFiniteNumber(value)).toBe(expected);
    });
});