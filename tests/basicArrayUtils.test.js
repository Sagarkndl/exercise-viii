import { isEmpty } from "../src/arrays/basicArrayUtils.js";

describe("isEmpty", () => {
    test.each([
        [[], true],
        [[1], false],
        [[1, 2, 3], false],
        [["product"], false],
        [[0], false],
        [[null], false],
        [[undefined], false],
        [[false], false],
        [[[]], false],
        [[{ id: 101 }], false]
    ])("isEmpty(%p) returns %p", (arr, expected) => {
        expect(isEmpty(arr)).toBe(expected);
    });
});