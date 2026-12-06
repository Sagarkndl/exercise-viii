import { sum } from "../src/math/statisticsUtils.js";

describe("sum", () => {
    test.each([
        [[1, 2, 3], 6],
        [[5], 5],
        [[0], 0],
        [[0, 0, 0], 0],
        [[-1, -2, -3], -6],
        [[-5, 5], 0],
        [[2.5, 3.5], 6],
        [[1000, 2000, 3000], 6000],
        [[19.99, 10.50, 5.25], 35.74],
        [[], 0]
    ])("sum(%p) returns %p", (values, expected) => {
        expect(sum(values)).toBeCloseTo(expected, 10);
    });
});