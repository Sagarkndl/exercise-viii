import { roundTo } from "../src/math/roundingUtils.js";

describe("roundTo", () => {
    test.each([
        [3.14159, 2, 3.14],
        [3.146, 2, 3.15],
        [10.4, 0, 10],
        [10.6, 0, 11],
        [0, 2, 0],
        [-3.14159, 2, -3.14],
        [5, 2, 5],
        [1.23456, 3, 1.235],
        [19.999, 2, 20],
        [1.005, 2, 1.01]
    ])("roundTo(%p, %p) returns %p",
        (value, decimals, expected) => {
            expect(roundTo(value, decimals)).toBe(expected);
        }
    );
});