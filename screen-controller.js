
import { getIndexFrom, getIJFrom } from "./support-functions.js";

class ScreenController {
    constructor () {
        this.p1FieldElement = document.getElementById("p1-field");
        this.p2FieldElement = document.getElementById("p2-field");
        this.generateCells();
        this.addEventListeners();
    }

    createCellElement () {
        const e = document.createElement("div");
        e.className = "cell";
        return e;
    }

    generateCells () {
        for (let i=0; i<100; i++) {
            this.p1FieldElement.appendChild(this.createCellElement());
            this.p2FieldElement.appendChild(this.createCellElement());
        }
    }

    fieldClickHandler (event, parent) {
        const cell = event.target.closest(".cell");
        const [i, j] = getIJFrom(Array.from(parent.children).findIndex(child => child === cell));
        cell.classList.add("hit");
    }

    addEventListeners () {
        this.p1FieldElement.addEventListener("click", event => this.fieldClickHandler(event, this.p1FieldElement));
        this.p2FieldElement.addEventListener("click", event => this.fieldClickHandler(event, this.p2FieldElement));
    }
}

export { ScreenController }