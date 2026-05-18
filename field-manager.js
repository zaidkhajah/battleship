import {FIELD_HEIGHT, FIELD_WIDTH, EMPTY_CELL, FILLED_CELL, HIT_CELL} from "./constants.js"
import { Ship } from "./ship.js"

class FieldManager {
    constructor () {
        this.field = Array.from({length: FIELD_HEIGHT}, () => Array.from({length: FIELD_WIDTH}, () => EMPTY_CELL));
        this.ships = [];
    }

    isIntersecting (ship) {
        return ship.squares.reduce((inter, sq) => inter = inter || this.isShipOnCoordinate(...sq), false);
    }

    addShip (pos0, length, dir) {
        const ship = new Ship(pos0, length, dir);
        if (this.isIntersecting(ship)) throw new Error ("this ship intersects another ship");
        this.ships.push(ship);
        ship.squares.forEach(([si, sj]) => this.field[si][sj] = FILLED_CELL);
    }

    hit (i, j) {
        if (!(i > 0 && i < FIELD_HEIGHT && j > 0 && j < FIELD_WIDTH)) throw new Error("you entered an illegal position.");
        if (this.isHit(i, j)) return -1;
        this.field[i][j] = HIT_CELL;
        const ship = this.getShipOn(i, j);
        if (ship) {ship.hit(); return ship;}
        return null;
    }

    isHit (i, j) {
        return this.field[i][j] === HIT_CELL;
    }

    getShipOn (i, j) {
        if ( !this.isShipOnCoordinate(i, j) ) return null;
        return this.ships.reduce((res, ship) => res = ship.isOnCoordinate(i, j) ? ship : null, null);
    }

    isShipOnCoordinate (i, j) {
        return this.field[i][j] === FILLED_CELL
    }

    getShipsCells () {
        return this.ships.map(ship => ship.squares);
    }

    toString () {
        let str = [" ", ...Array.from({length : FIELD_WIDTH}, () => null).map((_, i) => i)].join(" | ") + "\n" + "-".repeat(42) + "\n";
        this.field.forEach((row, i) => str += String(i) + " | " + row.join(" | ") + "\n" + "-".repeat(42) + "\n");
        return str;
    }
}

export { FieldManager }