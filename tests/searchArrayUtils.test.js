import { contains } from "../src/arrays/searchArrayUtils.js";

describe("contains", () => {
    test.each([
        [[1, 2, 3], 1, true],
        [[1, 2, 3], 2, true],
        [[1, 2, 3], 3, true],
        [[1, 2, 3], 4, false],
        [[], 1, false],
        [[5], 5, true],
        [["A", "B", "C"], "B", true],
        [[1, 2, 3], "2", false],
        [[0, 1, 2], 0, true],
        [[1, 2, 2, 3], 2, true]
    ])("contains(%p, %p) returns %p",
        (arr, value, expected) => {
            expect(contains(arr, value)).toBe(expected);
        }
    );
});