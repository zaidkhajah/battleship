
import { FieldManager } from "./field-manager.js"; 
import { UP, RIGHT, SHIPS, HIT_BEFORE, HIT_SHIP_NOT_SUNK, SUNK_SHIP, MISSED, HIT_CELL } from "./constants.js";
import { getRandomInt } from "./support-functions.js";

class GameManager {
    constructor () {
        this.playerFields = [new FieldManager(), new FieldManager()];
        this.cp = 0; this.op = 1;
    }

    switchPlayer () {
        this.cp = this.currentPlayer === 0 ? 1 : 0;
        this.op = this.currentPlayer === 0 ? 1 : 0;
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
        fm.hit(i, j);
        const ship = fm.getShipOn(i, j);
        return ship === null ? MISSED : ship.isSunk ? SUNK_SHIP : HIT_SHIP_NOT_SUNK;
    }
}

const gm = new GameManager();
gm.populatePlayerField(0);