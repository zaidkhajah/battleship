


import { Ship } from "./ship.js"
import {FieldManager} from "./field-manager.js"

describe("test the FieldManager class", () => {
   test("adds a ship correctly", () => {
    let fm = new FieldManager();
    fm.addShip([4, 3], 3, 1);
    expect(fm.getShipsCells()).toEqual([
        [[4,3], [5,3], [6, 3]]
    ]);

    fm.addShip([3,3], 4, 2);
    expect(fm.getShipsCells()).toEqual([
        [[4,3], [5,3], [6, 3]],
        [[3,3], [3, 4], [3, 5], [3, 6]]
    ]);


    fm.addShip([7, 2], 2, 1);
    expect(fm.getShipsCells()).toEqual([
        [[4,3], [5,3], [6, 3]],
        [[3,3], [3, 4], [3, 5], [3, 6]],
        [[7, 2], [8, 2]],
    ]);

    expect(() => fm.addShip([5, 2], 4, 2)).toThrow("this ship intersects another ship");
   })

   test("gets ship on coordinate i, j", () => {
    const fm = new FieldManager();
    fm.addShip([3,4], 5, 1);
    expect(fm.getShipOn(3, 4)).toEqual(new Ship([3,4], 5, 1));
    expect(fm.getShipOn(0, 0)).toBe(null);
    expect(fm.getShipOn(6, 4)).toEqual(new Ship([3,4], 5, 1));
   })
})