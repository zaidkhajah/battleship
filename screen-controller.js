 
import { SUNK_SHIP, HIT_SHIP_NOT_SUNK, MISSED, HIT_BEFORE, WIN } from "./constants.js";
import { getIndexFrom, getIJFrom } from "./support-functions.js";
import { GameManager } from "./game-manager.js";

class ScreenController {
    constructor () {
        this.gm = new GameManager();
        this.fields = [document.getElementById("p1-field"), document.getElementById("p2-field")];
        this.generateCells();
        this.activateOPFieldElement();
        this.showShips(0); this.showShips(1);
        this.addEventListeners();
    }

    createCellElement () {
        const e = document.createElement("div");
        e.className = "cell";
        return e;
    }

    generateCells () {
        for (let i=0; i<100; i++) {
            this.fields[0].appendChild(this.createCellElement());
            this.fields[1].appendChild(this.createCellElement());
        }
    }

    showShips (player) {
        console.log(this.gm.getShipCells(player))
        this.gm.getShipCells(player).forEach((ship, shipNum) => ship
        .forEach(([i, j]) => this.fields[player]
        .children.item(getIndexFrom(i, j)).classList.add("ship", String(shipNum))));
    }

    activateOPFieldElement () {
        this.fields[this.gm.cp].classList.add("not-active"); 
        this.fields[this.gm.op].classList.remove("not-active");
    }

    deactivateFields () {
        this.fields.forEach(f => f.classList.add("not-active")); 
    }

    fieldClickHandler (event, parent) {
        const cell = event.target.closest(".cell");
        const res = this.gm.hit(...getIJFrom(Array.from(parent.children).findIndex(child => child === cell)));
        if (res === WIN) {alert(`player ${this.gm.cp + 1} won!!`); this.deactivateFields(); return;}
        console.log(res);
        switch (res) {
            case SUNK_SHIP:
                console.log("The ship is sunk.");
                break;

            case HIT_SHIP_NOT_SUNK:
                console.log("The ship is hit, you can hit it more.");
                break;
            
            case MISSED:
                console.log("You have missed the ship.");
                break;

            case HIT_BEFORE:
                console.log("You cannot hit the same square twice.");
                break;
        
            default:
                break;
        }
        this.activateOPFieldElement();
        cell.classList.add("hit");
    }

    addEventListeners () {
        this.fields[0].addEventListener("click", event => this.fieldClickHandler(event, this.fields[0]));
        this.fields[1].addEventListener("click", event => this.fieldClickHandler(event, this.fields[1]));
    }
}

export { ScreenController }