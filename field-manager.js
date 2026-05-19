import {FIELD_HEIGHT, FIELD_WIDTH, EMPTY_CELL, FILLED_CELL, HIT_CELL, HIT_BEFORE, HIT_SHIP_NOT_SUNK, SUNK_SHIP, MISSED} from "./constants.js"
import { Ship } from "./ship.js"

class FieldManager {
    constructor () {
        this.field = Array.from({length: FIELD_HEIGHT}, () => Array.from({length: FIELD_WIDTH}, () => EMPTY_CELL));
        this.ships = [];
    }

    isIntersecting (ship) {
        return ship.squares.reduce((inter, sq) => inter = inter || this.isShipOnCoordinate(...sq), false);
    }

    isAdjacent (ship, permitDiag = true) {
        return ship.squares.reduce((isAdj, [i, j]) => isAdj = isAdj || 
        this.isShipOnCoordinate(i + 1, j) || this.isShipOnCoordinate(i - 1, j) || 
        this.isShipOnCoordinate(i, j + 1) || this.isShipOnCoordinate(i, j - 1) || (
            !permitDiag && ( 
            this.isShipOnCoordinate(i + 1, j + 1) ||
            this.isShipOnCoordinate(i + 1, j - 1) || 
            this.isShipOnCoordinate(i - 1, j + 1) ||
            this.isShipOnCoordinate(i - 1, j - 1)
        )
        )
    , false);
    }

    isOnField (i, j) {
        return i >= 0 && i < FIELD_HEIGHT && j >= 0 && j < FIELD_WIDTH;
    }

    addShip (pos0, length, dir, permitAdjacentShips = false, permitDiag = false) {
        const ship = new Ship(pos0, length, dir);
        if (this.isIntersecting(ship)) throw new Error ("this ship intersects another ship");
        if (!permitAdjacentShips && this.isAdjacent(ship, permitDiag)) throw new Error("adjacent ships are not permitted.")
        this.ships.push(ship);
        ship.squares.forEach(([si, sj]) => this.field[si][sj] = FILLED_CELL);
    }

    hit (i, j) {
        const ship = this.getShipOn(i, j);
        if (ship) ship.hit();
        this.field[i][j] = HIT_CELL;
        return ship;
    }

    isHit (i, j) {
        return this.field[i][j] === HIT_CELL;
    }

    getShipOn (i, j) {
        if ( !this.isShipOnCoordinate(i, j) ) return null;
        return this.ships.reduce((res, ship) => res = res || (ship.isOnCoordinate(i, j) ? ship : null), null);
    }

    isShipOnCoordinate (i, j) {
        if (!this.isOnField(i, j)) return false;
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