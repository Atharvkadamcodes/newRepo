import sum from "./sum";

test("adds 2 + 2 to equal 4", () => {
    expect(sum(2, 2)).toBe(4);
});

test("adds 3 + 2 to equal 5", () => {
    expect(sum(3, 2)).toBe(5);
});

describe("sum function", () => {
    test("adds 0 + 0 to equal 0", () => {
        expect(sum(0, 0)).toBe(0);
    });

    test("adds -1 + 1 to equal 0", () => {
        expect(sum(-1, 1)).toBe(0);
    });
});