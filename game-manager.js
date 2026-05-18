
import { FieldManager } from "./field-manager.js"; 
import { UP, RIGHT, SHIPS } from "./constants.js";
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

    hitShip (i, j) {
        const fm = this.playerFields[this.op];
        const ship = fm.hit(i, j);
        if (ship === -1) {console.log("you have already hit this position, please chose another position."); return;}
        if (ship) {
            if (ship.isSunk) {console.log("you have sunk a ship. you can hit again."); return;}
            console.log("you have hit a ship, the ship is not sunkl yet. you can hit again.") return;
        }
        console.log("there is no ship on this position. you have missed.");
        return;
    }

    
}


const gm = new GameManager();
gm.populatePlayerField(0);