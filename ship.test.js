

import { Ship } from "./ship.js"

describe("test the Ship class", () => {
    test("create ship instance successfully by generating the correct squares", () => {
        let s = new Ship([0, 0], 3, 1);
        expect(s.squares).toEqual([[0, 0], [1, 0], [2, 0]]);

        s = new Ship([3, 4], 1, 2);
        expect(s.squares).toEqual([[3,4]]);

        s = new Ship([5, 5], 5, 2);
        expect(s.squares).toEqual([[5, 5], [5, 6], [5, 7], [5, 8], [5, 9]]);

        s = new Ship([8, 9], 2, 1);
        expect(s.squares).toEqual([[8, 9], [9, 9]]);
    })

    test("throws an error if the entered position is illegal.", () => {
        expect(() => new Ship([0, 9], 2, 2)).toThrow("illegal position info, make sure that the entered position is valid");
        expect(() => new Ship([9, 0], 2, 1)).toThrow("illegal position info, make sure that the entered position is valid");
        expect(() => new Ship([-2, 0], 2, 1)).toThrow("illegal position info, make sure that the entered position is valid");
        expect(() => new Ship([9, 0], -4, 1)).toThrow("illegal position info, make sure that the entered position is valid");
        expect(() => new Ship([8, 10], 2, 1)).toThrow("illegal position info, make sure that the entered position is valid");
    })

    test("check if a ship is on a given coordinate, if the ship is on the coordinate returns true otherwise returns false", () => {
        let s = new Ship([0, 0], 3, 1);
        expect(s.isOnCoordinate(1, 0)).toBeTruthy();

        s = new Ship([3, 3], 2, 2);
        expect(s.isOnCoordinate(3, 4)).toBeTruthy();

        s = new Ship([4, 5], 4, 1);
        expect(s.isOnCoordinate(4, 6)).toBeFalsy();

        s = new Ship([2, 1], 5, 2);
        expect(s.isOnCoordinate(2, 5)).toBeTruthy();
    });

    test("calculates hits correctly and determines if the ship is sunk or not:", () => {
        let s = new Ship([3,3], 4, 1);
        s.hit();
        expect(s.hits).toBe(1);
        s.hit();
        expect(s.hits).toBe(2);
        s.hit();
        expect(s.isSunk).toBeFalsy();
        expect(s.hits).toBe(3);
        s.hit();
        expect(s.hits).toBe(4);
        expect(s.isSunk).toBeTruthy();
    })
})