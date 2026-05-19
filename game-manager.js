
import { FieldManager } from "./field-manager.js"; 
import { UP, RIGHT, SHIPS, HIT_BEFORE, HIT_SHIP_NOT_SUNK, SUNK_SHIP, MISSED, HIT_CELL, WIN } from "./constants.js";
import { getRandomInt } from "./support-functions.js";

class GameManager {
    constructor () {
        this.playerFields = [new FieldManager(), new FieldManager()];
        this.populatePlayerField(0); this.populatePlayerField(1);
        console.log(this.playerFields[0].toString());
        console.log(this.playerFields[1].toString());
        this.cp = 0; this.op = 1;
    }

    checkWin () {
        return this.playerFields[this.op].ships.every(ship => ship.isSunk)
    }

    switchPlayer () {
        [this.cp, this.op] = this.cp === 0 ? [1, 0] : [0, 1];
    }

    getShipCells (playerNum) {
        return this.playerFields[playerNum].getShipsCells();
    }

    populatePlayerField (playerNum) {
        const fm = this.playerFields[playerNum];
        SHIPS.forEach(shipLen => {
            while (true) {
                try {
                    fm.addShip([getRandomInt(0, 10), getRandomInt(0, 10)], shipLen, getRandomInt(UP, RIGHT + 1));
                    return;
                } catch {}
            }
        });
    }

    hit (i, j) {
        const fm = this.playerFields[this.op];
        if (!fm.isOnField(i, j)) throw new Error(`the position you entered ${i}, ${j} is out of bounds.`)
        if (fm.isHit(i, j)) return HIT_BEFORE;
        const ship = fm.hit(i, j);
        if (!ship) {this.switchPlayer(); return MISSED;}
        if (this.checkWin()) {return WIN;}
        return ship.isSunk ? SUNK_SHIP : HIT_SHIP_NOT_SUNK;
    }
}

export { GameManager }