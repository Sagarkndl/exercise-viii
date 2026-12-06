import {
    multiply,
    subtract
} from "../src/math/basicMathUtils.js";

describe("multiply", () => {
    test.each([
        [5, 3, 15],
        [0, 5, 0],
        [5, 0, 0],
        [-5, 3, -15],
        [-5, -3, 15],
        [2.5, 4, 10],
        [1, 8, 8],
        [1000, 1000, 1000000],
        [0.1, 0.2, 0.02],
        [19.99, 3, 59.97]
    ])("multiply(%p, %p) returns %p", (a, b, expected) => {
        expect(multiply(a, b)).toBeCloseTo(expected, 10);
    });
});

describe("subtract", () => {
    test.each([
        [10, 3, 7],
        [5, 5, 0],
        [3, 10, -7],
        [10, 0, 10],
        [0, 5, -5],
        [-5, 3, -8],
        [-5, -3, -2],
        [10.5, 2.5, 8],
        [100, 25, 75],
        [19.99, 5.50, 14.49]
    ])("subtract(%p, %p) returns %p", (a, b, expected) => {
        expect(subtract(a, b)).toBeCloseTo(expected, 10);
    });
});